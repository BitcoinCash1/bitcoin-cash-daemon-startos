import { sdk } from '../sdk'
import { mainMounts, networkDataDir, rootDir, withDataLock } from '../utils'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'

const { InputSpec, Value } = sdk

const deleteSpec = InputSpec.of({
  networks: Value.multiselect({
    name: i18n('Networks To Delete'),
    description: i18n(
      'Each selected network loses its chain data, indexes, peers and logs. Stop BCHD before deleting data. Switch away from the selected chain network before deleting it.\n- Testnet3: the BCH test network\n- Testnet4: version 4 of the BCH test network\n- Chipnet: the network for testing upcoming upgrades\n- Regtest: the local, private test network',
    ),
    warning: null,
    default: [],
    values: {
      testnet3: i18n('Testnet3'),
      testnet4: i18n('Testnet4'),
      chipnet: i18n('Chipnet'),
      regtest: i18n('Regtest'),
    },
    minLength: 0,
    maxLength: null,
  }),
})

function pathsFor(network: 'testnet3' | 'testnet4' | 'chipnet' | 'regtest') {
  const dir = networkDataDir[network]
  return [`${rootDir}/${dir}`, `${rootDir}/logs/${dir}`]
}

export const deleteTestNetworkData = sdk.Action.withInput(
  'delete-test-network-data',

  async () => ({
    name: i18n('Delete Test Network Data'),
    description: i18n(
      'Delete all BCHD data for testnet3, testnet4, chipnet and/or regtest. Mainnet data is never deleted by this action.',
    ),
    warning: i18n(
      'This permanently deletes selected test-network data, indexes, peers, and logs from disk.',
    ),
    allowedStatuses: 'only-stopped',
    group: i18n('Maintenance'),
    visibility: 'enabled',
  }),

  deleteSpec,

  async () => ({
    networks: [] as Array<'testnet3' | 'testnet4' | 'chipnet' | 'regtest'>,
  }),

  async ({ effects, input }) => {
    const selected = ((input.networks as string[] | undefined) ?? []).filter(
      (n): n is 'testnet3' | 'testnet4' | 'chipnet' | 'regtest' =>
        n === 'testnet3' ||
        n === 'testnet4' ||
        n === 'chipnet' ||
        n === 'regtest',
    )

    if (selected.length === 0) {
      return {
        version: '1' as const,
        title: i18n('Nothing Selected'),
        message: i18n('No test networks were selected for deletion.'),
        result: null,
      }
    }

    const store = await storeJson.read().once()
    const configured = store?.network ?? 'mainnet'
    if (selected.some((network) => network === configured)) {
      return {
        version: '1' as const,
        title: i18n('Configured Network Protected'),
        message: i18n(
          'Cannot delete data for the configured network (${configured}). Switch to another network, then retry.',
          { configured },
        ),
        result: null,
      }
    }

    const deletedPaths = selected.flatMap(pathsFor)
    await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'bchd' },
      mainMounts,
      'delete-test-network-data',
      async (sub) => {
        await sub.execFail(withDataLock('rm', '-rf', ...deletedPaths), {
          timeout: null,
        })
      },
    )

    return {
      version: '1' as const,
      title: i18n('Test Network Data Deleted'),
      message: i18n(
        'Deleted data for ${selected}. Removed paths: ${paths}. Mainnet data was not touched.',
        { selected: selected.join(', '), paths: deletedPaths.join(', ') },
      ),
      result: null,
    }
  },
)
