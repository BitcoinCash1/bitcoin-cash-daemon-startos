import { sdk } from '../sdk'
import { mainMounts, networkDataDir, rootDir, withDataLock } from '../utils'
import { storeJson } from '../fileModels/store.json'

const { InputSpec, Value } = sdk

const deleteSpec = InputSpec.of({
  networks: Value.multiselect({
    name: 'Networks To Delete',
    description:
      'Each selected network loses its chain data, indexes, peers and logs. Stop BCHD before deleting data. Switch away from the selected chain network before deleting it.\n- Testnet3: the BCH test network\n- Testnet4: version 4 of the BCH test network\n- Chipnet: the network for testing upcoming upgrades\n- Regtest: the local, private test network',
    warning: null,
    default: [],
    values: {
      testnet3: 'Testnet3',
      testnet4: 'Testnet4',
      chipnet: 'Chipnet',
      regtest: 'Regtest',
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
    name: 'Delete Test Network Data',
    description:
      'Delete all BCHD data for testnet3, testnet4, chipnet and/or regtest. Mainnet data is never deleted by this action.',
    warning:
      'This permanently deletes selected test-network data, indexes, peers, and logs from disk.',
    allowedStatuses: 'only-stopped',
    group: 'Maintenance',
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
        title: 'Nothing Selected',
        message: 'No test networks were selected for deletion.',
        result: null,
      }
    }

    const store = await storeJson.read().once()
    const configured = store?.network ?? 'mainnet'
    if (selected.some((network) => network === configured)) {
      return {
        version: '1' as const,
        title: 'Configured Network Protected',
        message: `Cannot delete data for the configured network (${configured}). Switch to another network, then retry.`,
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
      title: 'Test Network Data Deleted',
      message: `Deleted data for ${selected.join(', ')}. Removed paths: ${deletedPaths.join(', ')}. Mainnet data was not touched.`,
      result: null,
    }
  },
)
