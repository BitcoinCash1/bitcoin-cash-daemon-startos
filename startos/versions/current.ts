import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.22.2:9',
  releaseNotes: {
    en_US: `- Backups now leave out the blockchain data and logs for every network (mainnet, testnet, testnet4, chipnet and regtest), keeping bchd.conf, store.json and the TLS files.
- Delete Test Network Data and Delete Peers now use the correct BCHD paths. Stop BCHD before deleting network data or peer lists.
- Numeric values read from bchd.conf are now validated after conversion so hand-edited invalid values fall back to defaults instead of NaN or Infinity.
- RPC and gRPC use certificates issued by the StartOS CA. Bridge clients on StartOS 0.4.2 must use the bridge IP instead of startos.internal. Clients that pinned or imported the old self-signed rpc.cert stop connecting after this update — trust the server's StartOS root CA instead.`,
    es_ES: `- Las copias de seguridad ahora omiten los datos de blockchain y registros de todas las redes (mainnet, testnet, testnet4, chipnet y regtest), conservando bchd.conf, store.json y los archivos TLS.
- Las acciones para borrar datos de prueba y pares ahora usan las rutas correctas de BCHD. Detén BCHD antes de borrar datos de red o listas de pares.
- Los valores numéricos leídos de bchd.conf se validan tras la conversión para que valores inválidos vuelvan al valor predeterminado en lugar de NaN o Infinity.
- RPC y gRPC usan certificados emitidos por la CA de StartOS. En StartOS 0.4.2, los clientes del puente deben usar la IP del puente en lugar de startos.internal. Los clientes que fijaron o importaron el antiguo rpc.cert autofirmado dejan de conectar tras esta actualización: confía en la CA raíz de StartOS del servidor.`,
    de_DE: `- Backups lassen nun die Blockchain-Daten und Logs für jedes Netzwerk aus (mainnet, testnet, testnet4, chipnet und regtest) und behalten bchd.conf, store.json sowie die TLS-Dateien.
- Die Aktionen zum Löschen von Testnetzdaten und Peers nutzen nun die richtigen BCHD-Pfade. Halte BCHD an, bevor du Netzwerkdaten oder Peerlisten löschst.
- Aus bchd.conf gelesene Zahlenwerte werden nach der Umwandlung geprüft, sodass ungültige Werte auf Standardwerte zurückfallen statt NaN oder Infinity.
- RPC und gRPC verwenden Zertifikate der StartOS-CA. Auf StartOS 0.4.2 müssen Clients auf der Netzwerkbrücke die Bridge-IP statt startos.internal verwenden. Clients, die das alte selbstsignierte rpc.cert fixiert oder importiert haben, verbinden sich nach diesem Update nicht mehr — vertraue stattdessen der StartOS-Root-CA des Servers.`,
    pl_PL: `- Kopie zapasowe pomijają teraz dane blockchaina i logi dla każdej sieci (mainnet, testnet, testnet4, chipnet i regtest), zachowując bchd.conf, store.json i pliki TLS.
- Akcje usuwania danych sieci testowej i listy peerów korzystają teraz z właściwych ścieżek BCHD. Zatrzymaj BCHD przed usunięciem danych sieci lub list peerów.
- Wartości liczbowe z bchd.conf są sprawdzane po konwersji, dzięki czemu błędne wpisy wracają do domyślnych zamiast NaN lub Infinity.
- RPC i gRPC używają certyfikatów wystawionych przez CA StartOS. W StartOS 0.4.2 klienci korzystający z mostu sieciowego muszą używać adresu IP mostu zamiast startos.internal. Klienci, którzy przypięli lub zaimportowali stary samopodpisany rpc.cert, przestaną się łączyć po tej aktualizacji — zaufaj głównemu CA StartOS serwera.`,
    fr_FR: `- Les sauvegardes excluent désormais les données de blockchain et les journaux pour chaque réseau (mainnet, testnet, testnet4, chipnet et regtest), tout en conservant bchd.conf, store.json et les fichiers TLS.
- Les actions de suppression des données de test et des pairs utilisent désormais les bons chemins de BCHD. Arrêtez BCHD avant de supprimer les données réseau ou les listes de pairs.
- Les valeurs numériques lues depuis bchd.conf sont validées après conversion afin que les valeurs invalides reviennent aux défauts au lieu de NaN ou Infinity.
- RPC et gRPC utilisent des certificats émis par la CA StartOS. Sur StartOS 0.4.2, les clients du pont réseau doivent utiliser l’adresse IP du pont au lieu de startos.internal. Les clients qui ont épinglé ou importé l’ancien rpc.cert auto-signé ne pourront plus se connecter après cette mise à jour — faites confiance à la CA racine StartOS du serveur.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
