import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { v_0_22_2_3 } from './v0.22.2.3'

export const current = VersionInfo.of({
  version: '0.22.4:2',
  releaseNotes: {
    en_US: `- Backups now leave out the blockchain data and logs for every network (mainnet, testnet, testnet4, chipnet and regtest), keeping bchd.conf, store.json and the TLS files.
- Delete Test Network Data and Delete Peers now target BCHD testnet/ and per-network peers.json paths.
- Numeric values read from bchd.conf are now validated after conversion so hand-edited invalid values fall back to defaults instead of NaN or Infinity.
- RPC and gRPC TLS certificates are now minted from the StartOS CA on every start and cover startos.internal plus published binding addresses; bchctl verifies against the StartOS root CA.`,
    es_ES: `- Las copias de seguridad ahora omiten los datos de blockchain y registros de todas las redes (mainnet, testnet, testnet4, chipnet y regtest), conservando bchd.conf, store.json y los archivos TLS.
- Las acciones para borrar datos de prueba y pares ahora apuntan a testnet/ y a peers.json por red.
- Los valores numéricos leídos de bchd.conf se validan tras la conversión para que valores inválidos vuelvan al valor predeterminado en lugar de NaN o Infinity.
- Los certificados TLS de RPC y gRPC ahora se emiten desde la CA de StartOS en cada inicio e incluyen startos.internal y las direcciones publicadas; bchctl verifica contra la CA raíz de StartOS.`,
    de_DE: `- Backups lassen nun die Blockchain-Daten und Logs für jedes Netzwerk aus (mainnet, testnet, testnet4, chipnet und regtest) und behalten bchd.conf, store.json sowie die TLS-Dateien.
- Die Aktionen zum Löschen von Testnetzdaten und Peers nutzen nun testnet/ und die netzwerkspezifischen peers.json-Pfade.
- Aus bchd.conf gelesene Zahlenwerte werden nach der Umwandlung geprüft, sodass ungültige Werte auf Standardwerte zurückfallen statt NaN oder Infinity.
- RPC- und gRPC-TLS-Zertifikate werden bei jedem Start über die StartOS-CA für startos.internal und alle veröffentlichten Adressen ausgestellt; bchctl prüft gegen die StartOS-Root-CA.`,
    pl_PL: `- Kopie zapasowe pomijają teraz dane blockchaina i logi dla każdej sieci (mainnet, testnet, testnet4, chipnet i regtest), zachowując bchd.conf, store.json i pliki TLS.
- Akcje usuwania danych sieci testowej i listy peerów wskazują teraz na testnet/ oraz sieciowe pliki peers.json.
- Wartości liczbowe z bchd.conf są sprawdzane po konwersji, dzięki czemu błędne wpisy wracają do domyślnych zamiast NaN lub Infinity.
- Certyfikaty TLS dla RPC i gRPC są teraz wystawiane z CA StartOS przy każdym starcie i obejmują startos.internal oraz opublikowane adresy; bchctl weryfikuje je względem głównego CA StartOS.`,
    fr_FR: `- Les sauvegardes excluent désormais les données de blockchain et les journaux pour chaque réseau (mainnet, testnet, testnet4, chipnet et regtest), tout en conservant bchd.conf, store.json et les fichiers TLS.
- Les actions de suppression des données de test et des pairs ciblent désormais testnet/ et les fichiers peers.json par réseau.
- Les valeurs numériques lues depuis bchd.conf sont validées après conversion afin que les valeurs invalides reviennent aux défauts au lieu de NaN ou Infinity.
- Les certificats TLS RPC et gRPC sont désormais émis par la CA StartOS à chaque démarrage pour startos.internal et toutes les adresses publiées ; bchctl vérifie avec la CA racine StartOS.`,
  },
  migrations: {
    // BitcoinCash1 releases from 0.22.2:3 to 0.22.4:0 reach this version
    // without passing through Start9-Community's 0.22.2:3, so its migration
    // (drop onlynet, keep one RPC credential, floor excessiveblocksize) runs
    // here too. On data it has already run on, it changes nothing.
    up: async (opts) => {
      const up = v_0_22_2_3.options.migrations.up
      if (typeof up === 'function') await up(opts)
    },
    down: IMPOSSIBLE,
  },
})
