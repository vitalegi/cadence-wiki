# cadence-wiki

Wiki pubblica di Cadence (anagrafica: famiglie, forme, mosse, passive, titoli, piani), in italiano e inglese. Sito statico
VitePress su GitHub Pages: <https://vitalegi.github.io/cadence-wiki/>.

Le pagine sono **generate** dai dati del gioco: non si scrivono a mano. Dal repository `cadence`:

```bash
pnpm wiki ../cadence-wiki
```

Crea la cartella `wiki/<lingua>/<versione>/` della versione corrente (le versioni già presenti non si toccano) e aggiorna
home ed elenco delle versioni. Poi commit e push su `main`: il workflow `.github/workflows/wiki.yml` costruisce e
pubblica il sito. Struttura e dettagli: `sviluppo/wiki.md` in `vitalegi/cadence-docs`.

In locale: `pnpm install`, poi `pnpm wiki:dev` (anteprima) o `pnpm wiki:build`.

Pages va abilitata una volta: Settings → Pages → Source: GitHub Actions.
