import { randomUUID } from 'node:crypto'
import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { shape, storeJson } from '../fileModels/store.json'
import { v_0_22_2_3 } from './v0.22.2.3'

export const current = VersionInfo.of({
  version: '0.22.4:6',
  releaseNotes: {
    en_US: `- Fix: if BCHD crashes or is killed during Reindex Chainstate or just after it, the old UTXO set no longer comes back. BCHD now starts a rebuild again that it had not saved yet, continues one it had saved, and does not repeat a finished one.
- If BCHD crashed or was killed during a Reindex Chainstate on an earlier version, or in the 30 minutes after it, run it again.
- Saving Node Settings on a test network no longer turns off Transaction Index and Address Index because of a Fast Sync setting for Mainnet, and that setting is kept.`,
    es_ES: `- Corrección: si BCHD falla o se cierra de forma forzada durante Reindexar el chainstate o justo después, ya no vuelve el conjunto UTXO anterior. BCHD empieza de nuevo una reconstrucción que aún no había guardado, continúa la que había guardado y no repite una terminada.
- Si BCHD falló o se cerró de forma forzada durante Reindexar el chainstate en una versión anterior, o en los 30 minutos siguientes, ejecútalo otra vez.
- Guardar Ajustes del nodo en una red de pruebas ya no desactiva Índice de transacciones ni Índice de direcciones por un ajuste de Sincronización rápida para Mainnet, y ese ajuste se conserva.`,
    de_DE: `- Korrektur: Wenn BCHD während Chainstate neu indizieren oder kurz danach abstürzt oder hart beendet wird, kommt das alte UTXO-Set nicht mehr zurück. BCHD beginnt einen noch nicht gespeicherten Neuaufbau erneut, setzt einen gespeicherten fort und wiederholt einen fertigen nicht.
- Falls BCHD in einer früheren Version während Chainstate neu indizieren oder in den 30 Minuten danach abgestürzt ist oder hart beendet wurde, führe es noch einmal aus.
- Das Speichern von Knoteneinstellungen in einem Testnetz schaltet Transaktionsindex und Adressindex nicht mehr wegen einer Einstellung von Schnellsynchronisierung für Mainnet aus, und diese Einstellung bleibt erhalten.`,
    pl_PL: `- Poprawka: gdy BCHD ulegnie awarii lub zostanie wymuszone jego zamknięcie w trakcie Ponownie zindeksuj chainstate albo tuż po nim, stary zbiór UTXO już nie wraca. BCHD zaczyna od nowa odbudowę, której jeszcze nie zapisało, kontynuuje zapisaną i nie powtarza ukończonej.
- Jeśli we wcześniejszej wersji BCHD uległo awarii lub zostało wymuszone jego zamknięcie w trakcie Ponownie zindeksuj chainstate albo w ciągu 30 minut po nim, uruchom tę akcję jeszcze raz.
- Zapisanie Ustawienia węzła w sieci testowej nie wyłącza już opcji Indeks transakcji i Indeks adresów z powodu ustawienia Szybka synchronizacja dla sieci Mainnet, a to ustawienie zostaje zachowane.`,
    fr_FR: `- Correction : si BCHD plante ou est arrêté de force pendant Réindexer le chainstate ou juste après, l'ancien ensemble UTXO ne revient plus. BCHD recommence une reconstruction qu'il n'avait pas encore enregistrée, continue celle qu'il avait enregistrée et ne répète pas une reconstruction terminée.
- Si BCHD a planté ou a été arrêté de force pendant Réindexer le chainstate dans une version antérieure, ou dans les 30 minutes suivantes, relancez-le.
- Enregistrer Paramètres du nœud sur un réseau de test ne désactive plus Index des transactions ni Index des adresses à cause d'un réglage Synchronisation rapide prévu pour Mainnet, et ce réglage est conservé.`,
  },
  migrations: {
    // BitcoinCash1 releases from 0.22.2:3 to 0.22.4:0 reach this version
    // without passing through Start9-Community's 0.22.2:3, so its migration
    // (drop onlynet, keep one RPC credential, floor excessiveblocksize) runs
    // here too. On data it has already run on, it changes nothing.
    up: async (opts) => {
      const up = v_0_22_2_3.options.migrations.up
      if (typeof up === 'function') await up(opts)
      await storeJson.update(opts.effects, (current) => {
        const { reindexChainstate, ...store } = current ?? shape.parse({})
        return {
          ...store,
          // Earlier versions could set this on a node without peers. A synced
          // node sets it again on its next start.
          fullySynced: false,
          // A rebuild that was still waiting becomes a request.
          reindexRequest:
            reindexChainstate === true ? randomUUID() : store.reindexRequest,
        }
      })
    },
    down: IMPOSSIBLE,
  },
})
