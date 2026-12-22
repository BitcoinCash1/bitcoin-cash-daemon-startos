import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'

export const current = VersionInfo.of({
  version: '0.22.2:10',
  releaseNotes: {
    en_US: `- Services on this server can now verify BCHD's RPC and gRPC certificate under the name startos.internal.
- Blockchain data and logs left in an existing backup by older versions are removed at the next backup.
- A node without peers no longer counts as synced. Before, a start in the middle of the first sync could mark it as synced for other services and turn Fast Sync off.`,
    es_ES: `- Los servicios de este servidor ya pueden verificar el certificado RPC y gRPC de BCHD con el nombre startos.internal.
- Los datos de blockchain y registros que versiones anteriores dejaron en una copia de seguridad existente se eliminan en la próxima copia.
- Un nodo sin pares ya no cuenta como sincronizado. Antes, un arranque en mitad de la primera sincronización podía marcarlo como sincronizado ante los demás servicios y desactivar Fast Sync.`,
    de_DE: `- Dienste auf diesem Server können das RPC- und gRPC-Zertifikat von BCHD jetzt unter dem Namen startos.internal prüfen.
- Blockchain-Daten und Logs, die ältere Versionen in einem bestehenden Backup hinterlassen haben, werden beim nächsten Backup entfernt.
- Ein Knoten ohne Peers gilt nicht mehr als synchronisiert. Bisher konnte ein Start mitten in der ersten Synchronisierung ihn für andere Dienste als synchronisiert markieren und Fast Sync ausschalten.`,
    pl_PL: `- Usługi na tym serwerze mogą teraz weryfikować certyfikat RPC i gRPC BCHD pod nazwą startos.internal.
- Dane blockchaina i logi pozostawione w istniejącej kopii zapasowej przez starsze wersje są usuwane przy następnej kopii.
- Węzeł bez peerów nie jest już uznawany za zsynchronizowany. Wcześniej uruchomienie w trakcie pierwszej synchronizacji mogło oznaczyć go innym usługom jako zsynchronizowany i wyłączyć Fast Sync.`,
    fr_FR: `- Les services de ce serveur peuvent désormais vérifier le certificat RPC et gRPC de BCHD sous le nom startos.internal.
- Les données de blockchain et les journaux laissés dans une sauvegarde existante par d’anciennes versions sont supprimés à la prochaine sauvegarde.
- Un nœud sans pairs n’est plus considéré comme synchronisé. Auparavant, un démarrage au milieu de la première synchronisation pouvait le marquer comme synchronisé pour les autres services et désactiver Fast Sync.`,
  },
  migrations: {
    up: async ({ effects }) => {
      // Earlier versions could set this on a node without peers. A synced node
      // sets it again on its next start.
      await storeJson.merge(effects, { fullySynced: false })
    },
    down: IMPOSSIBLE,
  },
})
