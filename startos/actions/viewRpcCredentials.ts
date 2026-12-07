import { sdk } from '../sdk'
import { storeJson } from '../fileModels/store.json'
import { Network, NETWORKS, networkPorts } from '../utils'
import { i18n } from '../i18n'

export const viewRpcCredentials = sdk.Action.withoutInput(
  'view-rpc-credentials',

  async ({ effects }) => ({
    name: i18n('View RPC Credentials'),
    description: i18n(
      'Show the RPC username, password, and the RPC port of the network BCHD is running.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: i18n('Credentials'),
    visibility: 'enabled',
  }),

  async ({ effects }) => {
    const store = await storeJson.read().once()
    const network: Network = NETWORKS.includes(store?.network as Network)
      ? (store!.network as Network)
      : 'mainnet'

    return {
      version: '1' as const,
      title: i18n('RPC Credentials'),
      message: null,
      result: {
        type: 'group' as const,
        value: [
          {
            type: 'single' as const,
            name: i18n('Username'),
            description: null,
            value: store?.rpcUser ?? 'bchd',
            copyable: true,
            qr: false,
            masked: false,
            launchable: false,
          },
          {
            type: 'single' as const,
            name: i18n('Password'),
            description: null,
            value: store?.rpcPassword ?? '',
            copyable: true,
            qr: false,
            masked: true,
            launchable: false,
          },
          {
            type: 'single' as const,
            name: i18n('Port'),
            description: null,
            value: String(networkPorts[network].rpc),
            copyable: true,
            qr: false,
            masked: false,
            launchable: false,
          },
        ],
      },
    }
  },
)
