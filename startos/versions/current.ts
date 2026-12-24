import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { v_0_22_2_3 } from './v0.22.2.3'

export const current = VersionInfo.of({
  version: '0.22.4:5',
  releaseNotes: {
    en_US: `- Fix: a crash or a restart just after Reindex Chainstate has started no longer loses the rebuild.
- If you stopped or restarted BCHD during a Reindex Chainstate on a version before 0.22.4:0, or soon after it, run it again. BCHD 0.22.2 could be left with an incomplete UTXO set and no error.
- Reindex Chainstate is now disabled while Prune Depth or Fast Sync is on and after Fast Sync was used, because BCHD needs every block for it. Before, the rebuild was skipped without a message. If BCHD finds that blocks are missing, the rebuild is cancelled, you get a notification, and BCHD keeps running.
- Fix: BCHD no longer fails to start with Fast Sync on a test network. Fast Sync works on Mainnet only and is ignored on the other networks.
- Excessive Block Size and Minimum Relay Fee only accept values that BCHD can start with. Excessive Block Size does not change which blocks are valid, except on Regtest, and its description now says so.`,
    es_ES: `- Corrección: un fallo o un reinicio justo después de empezar Reindexar el chainstate ya no hace perder la reconstrucción.
- Si detuviste o reiniciaste BCHD durante Reindexar el chainstate, o poco después, en una versión anterior a 0.22.4:0, ejecútalo otra vez. BCHD 0.22.2 podía quedar con un conjunto UTXO incompleto y sin ningún error.
- Reindexar el chainstate está ahora desactivado mientras Profundidad de poda o Sincronización rápida estén activadas y después de haber usado Sincronización rápida, porque BCHD necesita todos los bloques para ello. Antes, la reconstrucción se omitía sin ningún aviso. Si BCHD detecta que faltan bloques, la reconstrucción se cancela, recibes una notificación y BCHD sigue funcionando.
- Corrección: BCHD ya no deja de arrancar con Sincronización rápida en una red de pruebas. Solo funciona en Mainnet y se ignora en las demás redes.
- Tamaño de bloque excesivo y Comisión mínima de retransmisión solo aceptan valores con los que BCHD puede arrancar. Tamaño de bloque excesivo no cambia qué bloques son válidos, salvo en Regtest, y su descripción ahora lo indica.`,
    de_DE: `- Korrektur: Bei einem Absturz oder Neustart kurz nach dem Beginn von Chainstate neu indizieren geht der Neuaufbau nicht mehr verloren.
- Falls du BCHD während oder kurz nach Chainstate neu indizieren in einer Version vor 0.22.4:0 gestoppt oder neu gestartet hast, führe es noch einmal aus. BCHD 0.22.2 konnte danach ein unvollständiges UTXO-Set haben, ohne Fehlermeldung.
- Chainstate neu indizieren ist jetzt deaktiviert, solange Pruning-Tiefe oder Schnellsynchronisierung eingeschaltet ist und nachdem die Schnellsynchronisierung verwendet wurde, weil BCHD dafür alle Blöcke braucht. Bisher fiel der Neuaufbau dann ohne Hinweis aus. Stellt BCHD fest, dass Blöcke fehlen, wird der Neuaufbau abgebrochen, du bekommst eine Benachrichtigung, und BCHD läuft weiter.
- Korrektur: BCHD startet jetzt auch mit Schnellsynchronisierung in einem Testnetz. Sie funktioniert nur auf Mainnet und wird in den anderen Netzwerken ignoriert.
- Übermäßige Blockgröße und Mindest-Relaygebühr nehmen nur noch Werte an, mit denen BCHD starten kann. Übermäßige Blockgröße ändert nicht, welche Blöcke gültig sind, außer auf Regtest, und die Beschreibung sagt das jetzt.`,
    pl_PL: `- Poprawka: awaria lub restart tuż po rozpoczęciu Ponownie zindeksuj chainstate nie powoduje już utraty odbudowy.
- Jeśli BCHD w wersji starszej niż 0.22.4:0 zostało zatrzymane lub zrestartowane w trakcie Ponownie zindeksuj chainstate albo krótko po nim, uruchom tę akcję jeszcze raz. BCHD 0.22.2 mogło zostać z niepełnym zbiorem UTXO, bez żadnego błędu.
- Ponownie zindeksuj chainstate jest teraz wyłączone, gdy włączono opcję Głębokość przycinania lub Szybka synchronizacja, oraz po użyciu szybkiej synchronizacji, ponieważ BCHD potrzebuje do tego wszystkich bloków. Wcześniej odbudowa była pomijana bez komunikatu. Jeśli BCHD wykryje brak bloków, odbudowa jest anulowana, otrzymujesz powiadomienie, a BCHD działa dalej.
- Poprawka: BCHD uruchamia się teraz także z opcją Szybka synchronizacja w sieci testowej. Działa ona tylko w sieci Mainnet, a w pozostałych sieciach jest ignorowana.
- Nadmierny rozmiar bloku i Minimalna opłata przekazywania przyjmują tylko wartości, z którymi BCHD może się uruchomić. Nadmierny rozmiar bloku nie zmienia tego, które bloki są prawidłowe, z wyjątkiem sieci Regtest, i opis teraz to mówi.`,
    fr_FR: `- Correction : un plantage ou un redémarrage juste après le début de Réindexer le chainstate ne fait plus perdre la reconstruction.
- Si vous avez arrêté ou redémarré BCHD pendant Réindexer le chainstate, ou peu après, dans une version antérieure à 0.22.4:0, relancez-le. BCHD 0.22.2 pouvait garder un ensemble UTXO incomplet, sans aucune erreur.
- Réindexer le chainstate est désormais désactivé tant que Profondeur d'élagage ou Synchronisation rapide est activée et après l'utilisation de la synchronisation rapide, car BCHD a besoin de tous les blocs pour cela. Auparavant, la reconstruction était ignorée sans message. Si BCHD constate qu'il manque des blocs, la reconstruction est annulée, vous recevez une notification et BCHD continue de fonctionner.
- Correction : BCHD démarre maintenant aussi avec Synchronisation rapide sur un réseau de test. Elle fonctionne uniquement sur Mainnet et est ignorée sur les autres réseaux.
- Taille de bloc excessive et Frais de relais minimaux n'acceptent plus que des valeurs avec lesquelles BCHD peut démarrer. Taille de bloc excessive ne change pas quels blocs sont valides, sauf sur Regtest, et sa description l'indique désormais.`,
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
