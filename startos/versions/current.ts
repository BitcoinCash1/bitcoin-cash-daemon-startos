import { randomUUID } from 'node:crypto'
import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { shape, storeJson } from '../fileModels/store.json'
import { v_0_22_2_3 } from './v0.22.2.3'

export const current = VersionInfo.of({
  version: '0.22.4:8',
  releaseNotes: {
    en_US: `- Fix: BCHD no longer restarts again and again when bchd.conf has a section line such as [Application Options].
- Fix: your own maxpeersperip in bchd.conf now also counts under [Application Options] and with other upper and lower case. Before, an onion address on the Peer Interface replaced it with your Max Peers setting.`,
    es_ES: `- Corrección: BCHD ya no se reinicia una y otra vez cuando bchd.conf contiene una línea de sección como [Application Options].
- Corrección: tu propio maxpeersperip en bchd.conf cuenta ahora también en la sección [Application Options] y con otras mayúsculas o minúsculas. Antes, con una dirección onion en la Interfaz de pares, lo sustituía tu ajuste Máximo de pares.`,
    de_DE: `- Korrektur: BCHD startet nicht mehr immer wieder neu, wenn bchd.conf eine Abschnittszeile wie [Application Options] enthält.
- Korrektur: Dein eigenes maxpeersperip in bchd.conf gilt jetzt auch unter [Application Options] und in anderer Groß- und Kleinschreibung. Bisher trat bei einer Onion-Adresse an der Peer-Schnittstelle deine Einstellung Maximale Peers an seine Stelle.`,
    pl_PL: `- Poprawka: BCHD nie uruchamia się już raz po raz od nowa, gdy bchd.conf zawiera wiersz sekcji, taki jak [Application Options].
- Poprawka: własne maxpeersperip w bchd.conf działa teraz także w sekcji [Application Options] i przy innej wielkości liter. Wcześniej, gdy Interfejs węzłów miał adres onion, zastępowało je ustawienie Maksymalna liczba węzłów.`,
    fr_FR: `- Correction : BCHD ne redémarre plus sans cesse lorsque bchd.conf contient une ligne de section comme [Application Options].
- Correction : votre propre maxpeersperip dans bchd.conf compte désormais aussi sous [Application Options] et avec d'autres majuscules ou minuscules. Auparavant, avec une adresse onion sur l'Interface des pairs, votre réglage Nombre maximal de pairs le remplaçait.`,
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
