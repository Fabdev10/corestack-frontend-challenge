# CoreStack Frontend Challenge - Soluzione

## Prima di iniziare

Partirei dal flusso principale: fetch dei post, rendering base e stati loading/error.
Poi aggiungerei il form con validazione minima ma chiara per evitare invii inutili.
Come extra sceglierei una ricerca client-side per migliorare usabilita su liste lunghe.
L'ambiguita principale e se persistere il nuovo post lato server: qui lo tratto come locale.

## Stack

- React 18
- Vite 5

## Avvio progetto

```bash
npm install
npm run dev
```

Build produzione:

```bash
npm run build
```

## Cosa ho deciso di fare e perche

- Recupero post da `https://jsonplaceholder.typicode.com/posts`.
- Gestione completa di loading, errore e retry manuale.
- Form per creare un nuovo post con validazione su campi obbligatori e userId numerico.
- Inserimento dei nuovi post in testa alla lista per feedback immediato.
- Ricerca testuale su titolo e body come comportamento extra.
- UI responsive con gerarchia visiva semplice e leggibile.

## Cosa non ho fatto e perche

- Nessuna persistenza reale dei nuovi post su backend: API placeholder e requisito non vincolante.
- Nessuna paginazione: con la ricerca client-side il caso base rimane usabile.
- Nessuna libreria di state management: per questa scala e sufficiente stato locale React.

## Compromessi

- Ho privilegiato chiarezza del flusso rispetto a un'architettura piu estesa.
- La gestione errori e concentrata su messaggi sintetici, senza codici dettagliati lato UI.

## Cosa migliorerei con piu tempo

- Test su componenti e validazione form.
- Persistenza mock piu realistica con optimistic update e rollback.
- Virtualizzazione lista per dataset molto grandi.
- Miglioramenti accessibilita (focus management e annunci aria-live).

