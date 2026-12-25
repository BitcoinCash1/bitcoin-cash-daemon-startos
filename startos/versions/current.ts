import { randomUUID } from 'node:crypto'
import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { shape, storeJson } from '../fileModels/store.json'
import { v_0_22_2_3 } from './v0.22.2.3'

export const current = VersionInfo.of({
  version: '0.22.4:7',
  releaseNotes: {
    en_US: `- Fix: BCHD now accepts more than five peers at a time through Tor. They all reach it from the same address, and BCHD allows five connections per address. With an onion address on the Peer Interface, that limit is now your Max Peers setting, unless bchd.conf has its own maxpeersperip line.
- Fix: BCHD now announces an onion address as soon as you add it to the Peer Interface. Before, it did so only after the next restart. It restarts by itself when you add or remove one.`,
    es_ES: `- Corrección: BCHD ya acepta más de cinco pares a la vez a través de Tor. Todos llegan desde la misma dirección, y BCHD permite cinco conexiones por dirección. Con una dirección onion en la Interfaz de pares, ese límite es ahora tu ajuste Máximo de pares, salvo que bchd.conf tenga su propia línea maxpeersperip.
- Corrección: BCHD anuncia ahora una dirección onion en cuanto la añades a la Interfaz de pares. Antes solo lo hacía tras el siguiente reinicio. Se reinicia solo cuando añades o quitas una.`,
    de_DE: `- Korrektur: BCHD nimmt jetzt mehr als fünf Peers gleichzeitig über Tor an. Sie kommen alle von derselben Adresse, und BCHD erlaubt fünf Verbindungen pro Adresse. Mit einer Onion-Adresse an der Peer-Schnittstelle gilt dafür jetzt deine Einstellung Maximale Peers, außer bchd.conf hat eine eigene Zeile maxpeersperip.
- Korrektur: BCHD gibt eine Onion-Adresse jetzt bekannt, sobald du sie der Peer-Schnittstelle hinzufügst. Bisher geschah das erst nach dem nächsten Neustart. Es startet von selbst neu, wenn du eine hinzufügst oder entfernst.`,
    pl_PL: `- Poprawka: BCHD przyjmuje teraz więcej niż pięć węzłów naraz przez Tor. Wszystkie łączą się z tego samego adresu, a BCHD pozwala na pięć połączeń z jednego adresu. Gdy Interfejs węzłów ma adres onion, limitem jest teraz ustawienie Maksymalna liczba węzłów, chyba że bchd.conf ma własny wiersz maxpeersperip.
- Poprawka: BCHD ogłasza teraz adres onion od razu po dodaniu go do Interfejsu węzłów. Wcześniej działo się to dopiero po następnym uruchomieniu. BCHD uruchamia się ponownie samo po dodaniu lub usunięciu takiego adresu.`,
    fr_FR: `- Correction : BCHD accepte désormais plus de cinq pairs à la fois par Tor. Ils arrivent tous de la même adresse, et BCHD autorise cinq connexions par adresse. Avec une adresse onion sur l'Interface des pairs, cette limite est désormais votre réglage Nombre maximal de pairs, sauf si bchd.conf contient sa propre ligne maxpeersperip.
- Correction : BCHD annonce désormais une adresse onion dès que vous l'ajoutez à l'Interface des pairs. Auparavant, il ne le faisait qu'après le redémarrage suivant. Il redémarre de lui-même lorsque vous en ajoutez ou en retirez une.`,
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
