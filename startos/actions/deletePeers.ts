import { sdk } from '../sdk'
import {
  NETWORKS,
  networkDataDir,
  rootDir,
  mainMounts,
  withDataLock,
} from '../utils'

export const deletePeers = sdk.Action.withoutInput(
  'delete-peers',
  async ({ effects: _effects }) => ({
    name: 'Delete Peer List',
    description:
      'Delete the peer address database to reset known peers. BCHD will rebuild it from DNS seeds on next startup.',
    warning:
      'All known peer addresses will be lost. The node will need to rediscover peers on next startup, which may take a few minutes.',
    allowedStatuses: 'only-stopped' as const,
    group: 'Maintenance',
    visibility: 'enabled' as const,
  }),
  async ({ effects }) => {
    await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'bchd' },
      mainMounts,
      'delete-peers',
      async (sub) => {
        // BCHD keeps peers.json in each network's data directory. The two
        // root paths are where earlier packages looked for it.
        await sub.execFail(
          withDataLock(
            'rm',
            '-f',
            ...NETWORKS.map(
              (n) => `${rootDir}/${networkDataDir[n]}/peers.json`,
            ),
            `${rootDir}/peers.json`,
            `${rootDir}/peers.dat`,
          ),
        )
      },
    )
    return {
      version: '1' as const,
      title: 'Peer List Deleted',
      message:
        'Peer address database removed. BCHD will rebuild it from DNS seeds on next startup.',
      result: null,
    }
  },
)
