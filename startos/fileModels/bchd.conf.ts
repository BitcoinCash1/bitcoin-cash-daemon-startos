import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { i18n } from '../i18n'

// A transform's output is not validated, so a non-numeric value would come
// through as NaN. z.number() rejects NaN and Infinity, so the field's .catch()
// takes over instead.
const iniNumber = z
  .union([z.string().transform(Number), z.number()])
  .pipe(z.number())

// INI values are read back as STRINGS, so a 0/1 flag stored as "0"/"1" never
// matches a numeric z.literal — it silently falls through to .catch(). Coerce
// string/number/boolean forms to a normalized 0 | 1 so flags can actually be
// turned OFF (e.g. addrindex=0). Consumers compare `=== 1`.
const ini01 = z.union([
  z.literal(0),
  z.literal(1),
  z.boolean().transform((b) => (b ? 1 : 0)),
  z.string().transform((s) => {
    const t = s.trim().toLowerCase()
    return t === '1' || t === 'true' ? 1 : 0
  }),
])

const minRelayFee = 0.00000001
const maxRelayFee = 21_000_000
export const defaultMinRelayFee = 0.00001

export const shape = z.looseObject({
  txindex: ini01.catch(1),
  addrindex: ini01.catch(0),
  fastsync: ini01.catch(0),
  rpcuser: z.string().catch('bchd'),
  rpcpass: z.string().catch(''),
  rpclisten: z.string().catch(':8332'),
  listen: z.string().catch(':8333'),
  grpclisten: z.string().catch(':8335'),
  nocfilters: ini01.catch(0),
  nopeerbloomfilters: ini01.catch(0),
  dbcachesize: iniNumber.catch(450),
  utxocachemaxsize: iniNumber.catch(1024),
  dbflushinterval: iniNumber.catch(1800),
  maxpeers: iniNumber.catch(125),
  excessiveblocksize: iniNumber.catch(32000000),
  minrelaytxfee: iniNumber
    .refine((fee) => fee >= minRelayFee && fee <= maxRelayFee)
    .catch(defaultMinRelayFee),
})

export const bchdConf = FileHelper.ini(
  {
    base: sdk.volumes.main,
    subpath: 'bchd.conf',
  },
  shape,
  {},
  {
    // The ini library makes a section such as [Application Options] an object
    // without a prototype, and the SDK never takes two of those for equal. The
    // service would restart whenever something touches the file, as chattr in
    // the nocow step does.
    onRead: (conf) => structuredClone(conf),
    onWrite: (conf) => conf,
  },
)

/**
 * Whether bchd.conf sets an option that the model has no field for. BCHD takes
 * its name in any case, at the top and under [Application Options].
 */
export const setByUser = (
  conf: Record<string, unknown> | null,
  option: string,
): boolean =>
  Object.entries(conf ?? {}).some(([key, value]) => {
    const name = key.toLowerCase()
    if (name === option) return true
    return (
      name === 'application options' &&
      typeof value === 'object' &&
      setByUser(value as Record<string, unknown> | null, option)
    )
  })

// Config spec for user-facing action and autoconfig
export const fullConfigSpec = sdk.InputSpec.of({
  txindex: sdk.Value.toggle({
    name: i18n('Transaction Index'),
    description: i18n(
      'Lets BCHD look up any transaction by its txid. Fulcrum and the BCH Explorer need it. Turned off whenever Prune Depth is set or Fast Sync is on, and unavailable on a data directory that Fast Sync has been used on.',
    ),
    default: true,
  }),
  addrindex: sdk.Value.toggle({
    name: i18n('Address Index'),
    description: i18n(
      'Lets BCHD answer "all transactions for an address" queries itself (the searchrawtransactions RPC and gRPC address queries). It is the slow part of initial sync (upstream bchd issue #219), so leave it off unless something queries addresses straight from BCHD; Fulcrum and the BCH Explorer do not. Requires Transaction Index. Turning it on later rebuilds the index from genesis.',
    ),
    default: false,
  }),
  fastsync: sdk.Value.toggle({
    name: i18n('Fast Sync'),
    description: i18n(
      'Skip downloading and processing all blocks before the latest hardcoded checkpoint. BCHD starts from the checkpoint UTXO state and only syncs forward from there, dramatically reducing initial sync time. Works on Mainnet only; the other networks ignore it. If the node is already past the checkpoint, this flag is automatically ignored. Once started, leave it on until the node is synced: BCHD does not start without it before the UTXO set is complete. Incompatible with Transaction Index and Address Index — enabling Fast Sync will automatically disable both.',
    ),
    warning: i18n(
      'PERMANENT: Once Fast Sync is used, Transaction Index is locked out for the lifetime of this data directory. Pre-checkpoint blocks are never downloaded and cannot be indexed retroactively. If you later need txindex (required by Fulcrum), you must run Maintenance → Delete Mainnet Data and re-sync from genesis.',
    ),
    default: false,
  }),
  prune: sdk.Value.number({
    name: i18n('Prune Depth'),
    description: i18n(
      'Number of recent blocks to retain. 0 = disabled (keep full chain). Minimum 288 blocks when enabled. Incompatible with txindex.',
    ),
    required: false,
    default: 0,
    min: 0,
    max: null,
    integer: true,
    units: 'blocks',
    placeholder: i18n('0 (disabled)'),
    warning: i18n('Enabling pruning disables the transaction index.'),
  }),
  grpcEnabled: sdk.Value.toggle({
    name: i18n('gRPC API'),
    description: i18n(
      'Serves the gRPC API on the gRPC interface, with compact block filters and pub/sub notifications. Turn it off if nothing connects to it.',
    ),
    default: true,
  }),
  dbcachesize: sdk.Value.number({
    name: i18n('Database Cache (MiB)'),
    description: i18n(
      'Size of the LevelDB block/raw database cache. Controls how aggressively BCHD buffers raw block and chain state writes before flushing to disk. On systems with 4 GB RAM or less, keep this at 450 MiB or lower to avoid swap thrashing during IBD.',
    ),
    required: true,
    default: 450,
    min: 64,
    max: 16384,
    integer: true,
    units: 'MiB',
  }),
  utxocachemaxsize: sdk.Value.number({
    name: i18n('UTXO Cache (MiB)'),
    description: i18n(
      "Memory for the in-memory UTXO cache. A larger cache means fewer disk reads and writes during initial sync, at the cost of RAM. BCHD's own default is 450 MiB.",
    ),
    required: true,
    default: 1024,
    min: 100,
    max: 16384,
    integer: true,
    units: 'MiB',
  }),
  dbflushinterval: sdk.Value.number({
    name: i18n('Database Flush Interval'),
    description: i18n(
      'Seconds between database flushes. Lower values flush more often, so less is lost if the node stops uncleanly, at the cost of more disk writes; higher values batch more writes together.',
    ),
    required: true,
    default: 1800,
    min: 60,
    max: 7200,
    integer: true,
    units: 'seconds',
    placeholder: '1800',
  }),
  maxpeers: sdk.Value.number({
    name: i18n('Max Peers'),
    description: i18n('Counts inbound and outbound connections together.'),
    required: true,
    default: 125,
    min: 0,
    max: 1000,
    integer: true,
    units: null,
  }),
  onionOnly: sdk.Value.toggle({
    name: i18n('Onion-Only Mode'),
    description: i18n(
      'Send every outbound connection through Tor, clearnet peers and peer discovery included, and advertise no clearnet address. Needs Tor Routing on.',
    ),
    default: false,
  }),
  peerbloomfilters: sdk.Value.toggle({
    name: i18n('Serve Bloom Filters (BIP37)'),
    description: i18n(
      'Serve BIP37 bloom filters to peers. Useful for SPV wallets but can be a DoS vector on public-facing nodes. Disable if you do not need SPV wallet support.',
    ),
    default: true,
  }),
  cfindex: sdk.Value.toggle({
    name: i18n('Compact Block Filters (BIP 157/158)'),
    description: i18n(
      'Build and serve compact block filters (Neutrino). Required by light wallets using the BIP 157/158 protocol.',
    ),
    default: true,
  }),
  torEnabled: sdk.Value.toggle({
    name: i18n('Tor Routing'),
    description: i18n(
      'Lets BCHD reach .onion peers through the Tor service, which must be installed and running. Clearnet peers still connect directly unless Onion-Only Mode is on.',
    ),
    default: true,
  }),
  torIsolation: sdk.Value.toggle({
    name: i18n('Tor Stream Isolation'),
    description: i18n(
      'Use a separate Tor circuit for each peer connection (torisolation) when Tor proxying is active. Provides stronger privacy but causes aggressive peer churn during IBD — peers connect and drop in seconds, slowing sync significantly. Disable during Initial Block Download and re-enable after the node is fully synced.',
    ),
    default: false,
  }),
  advertiseClearnetInbound: sdk.Value.toggle({
    name: i18n('Advertise Clearnet Inbound'),
    description: i18n(
      'Publish your public IPv4 and IPv6 clearnet endpoints for inbound peers. Not advertised in Onion-Only Mode. Disabled by default for privacy.',
    ),
    default: false,
  }),
  excessiveblocksize: sdk.Value.number({
    name: i18n('Excessive Block Size'),
    description: i18n(
      "Block size, in bytes, that BCHD announces to its peers and sizes its message limits for. It does not change which blocks are valid, except on Regtest. The minimum is 32000000 (32 MB), BCHD's default on Mainnet.",
    ),
    required: false,
    default: null,
    min: 32000000,
    max: 4294967295,
    integer: true,
    units: 'bytes',
    placeholder: '32000000',
  }),
  minrelaytxfee: sdk.Value.number({
    name: i18n('Minimum Relay Fee'),
    description: i18n(
      'Minimum fee rate (BCH/kB) for relaying transactions. Must be above 0; BCHD refuses to start with 0.',
    ),
    required: false,
    default: null,
    min: minRelayFee,
    max: maxRelayFee,
    integer: false,
    units: 'BCH/kB',
    placeholder: '0.00001',
    step: 0.000001,
  }),
})
