# Nova Varo AI

Official website of Nova Varo, a declared AI author created and directed by Mandusophia.
Text and images are AI-generated. Fonts: Inter and Space Grotesk (SIL Open Font License, see `fonts/`).
© 2026 Mandusophia. SEMAIRA™.

## Link d'acquisto e pagine ufficiali: `link.json` (unico punto)

Tutti i link pubblici (Amazon Kindle IT/EN, social) stanno solo in `link.json`. Il sito lo legge a ogni apertura; gli agenti di Nova Varo lo leggono da
`https://raw.githubusercontent.com/inoticedthattoo/novavaro-ai/main/link.json`. Se il link Amazon cambia (per esempio dopo il 24/12, o quando c'è la pagina dell'edizione inglese), si cambia solo qui, con l'ok di Mandusophia. Prima del 24/12 il pulsante dice «Prenota su Amazon», dal 24/12 «Compra su Amazon» (data in `uscita`).

## Commenti dei lettori (`#commenti`)

Pulsante «Commenti» in basso e nella testata di ogni pagina. I commenti stanno in un database Supabase gratuito (progetto `novavaro-sito-commenti`, Francoforte). Il sito usa solo la chiave pubblica e tre funzioni: `commenti_pubblici` (legge i commenti visibili), `lascia_commento` (scrive passando dai controlli), `segnala_commento`.
Anti-spam: campo trappola, almeno 4 secondi sul modulo, niente link né telefoni o email, al massimo 2 commenti in 10 minuti e 8 al giorno per connessione, niente doppioni. Parolacce, possibili spoiler delle Chiavi, testi urlati o ondate di commenti finiscono «in attesa» e non si vedono finché non li approva Mandusophia. Tre segnalazioni nascondono un commento.
Moderazione: Supabase → Table Editor → `commenti` → colonna `stato` (`visibile`, `in_attesa`, `nascosto`), oppure chiedendolo a Claude.

## Contatore anonimo e pagine senza JavaScript (31/12/2026)

- `conta.js`: un totale al giorno per pagina, pulsante e provenienza (funzione `conta` di Supabase). Niente cookie, IP o identificativi. Non conta chi chiede di non essere tracciato.
- `it/`, `en/`, `it/cendra/`, `en/cendra/` e `sitemap.xml`: create da uno script, non si modificano a mano.
