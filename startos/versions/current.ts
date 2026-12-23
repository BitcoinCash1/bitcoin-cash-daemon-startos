import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { v_0_22_2_3 } from './v0.22.2.3'

export const current = VersionInfo.of({
  version: '0.22.4:4',
  releaseNotes: {
    en_US: `- Node Info no longer says Complete before BCHD knows the height it has to reach. Until then, Node Info and Blockchain Sync say Waiting for a sync target. A pruned node is no longer called archival.
- Blockchain data and logs that older versions left in an existing backup are removed at the next backup.
- Fix: after Reindex Chainstate, a crash or a stop by BCHD itself no longer makes it start the whole rebuild again.
- Fix: a Minimum Relay Fee of 0, which current BCHD versions refuse, no longer stops it from starting. The default fee is used instead.`,
    es_ES: `- Información del nodo ya no indica Completada antes de que BCHD sepa qué altura debe alcanzar. Hasta entonces, Información del nodo y Sincronización de la cadena muestran Esperando una altura objetivo de sincronización. Un nodo podado ya no aparece como completo.
- Los datos de la cadena de bloques y los registros que versiones anteriores dejaron en una copia existente se eliminan en la próxima copia.
- Corrección: tras Reindexar el chainstate, si BCHD falla o se detiene por sí mismo ya no vuelve a empezar toda la reconstrucción.
- Corrección: una Comisión mínima de retransmisión de 0, que las versiones actuales de BCHD rechazan, ya no impide que se inicie. Se usa la comisión predeterminada.`,
    de_DE: `- Knoteninformationen zeigt nicht mehr Abgeschlossen an, bevor BCHD die Zielhöhe kennt. Bis dahin steht dort und unter Blockchain-Synchronisierung: Warte auf eine Zielhöhe für die Synchronisierung. Ein gekürzter Knoten wird nicht mehr als vollständig bezeichnet.
- Blockchain-Daten und Protokolle, die ältere Versionen in einem bestehenden Backup hinterlassen haben, werden beim nächsten Backup entfernt.
- Korrektur: Wenn BCHD nach Chainstate neu indizieren abstürzt oder sich selbst beendet, beginnt der gesamte Neuaufbau nicht mehr von vorn.
- Korrektur: Eine Mindest-Relaygebühr von 0, die aktuelle BCHD-Versionen ablehnen, verhindert den Start nicht mehr. Stattdessen gilt die Standardgebühr.`,
    pl_PL: `- Informacje o węźle nie pokazują już stanu Zakończona, zanim BCHD pozna docelową wysokość. Do tego czasu Informacje o węźle i Synchronizacja łańcucha pokazują: Oczekiwanie na docelową wysokość synchronizacji. Przycięty węzeł nie jest już opisywany jako pełny.
- Dane łańcucha bloków i dzienniki pozostawione w istniejącej kopii przez starsze wersje są usuwane przy następnej kopii.
- Poprawka: gdy po użyciu Ponownie zindeksuj chainstate BCHD ulegnie awarii albo sam się zatrzyma, cała odbudowa nie zaczyna się już od nowa.
- Poprawka: Minimalna opłata przekazywania równa 0, którą obecne wersje BCHD odrzucają, nie uniemożliwia już uruchomienia. Używana jest wtedy opłata domyślna.`,
    fr_FR: `- Informations sur le nœud n'affiche plus Terminée avant que BCHD connaisse la hauteur à atteindre. D'ici là, Informations sur le nœud et Synchronisation de la chaîne affichent : En attente d'une hauteur cible de synchronisation. Un nœud élagué n'est plus présenté comme complet.
- Les données de la blockchain et les journaux laissés dans une sauvegarde existante par d'anciennes versions sont supprimés à la prochaine sauvegarde.
- Correction : après Réindexer le chainstate, si BCHD plante ou s'arrête de lui-même, toute la reconstruction ne recommence plus depuis le début.
- Correction : des Frais de relais minimaux de 0, que les versions actuelles de BCHD refusent, n'empêchent plus son démarrage. Les frais par défaut sont alors utilisés.`,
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
