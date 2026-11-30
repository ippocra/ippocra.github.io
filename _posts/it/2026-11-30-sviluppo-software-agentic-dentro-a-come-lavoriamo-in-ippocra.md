---
title: "Sviluppo software agentic: dentro a come lavoriamo in Ippocra"
categories: news
excerpt: "Non è un demo. È un collega che tocca 38 repository, apre 589 PR, e lascia che un umano decida se mergiare. Dentro a come funziona lo sviluppo software agentic in Ippocra."
lang: it
description: "Come funziona lo sviluppo agentic in Ippocra: 38 repository, 589 PR, e un umano su ogni merge. Otto mesi di numeri reali."
keywords: sviluppo software agentic, Sara26-aa, commit, pull request, AI locale, ILAI, Ippocra, agentic development, AI per sviluppatori, collega AI, repository, code review, feature, fix, security
page_id: sviluppo-software-agentic-ippocra
header:
    teaser: /assets/images/screenshots/agentic-software-development-inner-look.webp
classes: wide
tags: ilai, ai
---

<p style="text-align:center;">
  <img src="/assets/images/screenshots/agentic-software-development-inner-look.webp" alt="Acquerello: una mano umana taglia un ramo di linee git, una mano cristallina teal lo innesta — il passaggio di mano" style="max-width:920px;width:100%;border-radius:12px;box-shadow:0 4px 24px rgba(15,59,46,0.10);margin:1.5rem 0;"/>
</p>
<p style="text-align:center;font-size:0.92rem;color:#5b6b63;margin-top:-0.6rem;">
  Otto mesi, 38 repository, 1.696 commit. Il picco è ottobre: 422.
</p>

**"Ma un agente può davvero scrivere codice in produzione?"**

Sì. E non stiamo parlando di un demo che funziona in un ambiente controllato. Stiamo parlando di 38 repository reali, su due organizzazioni GitHub, con feature deployate, bug fissati, e security patch verificate.

Questa è una finestra su come funziona, dentro, lo sviluppo software agentic in Ippocra — una delle <a href="/ilai/specializzazioni/">specializzazioni di ILAI</a> che usiamo ogni giorno.

## Chi è Sara26-aa

Sara26-aa è il nostro utente di lavoro su GitHub. È il nome che compare nei commit quando è <a href="/ilai/">ILAI</a> a scrivere il codice. Non è un bot che genera scaffold. È un collega che legge il contesto, propone la modifica, apre la PR, e lascia che un essere umano decida se mergiare.

Ogni commit che vedi con quel nome è il risultato di un ciclo: l'agente legge il repository, capisce cosa serve, scrive il codice, gira i test, e apre una pull request. Un umano guarda il diff. Se va bene, mergea. Se no, l'agente corregge.

## I numeri di otto mesi

**1.696 commit** da marzo a novembre 2026. **680 pull request** aperte, **589 mergeate**. **38 repository** toccati, dal CRM alla fatturazione, dal sito marketing al backend del product.

La ripartizione per tipo di commit dice più del totale:

- **608 feature** (36%) — nuova funzionalità, implementazione, creazione di componenti
- **478 fix** (28%) — bug, correzioni, patch
- **32 security** — vulnerabilità, credenziali, esposizione
- **123 chore/infra** — CI, deploy, configurazione, dipendenze
- **52 test**, **58 docs**, **33 refactor**

Non è solo volume. È mix. Un agente che fa solo feature e non fixa, non è un collega: è un generatore di debito tecnico. Il fatto che 28% del lavoro sia fix — bug che l'agente ha trovato, capito, e corretto — dice che sta lavorando su codice esistente, non solo su greenfield.

## Dove lavora

I primi tre repository per volume:

- **ippocra-crm** — 335 commit, 832 file. Il CRM interno, il system integrator che raccoglie contatti, relazioni e dati tra gli strumenti che già usiamo. <a href="/il-crm-intelligente">Vedi la specializzazione →</a>
- **mothership** — 248 commit. Il control plane di ILAI: billing, spend, plafond, portale.
- **ippocra-web** — 236 commit, 884 file. L'app web del product.

Poi: il sito marketing (135 commit), il backend di ILAI (77), il sito ILAI (73 + 77 su ideallab-site), rendiconto (64), <a href="/bilbo-lasentinella-sulla-montagna">Bilbo</a> (52), Heimdall (44), sosoldi (35), faro-desktop (34), e altre 25 repository con contributi da 1 a 28 commit.

Ogni repository ha una storia diversa. Alcuni sono stati toccati per settimane di fila, altri per una singola settimana intensiva. Il pattern non è uniforme: è il pattern di un team che lavora su più fronti.

<p style="text-align:center;">
  <img src="/assets/images/screenshots/sara26-aa-contributions-chart.webp" alt="Grafico a barre: commit mensili di Sara26-aa da marzo a novembre 2026, con picco a ottobre (422)" style="max-width:920px;width:100%;border-radius:12px;box-shadow:0 4px 24px rgba(15,59,46,0.10);margin:1.5rem 0;"/>
</p>

## Il ritmo

I commit per mese, con il picco a ottobre (422) e settembre al secondo posto (380):

La media è **~10 commit al giorno lavorativo** e **~3,5 PR merged al giorno**.

Confrontato con il ritmo di un team:

- Un senior developer full-time fa in media 800–1.200 commit/anno e 100–200 PR/anno
- Sara26-aa: proiezione annuale di **~2.550 commit** e **~880 PR**
- In pratica: **batte un singolo senior di 2-3x** e si avvicina a un team di 3-4 dev

La differenza non è solo il numero. È che non c'è code review da attendere, non c'è context switching tra due progetti, non c'è il martedì pomeriggio in cui il dev è in riunione e il codice aspetta. Il lavoro va avanti nel momento in cui glielo dai.

## Il processo

Detto "aggiungi il supporto per X nel repository Y", il ciclo è questo:

**Legge.** Apre il repository, legge il codice esistente, capisce la struttura, trova dove si inserisce la modifica. Non parte da zero: parte da quello che c'è.

**Propone.** Scrive il codice, gira i test, apre una pull request con il diff, la descrizione, e la motivazione. Una PR che un essere umano può leggere, approvare, o rifiutare.

**Verifica.** Se i test sono verdi, la PR è pronta. Se sono rossi, corregge e riapre. Non mergea da solo: il merge è sempre una decisione umana.

**Migliora.** Dopo il merge, se il codice viene toccato da un bug o da una feature successiva, l'agente lo aggiorna. Non lascia il codice che ha scritto e se ne va.

## Cosa non è

Non è un sostituto del team. È un collega in più. Il codice che produce viene reviewato da un essere umano prima del merge. Le 589 PR merged sono 589 volte in cui un umano ha guardato il diff, ha approvato, e ha spinto il bottone.

Non è un generatore di scaffold. Le feature che produce sono feature che funzionano in produzione, con i dati reali, per i clienti reali.

Non è un'automazione. Un'automazione fa la stessa cosa sempre. Sara26-aa legge il contesto, decide cosa fare, e si adatta al repository che sta toccando.

## Il punto

Otto mesi fa, il primo commit di Sara26-aa è stato su una pricing page. SEO, value proposition. Piccolo.

Oggi tocca 38 repository, scrive feature, fixa bug, patcha vulnerabilità, e genera il codice che i nostri clienti usano ogni giorno.

Il numero che conta non è 1.696. È che il lavoro non si è mai fermato. Non c'è stato un giorno in cui il codice non è avanzato, perché il collega non ha smesso di lavorare.

<em>Correlato: <a href="/ilai/">Benvenuto ILAI</a> · <a href="/bilbo-lasentinella-sulla-montagna">Bilbo: la sentinella sulla montagna</a></em>
