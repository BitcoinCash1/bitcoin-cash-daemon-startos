import { T } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { storeJson } from '../fileModels/store.json'
import {
  bchctlArgs,
  BlockchainInfo,
  blockchainSyncStatus,
  Network,
  NETWORKS,
  networkPorts,
  mainMounts,
  waitingForSyncTarget,
} from '../utils'
import { i18n } from '../i18n'

type BchdInfo = {
  version?: number
  protocolversion?: number
  blocks?: number
  connections?: number
  proxy?: string
  difficulty?: number
  testnet?: boolean
  relayfee?: number
  errors?: string
}

type BchdPeer = { inbound: boolean }

export const runtimeInfo = sdk.Action.withoutInput(
  'runtime-info',
  async ({ effects: _effects }) => ({
    name: i18n('Node Info'),
    description: i18n(
      'Display current node runtime information: version, network, connections, sync status.',
    ),
    warning: null,
    allowedStatuses: 'only-running' as const,
    group: null,
    visibility: 'enabled' as const,
  }),
  async ({ effects }) => {
    const store = await storeJson.read().once()
    const network: Network = NETWORKS.includes(store?.network as Network)
      ? (store!.network as Network)
      : 'mainnet'
    const { rpc: rpcPort } = networkPorts[network]
    const rpcUser = store?.rpcUser ?? 'bchd'
    const rpcPassword = store?.rpcPassword ?? ''

    return sdk.SubContainer.withTemp(
      effects,
      { imageId: 'bchd' },
      mainMounts,
      'runtime-info',
      async (sub) => {
        const cliBase = bchctlArgs(rpcPort, rpcUser, rpcPassword)

        const [infoRes, chainRes, peersRes] = await Promise.all([
          sub.exec([...cliBase, 'getinfo']).catch(() => null),
          sub.exec([...cliBase, 'getblockchaininfo']).catch(() => null),
          sub.exec([...cliBase, 'getpeerinfo']).catch(() => null),
        ])

        const info: BchdInfo | null =
          infoRes?.exitCode === 0 ? JSON.parse(infoRes.stdout.toString()) : null
        const chain: BlockchainInfo | null =
          chainRes?.exitCode === 0
            ? JSON.parse(chainRes.stdout.toString())
            : null
        const peers: BchdPeer[] | null =
          peersRes?.exitCode === 0
            ? JSON.parse(peersRes.stdout.toString())
            : null

        const single = (
          name: string,
          description: string | null,
          value: string,
        ): T.ActionResultMember => ({
          type: 'single',
          name,
          description,
          value,
          copyable: false,
          qr: false,
          masked: false,
          launchable: false,
        })

        const value: T.ActionResultMember[] = []
        if (info) {
          value.push(
            single(
              i18n('Version'),
              null,
              info.version != null ? String(info.version) : i18n('unknown'),
            ),
          )
          value.push(
            single(
              i18n('Protocol'),
              null,
              info.protocolversion != null
                ? String(info.protocolversion)
                : i18n('unknown'),
            ),
          )
          if (info.relayfee != null)
            value.push(
              single(
                i18n('Relay Fee'),
                i18n('The lowest fee rate this node relays transactions at'),
                `${info.relayfee} BCH/kB`,
              ),
            )
        }
        if (peers) {
          const inbound = peers.filter((p) => p.inbound).length
          value.push(
            single(
              i18n('Connections'),
              i18n('Peers connected, inbound and outbound'),
              i18n('${total} (in: ${inbound}, out: ${outbound})', {
                total: String(peers.length),
                inbound: String(inbound),
                outbound: String(peers.length - inbound),
              }),
            ),
          )
        } else if (info?.connections != null) {
          value.push(
            single(
              i18n('Connections'),
              i18n('Peers connected, inbound and outbound'),
              String(info.connections),
            ),
          )
        }
        if (chain) {
          const sync = blockchainSyncStatus(network, chain)
          const syncText =
            sync.state === 'waiting'
              ? i18n(waitingForSyncTarget)
              : sync.state === 'syncing'
                ? sync.percent
                : i18n('Complete')
          value.push(
            single(i18n('Chain'), null, network),
            single(
              i18n('Blocks'),
              i18n('Local block height and the sync target, when known'),
              sync.target === null
                ? String(chain.blocks)
                : `${chain.blocks} / ${sync.target}`,
            ),
            single(i18n('Sync'), null, syncText),
          )
        }

        return {
          version: '1' as const,
          title: i18n('Node Runtime Info'),
          message: value.length
            ? null
            : i18n(
                'BCHD did not answer over RPC. Try again once its RPC health check passes.',
              ),
          result: { type: 'group' as const, value },
        }
      },
    )
  },
)
