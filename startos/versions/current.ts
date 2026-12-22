import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'

export const current = VersionInfo.of({
  version: '0.22.2:9',
  releaseNotes: {
    en_US: `- Backups now leave out the blockchain data and logs for every network, and keep your settings and credentials. Data that older versions left in an existing backup is removed at the next backup.
- Delete Test Network Data and Delete Peers now use the correct BCHD paths. Stop BCHD before deleting network data or peer lists.
- Invalid numbers in bchd.conf fall back to their defaults.
- RPC and gRPC use certificates issued by your server's StartOS root CA, which other services can also verify under the name startos.internal. A client that pinned or imported the old self-signed rpc.cert stops connecting after this update. Trust the server's StartOS root CA instead.
- Outside regtest, the node waits for a sync target before reporting that it is synced. Before, a start in the middle of the first sync could mark it as synced for other services and turn Fast Sync off. If that happened to you, you can turn Fast Sync on again in Node Settings.`,
    es_ES: `- Las copias de seguridad omiten los datos de blockchain y los registros de todas las redes, y conservan la configuración y las credenciales. Los datos que versiones anteriores dejaron en una copia existente se eliminan en la próxima copia.
- Las acciones para borrar datos de redes de prueba y pares usan ahora las rutas correctas de BCHD. Detén BCHD antes de borrar datos de red o listas de pares.
- Los números no válidos de bchd.conf vuelven a su valor predeterminado.
- RPC y gRPC usan certificados emitidos por la CA raíz de StartOS de tu servidor, que los demás servicios también pueden verificar con el nombre startos.internal. Un cliente que fijó o importó el antiguo rpc.cert autofirmado deja de conectar tras esta actualización. Confía en su lugar en la CA raíz de StartOS del servidor.
- Fuera de regtest, el nodo espera una altura objetivo antes de indicar que está sincronizado. Antes, un arranque en mitad de la primera sincronización podía marcarlo como sincronizado ante los demás servicios y desactivar Fast Sync. Si te ocurrió, puedes volver a activar Fast Sync en Node Settings.`,
    de_DE: `- Backups lassen die Blockchain-Daten und Logs aller Netzwerke aus und behalten Einstellungen und Zugangsdaten. Daten, die ältere Versionen in einem bestehenden Backup hinterlassen haben, werden beim nächsten Backup entfernt.
- Die Aktionen zum Löschen von Testnetzdaten und Peers nutzen nun die richtigen BCHD-Pfade. Halte BCHD an, bevor du Netzwerkdaten oder Peerlisten löschst.
- Ungültige Zahlen in bchd.conf fallen auf ihre Standardwerte zurück.
- RPC und gRPC verwenden Zertifikate der StartOS-Root-CA deines Servers, die andere Dienste auch unter dem Namen startos.internal prüfen können. Ein Client, der das alte selbstsignierte rpc.cert fixiert oder importiert hat, verbindet sich nach diesem Update nicht mehr. Vertraue stattdessen der StartOS-Root-CA des Servers.
- Außerhalb von Regtest wartet der Knoten auf eine Zielblockhöhe, bevor er sich als synchronisiert meldet. Bisher konnte ein Start mitten in der ersten Synchronisierung ihn für andere Dienste als synchronisiert markieren und Fast Sync ausschalten. Falls das bei dir passiert ist, kannst du Fast Sync in den Node Settings wieder einschalten.`,
    pl_PL: `- Kopie zapasowe pomijają dane blockchaina i logi wszystkich sieci, zachowując ustawienia i dane logowania. Dane pozostawione w istniejącej kopii przez starsze wersje są usuwane przy następnej kopii.
- Akcje usuwania danych sieci testowej i listy peerów korzystają teraz z właściwych ścieżek BCHD. Zatrzymaj BCHD przed usunięciem danych sieci lub list peerów.
- Nieprawidłowe liczby w bchd.conf wracają do wartości domyślnych.
- RPC i gRPC używają certyfikatów wystawionych przez główne CA StartOS Twojego serwera, które inne usługi mogą też weryfikować pod nazwą startos.internal. Klient, który przypiął lub zaimportował stary samopodpisany rpc.cert, przestanie się łączyć po tej aktualizacji. Zaufaj zamiast tego głównemu CA StartOS serwera.
- Poza siecią regtest węzeł czeka na docelową wysokość bloku, zanim zgłosi zakończenie synchronizacji. Wcześniej uruchomienie w trakcie pierwszej synchronizacji mogło oznaczyć go innym usługom jako zsynchronizowany i wyłączyć Fast Sync. Jeśli tak się stało, możesz ponownie włączyć Fast Sync w Node Settings.`,
    fr_FR: `- Les sauvegardes excluent désormais les données de blockchain et les journaux de tous les réseaux, et conservent vos paramètres et identifiants. Les données laissées dans une sauvegarde existante par d’anciennes versions sont supprimées à la prochaine sauvegarde.
- Les actions de suppression des données de test et des pairs utilisent désormais les bons chemins de BCHD. Arrêtez BCHD avant de supprimer les données réseau ou les listes de pairs.
- Les nombres non valides dans bchd.conf reviennent à leur valeur par défaut.
- RPC et gRPC utilisent des certificats émis par la CA racine StartOS de votre serveur, que les autres services peuvent aussi vérifier sous le nom startos.internal. Un client qui a épinglé ou importé l’ancien rpc.cert auto-signé ne se connecte plus après cette mise à jour. Faites confiance à la CA racine StartOS du serveur.
- Hors regtest, le nœud attend de connaître la hauteur cible avant de se déclarer synchronisé. Auparavant, un démarrage au milieu de la première synchronisation pouvait le marquer comme synchronisé pour les autres services et désactiver Fast Sync. Si cela vous est arrivé, vous pouvez réactiver Fast Sync dans Node Settings.`,
  },
  migrations: {
    up: async ({ effects }) => {
      // Earlier versions could set this without a sync target.
      await storeJson.merge(effects, { fullySynced: false })
    },
    down: IMPOSSIBLE,
  },
})
