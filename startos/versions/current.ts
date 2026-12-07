import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { v_0_22_2_3 } from './v0.22.2.3'

export const current = VersionInfo.of({
  version: '0.22.4:1',
  releaseNotes: {
    en_US: `- Runs BCHD 0.22.4.
- Services that use this node, such as Fulcrum BCH, BCH Explorer and the BCH mining pools, can connect to it without access to its blockchain data, configuration or TLS key, once they are updated too.
- Peers and RPC and gRPC clients can connect to BCHD over the server's IPv6 addresses.
- BCHD keeps one set of RPC credentials. View RPC Credentials shows the username, password and RPC port as copyable fields, and Change RPC Credentials replaces them. Delete RPC Credentials is removed. An install with several credentials keeps the first, the one BCHD was using.
- Allowed Networks is removed. BCHD connects over every network unless Onion-Only Mode is on, and in that mode sends every outbound connection through Tor.
- Excessive Block Size accepts 32000000 (32 MB) or more. A smaller saved value becomes 32000000.
- A task from Fulcrum or the BCH Explorer changes only the settings it names, and Database Cache keeps the value you set.
- Node Info shows each value as its own labelled field.
- Block templates for mining pools are filled by fee from the first byte, so low-fee transactions are no longer left out.
- The package is available in Spanish, German, Polish and French.`,
    es_ES: `- Ejecuta BCHD 0.22.4.
- Los servicios que usan este nodo, como Fulcrum BCH, BCH Explorer y los pools de minería de BCH, pueden conectarse a él sin acceso a sus datos de blockchain, su configuración ni su clave TLS, una vez que también se actualicen.
- Los pares y los clientes RPC y gRPC pueden conectarse a BCHD a través de las direcciones IPv6 del servidor.
- BCHD guarda un único par de credenciales RPC. Ver credenciales RPC muestra el usuario, la contraseña y el puerto RPC en campos copiables, y Cambiar credenciales RPC los sustituye. Se elimina Borrar credenciales RPC. Una instalación con varias credenciales conserva la primera, la que BCHD estaba usando.
- Se elimina Redes permitidas. BCHD se conecta por todas las redes salvo que el modo solo onion esté activado y, en ese modo, envía todas las conexiones salientes por Tor.
- Tamaño de bloque excesivo admite 32000000 (32 MB) o más. Un valor guardado menor pasa a 32000000.
- Una tarea de Fulcrum o de BCH Explorer cambia solo los ajustes que indica, y la caché de la base de datos conserva el valor que configuraste.
- Información del nodo muestra cada valor en su propio campo con nombre.
- Las plantillas de bloque para los pools de minería se llenan por comisión desde el primer byte, así que las transacciones con comisiones bajas ya no quedan fuera.
- El paquete está disponible en español, alemán, polaco y francés.`,
    de_DE: `- Verwendet BCHD 0.22.4.
- Dienste, die diesen Knoten nutzen, etwa Fulcrum BCH, BCH Explorer und die BCH-Mining-Pools, können sich ohne Zugriff auf seine Blockchain-Daten, seine Konfiguration oder seinen TLS-Schlüssel mit ihm verbinden, sobald sie ebenfalls aktualisiert sind.
- Peers sowie RPC- und gRPC-Clients können sich über die IPv6-Adressen des Servers mit BCHD verbinden.
- BCHD speichert genau einen Satz RPC-Zugangsdaten. RPC-Zugangsdaten anzeigen zeigt Benutzername, Passwort und RPC-Port in kopierbaren Feldern, und RPC-Zugangsdaten ändern ersetzt sie. RPC-Zugangsdaten löschen entfällt. Eine Installation mit mehreren Zugangsdaten behält die ersten, die BCHD verwendet hat.
- Erlaubte Netzwerke entfällt. BCHD verbindet sich über alle Netzwerke, sofern der Nur-Onion-Modus nicht aktiv ist, und leitet in diesem Modus jede ausgehende Verbindung über Tor.
- Übermäßige Blockgröße akzeptiert 32000000 (32 MB) oder mehr. Ein kleinerer gespeicherter Wert wird zu 32000000.
- Eine Aufgabe von Fulcrum oder dem BCH Explorer ändert nur die Einstellungen, die sie nennt, und der Datenbank-Cache behält den eingestellten Wert.
- Knoteninformationen zeigt jeden Wert in einem eigenen beschrifteten Feld.
- Blockvorlagen für Mining-Pools werden ab dem ersten Byte nach Gebühr gefüllt, sodass Transaktionen mit niedriger Gebühr nicht mehr außen vor bleiben.
- Das Paket ist auf Spanisch, Deutsch, Polnisch und Französisch verfügbar.`,
    pl_PL: `- Działa na BCHD 0.22.4.
- Usługi korzystające z tego węzła, takie jak Fulcrum BCH, BCH Explorer i pule wydobywcze BCH, mogą łączyć się z nim bez dostępu do jego danych blockchaina, konfiguracji i klucza TLS, gdy również zostaną zaktualizowane.
- Węzły oraz klienci RPC i gRPC mogą łączyć się z BCHD przez adresy IPv6 serwera.
- BCHD przechowuje jeden zestaw danych uwierzytelniających RPC. Pokaż dane uwierzytelniające RPC wyświetla nazwę użytkownika, hasło i port RPC w polach do skopiowania, a Zmień dane uwierzytelniające RPC je zastępuje. Akcja Usuń dane uwierzytelniające RPC zostaje usunięta. Instalacja z kilkoma danymi logowania zachowuje pierwsze, których używał BCHD.
- Usunięto Dozwolone sieci. BCHD łączy się przez wszystkie sieci, chyba że włączony jest tryb tylko onion, a w tym trybie kieruje każde połączenie wychodzące przez Tor.
- Nadmierny rozmiar bloku przyjmuje 32000000 (32 MB) lub więcej. Mniejsza zapisana wartość zmienia się na 32000000.
- Zadanie od Fulcrum lub BCH Explorer zmienia tylko ustawienia, które wskazuje, a pamięć podręczna bazy danych zachowuje ustawioną wartość.
- Informacje o węźle pokazują każdą wartość w osobnym, opisanym polu.
- Szablony bloków dla pul wydobywczych są wypełniane według opłat od pierwszego bajtu, więc transakcje z niskimi opłatami nie są już pomijane.
- Pakiet jest dostępny po hiszpańsku, niemiecku, polsku i francusku.`,
    fr_FR: `- Utilise BCHD 0.22.4.
- Les services qui utilisent ce nœud, comme Fulcrum BCH, BCH Explorer et les pools de minage BCH, peuvent s’y connecter sans accès à ses données de blockchain, à sa configuration ni à sa clé TLS, une fois mis à jour eux aussi.
- Les pairs et les clients RPC et gRPC peuvent se connecter à BCHD via les adresses IPv6 du serveur.
- BCHD conserve un seul jeu d’identifiants RPC. Afficher les identifiants RPC montre le nom d’utilisateur, le mot de passe et le port RPC dans des champs copiables, et Modifier les identifiants RPC les remplace. Supprimer des identifiants RPC est retiré. Une installation qui avait plusieurs identifiants conserve le premier, celui qu’utilisait BCHD.
- Réseaux autorisés est supprimé. BCHD se connecte sur tous les réseaux, sauf si le mode onion uniquement est activé ; dans ce mode, chaque connexion sortante passe par Tor.
- Taille de bloc excessive accepte 32000000 (32 Mo) ou plus. Une valeur enregistrée plus petite devient 32000000.
- Une tâche de Fulcrum ou de BCH Explorer ne modifie que les réglages qu’elle nomme, et le cache de la base de données conserve la valeur que vous avez définie.
- Informations sur le nœud affiche chaque valeur dans son propre champ nommé.
- Les modèles de bloc pour les pools de minage sont remplis par frais dès le premier octet, si bien que les transactions à frais bas ne sont plus laissées de côté.
- Le paquet est disponible en espagnol, allemand, polonais et français.`,
  },
  migrations: {
    // BitcoinCash1 releases from 0.22.2:3 to 0.22.4:0 reach this version
    // without passing through Start9-Community's 0.22.2:3, so its migration
    // (drop onlynet, keep one RPC credential, floor excessiveblocksize) runs
    // here too. On data it has already run on, it changes nothing.
    up: async (opts) => {
      const up = v_0_22_2_3.options.migrations.up
      if (typeof up === 'function') await up(opts)
    },
    down: IMPOSSIBLE,
  },
})
