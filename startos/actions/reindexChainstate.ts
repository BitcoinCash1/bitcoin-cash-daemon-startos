import { sdk } from '../sdk'
import { bchdConf } from '../fileModels/bchd.conf'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'

const needsEveryBlock = i18n(
  'The rebuild needs every block, so it does not work with Prune Depth or Fast Sync on, or after either was used.',
)

const chain = storeJson.read(({ network, pruneDepth, fastSyncUsed }) => ({
  network,
  pruneDepth,
  fastSyncUsed,
}))
const fastSync = bchdConf.read(({ fastsync }) => fastsync === 1)

const blocksMissing = (
  store: { network: string; pruneDepth: number; fastSyncUsed: boolean } | null,
  fastSyncOn: boolean | null,
) =>
  !!store &&
  (store.pruneDepth > 0 ||
    // The other networks have no Fast Sync
    (store.network === 'mainnet' && (store.fastSyncUsed || !!fastSyncOn)))

export const reindexChainstate = sdk.Action.withoutInput(
  'reindex-chainstate',
  async ({ effects }) => ({
    name: i18n('Reindex Chainstate'),
    description: i18n(
      'Rebuild the UTXO chainstate from the existing block index without re-downloading blocks. Faster than a full reindex. Use this if the chainstate is corrupted but blocks are intact.',
    ),
    warning: i18n(
      'This rebuilds the chainstate database and can take several hours. BCHD will restart automatically.',
    ),
    allowedStatuses: 'any' as const,
    group: i18n('Maintenance'),
    visibility: blocksMissing(
      await chain.const(effects),
      await fastSync.const(effects),
    )
      ? { disabled: needsEveryBlock }
      : ('enabled' as const),
  }),
  async ({ effects }) => {
    // A task can run an action that is disabled in the list
    if (blocksMissing(await chain.once(), await fastSync.once()))
      throw new Error(needsEveryBlock)

    await storeJson.merge(effects, {
      reindexChainstate: true,
      fullySynced: false,
    })
    await effects.restart()
    return {
      version: '1' as const,
      title: i18n('Chainstate Reindex Queued'),
      message: i18n(
        'BCHD is restarting and will rebuild the UTXO chainstate from the existing block index. This can take several hours.',
      ),
      result: null,
    }
  },
)
