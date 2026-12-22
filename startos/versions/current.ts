import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { v_0_22_2_3 } from './v0.22.2.3'

export const current = VersionInfo.of({
  version: '0.22.4:3',
  releaseNotes: {
    en_US: `- BCHD starts again on StartOS 0.4.2. The last release could not create its TLS certificate there. On that version, connect to RPC and gRPC by IP address, because the certificate cannot name startos.internal.
- The RPC and gRPC certificate comes from your server's StartOS root CA since the last release. A client that pinned or imported the old self-signed rpc.cert must trust that root CA instead.
- Delete Mainnet Data, Delete Test Network Data and Delete Peer List now need BCHD to be stopped, and they report a failed deletion.
- After a restore, the node is shown to other services as syncing until it has caught up, instead of as already synced.
- A node without peers no longer counts as synced. Before, a start in the middle of the first sync could mark it as synced for other services and turn Fast Sync off.`,
    es_ES: `- BCHD vuelve a arrancar en StartOS 0.4.2. La versión anterior no podía crear allí su certificado TLS. En esa versión, conéctate a RPC y gRPC por dirección IP, porque el certificado no puede incluir startos.internal.
- Desde la versión anterior, el certificado de RPC y gRPC procede de la CA raíz de StartOS de tu servidor. Un cliente que fijó o importó el antiguo rpc.cert autofirmado debe confiar ahora en esa CA raíz.
- Eliminar datos de mainnet, eliminar datos de redes de prueba y eliminar la lista de pares requieren ahora que BCHD esté detenido, e informan si la eliminación falla.
- Tras una restauración, el nodo aparece ante los demás servicios como en sincronización hasta que se pone al día, en lugar de como ya sincronizado.
- Un nodo sin pares ya no cuenta como sincronizado. Antes, un arranque en mitad de la primera sincronización podía marcarlo como sincronizado ante los demás servicios y desactivar Fast Sync.`,
    de_DE: `- BCHD startet unter StartOS 0.4.2 wieder. Die letzte Version konnte dort ihr TLS-Zertifikat nicht erstellen. Verbinden Sie sich unter dieser Version per IP-Adresse mit RPC und gRPC, weil das Zertifikat startos.internal nicht enthalten kann.
- Seit der letzten Version stammt das Zertifikat für RPC und gRPC von der StartOS-Root-CA Ihres Servers. Ein Client, der das alte selbstsignierte rpc.cert festgelegt oder importiert hat, muss stattdessen dieser Root-CA vertrauen.
- Zum Löschen der Mainnet-Daten, der Testnetzwerk-Daten und der Peer-Liste muss BCHD jetzt gestoppt sein, und ein fehlgeschlagenes Löschen wird gemeldet.
- Nach einer Wiederherstellung wird der Knoten anderen Diensten als synchronisierend angezeigt, bis er aufgeholt hat, statt als bereits synchronisiert.
- Ein Knoten ohne Peers gilt nicht mehr als synchronisiert. Bisher konnte ein Start mitten in der ersten Synchronisierung ihn für andere Dienste als synchronisiert markieren und Fast Sync ausschalten.`,
    pl_PL: `- BCHD znów uruchamia się na StartOS 0.4.2. Poprzednia wersja nie mogła tam utworzyć certyfikatu TLS. W tej wersji łącz się z RPC i gRPC po adresie IP, ponieważ certyfikat nie może zawierać nazwy startos.internal.
- Od poprzedniej wersji certyfikat RPC i gRPC pochodzi z głównego CA StartOS Twojego serwera. Klient, który przypiął lub zaimportował stary, samopodpisany rpc.cert, musi teraz zaufać temu głównemu CA.
- Usuwanie danych mainnetu, danych sieci testowych i listy peerów wymaga teraz zatrzymania BCHD, a nieudane usunięcie jest zgłaszane.
- Po przywróceniu kopii węzeł jest pokazywany innym usługom jako synchronizujący się, dopóki nie nadrobi zaległości, a nie jako już zsynchronizowany.
- Węzeł bez peerów nie jest już uznawany za zsynchronizowany. Wcześniej uruchomienie w trakcie pierwszej synchronizacji mogło oznaczyć go innym usługom jako zsynchronizowany i wyłączyć Fast Sync.`,
    fr_FR: `- BCHD démarre à nouveau sous StartOS 0.4.2. La version précédente ne pouvait pas y créer son certificat TLS. Sous cette version, connectez-vous à RPC et gRPC par adresse IP, car le certificat ne peut pas contenir startos.internal.
- Depuis la version précédente, le certificat RPC et gRPC provient de la CA racine StartOS de votre serveur. Un client qui avait épinglé ou importé l'ancien rpc.cert autosigné doit désormais faire confiance à cette CA racine.
- Supprimer les données de mainnet, les données des réseaux de test ou la liste des pairs demande désormais que BCHD soit arrêté, et un échec de suppression est signalé.
- Après une restauration, le nœud apparaît aux autres services comme en cours de synchronisation jusqu'à ce qu'il ait rattrapé son retard, au lieu de déjà synchronisé.
- Un nœud sans pairs n'est plus considéré comme synchronisé. Auparavant, un démarrage au milieu de la première synchronisation pouvait le marquer comme synchronisé pour les autres services et désactiver Fast Sync.`,
  },
  migrations: {
    // BitcoinCash1 releases from 0.22.2:3 to 0.22.4:0 reach this version
    // without passing through Start9-Community's 0.22.2:3, so its migration
    // (drop onlynet, keep one RPC credential, floor excessiveblocksize) runs
    // here too. On data it has already run on, it changes nothing.
    up: async (opts) => {
      const up = v_0_22_2_3.options.migrations.up
      if (typeof up === 'function') await up(opts)
      // Earlier versions could set this on a node without peers. A synced node
      // sets it again on its next start.
      await storeJson.merge(opts.effects, { fullySynced: false })
    },
    down: IMPOSSIBLE,
  },
})
