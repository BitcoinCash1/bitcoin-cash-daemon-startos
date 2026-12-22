import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.22.2:10',
  releaseNotes: {
    en_US: `- Services on this server can now verify BCHD's RPC and gRPC certificate under the name startos.internal.
- Blockchain data and logs left in an existing backup by older versions are removed at the next backup.`,
    es_ES: `- Los servicios de este servidor ya pueden verificar el certificado RPC y gRPC de BCHD con el nombre startos.internal.
- Los datos de blockchain y registros que versiones anteriores dejaron en una copia de seguridad existente se eliminan en la próxima copia.`,
    de_DE: `- Dienste auf diesem Server können das RPC- und gRPC-Zertifikat von BCHD jetzt unter dem Namen startos.internal prüfen.
- Blockchain-Daten und Logs, die ältere Versionen in einem bestehenden Backup hinterlassen haben, werden beim nächsten Backup entfernt.`,
    pl_PL: `- Usługi na tym serwerze mogą teraz weryfikować certyfikat RPC i gRPC BCHD pod nazwą startos.internal.
- Dane blockchaina i logi pozostawione w istniejącej kopii zapasowej przez starsze wersje są usuwane przy następnej kopii.`,
    fr_FR: `- Les services de ce serveur peuvent désormais vérifier le certificat RPC et gRPC de BCHD sous le nom startos.internal.
- Les données de blockchain et les journaux laissés dans une sauvegarde existante par d’anciennes versions sont supprimés à la prochaine sauvegarde.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
