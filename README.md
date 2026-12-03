# OPO Tools v1.0 RC — oppilasportaali / Student portal

**Julkaisuehdokas / Release candidate, 2.12.2026.**

Julkaise ZIPin sisältö GitHub Pagesissa, älä erillistä OPO-työtilaa. / Publish the ZIP contents, not the separate teacher workspace. See `KAYTTOONOTTO.md` for current setup and acceptance tests.

20 pilottityökalua, koulupäivälaskuri, yhteinen navigointi, paikallinen Omat työt -tallennus, yksityiset tallenteet erillisessä näkymässä ja varmuuskopiot. T06 säilyttää aiemman tallennusmuotonsa. Tallennus edellyttää oppilaan valintaa; ei pilvipalvelua tai automaattista Teams-palautusta. T03-ajankäyttötehtävä on aina kaksikielinen ja jaetaan edelleen opettajan tehtävälinkillä. Muissa työkaluissa FI / EN / FI+EN.

Testattu suoralla HTML-sisällöllä, simuloidulla tallennuksella ja PDF-tulostusmoottorilla. Julkaistun sivuston navigointi, todellinen pysyvä tallennus ja kaikki tulostusvariaatiot ovat vielä käyttöönottotestejä.

---

## Versiohistoria / Release history
Alla olevat vanhojen versioiden rajaukset kuvaavat niiden julkaisuhetkeä. Nykyiset tiedot ovat tämän tiedoston alussa sekä käyttöönottotiedostossa. / Older limitations below describe their original releases; see the current notes above.

# OPO Tools v0.12 – oppilasportaali / student portal

Julkaise tämän ZIP-tiedoston sisältö GitHub Pagesissa (main, root). Älä julkaise paikallista OPO-työtilaa. / Publish the contents of this ZIP on GitHub Pages (main, root). Do not publish the separate local teacher workspace.

Uutta / New: T07 Admission Points Calculator and T14 Admissions Statistics (grades 8–9), FI/EN/FI+EN. T06 and the separate grade 9 bilingual time-use lesson remain. Configure public visibility via config/publication.json. Visibility is not access control.

Vipunen: earlier v5 embedded dataset, 2014–2026, 2,654 records (1,934 vocational). All vocational records checked against original CSV; no vocational aliases or merging across pk/yo, programme renames or campuses. Approved upper-secondary aliases retained. Missing or ambiguous data not converted to zero. Historical scoring rules differ. Data updated 12 October 2026 according to source export metadata.

Calculator: Finlex 838/2021 and 699/2017. Regular basic-education joint application estimate, no entrance exam points. Default weights 1 for academic subjects and 0 for arts/practical subjects (editable). Individual grades excluded from printed report by default. No automatic storage or backend; transfer of aggregate figures via local URL fragment only. Target blanks use current values. Special tracks may use other scales. Verify programme-specific rules in Studyinfo.

The new modules are standalone pages linked from the dashboard, not yet integrated with My Work. PDF via browser print. Teacher workspace stays local. Test in browser before classroom use.

## v0.5 — Yhteishakusuunnitelma / Joint Application Planner

- 9. luokan T13, FI / EN / FI+EN. Enintään 7 järjestettävää hakutoivetta, hakukohdekohtaiset tiedot, perustelut, muistilista, tilastokuvaajat, JSON-versiohistoria ja tulostettava PDF-raportti.
- Hakukohdehakemisto johdettu v0.4 Vipunen-aineistosta ja samoista nimisäännöistä. 650 ryhmää, joista 188 on mukana vuoden 2026 aineistossa. Vuoden 2027 tarjonta on tarkistettava Opintopolusta. Ammatilliset nimet, pk/yo ja toimipisteet ennallaan.
- T07 ja T14: tulokset tai yksittäinen hakukohde siirtokoodina. Kopioi ja liitä olemassa olevaan suunnitelmaan tai avaa uusi suunnitelma. Ei automaattista oppilastietojen tallennusta.
- T13:n +2 pistettä vain, jos hakutoive 1 on ammatillinen perustutkinto (ei yo-historiallisille kohteille automaattista omaa pistettä). Erityislinjojen omaa valintamittaria ei oleteta.
- Hakuaika 16.2.2027 klo 8 – 16.3.2027 klo 15. Lähteet: https://opintopolku.fi/konfo/fi/sivu/hakuaikataulut ; https://www.finlex.fi/fi/lainsaadanto/2021/834 ; https://www.finlex.fi/fi/lainsaadanto/2017/699 .
- Opettajan v0.5 HTML säilytetään erillään, ei GitHubiin.
- Testit: JavaScript-syntaksi ja Chromium DOM -testit (HTML syötetty selaimeen; tiedosto-URL:n navigointi estetty ympäristössä). Julkaistun sivuston navigointi, PDF-tulostus ja Teams-palautus testattava omassa ympäristössä.
- Suunnitelma ei vielä yhdisty portaalin Omat työt -tallennukseen. Käytä JSON-tiedostoa.

## v0.6 — Lukuvuosikalenteri / School year calendar

Koulupäivälaskuri (entinen T12) on nyt yhteinen etusivun ja kaikkien vuosiluokkien dashboard-elementti, ei tehtävä tai julkaisuvalinta. 21 erillistä työkalua; tunnisteet säilyvät. FI / EN / FI+EN.

Päivitä ainoastaan `config/school-year.json`: lukuvuoden nimi, ensimmäinen ja viimeinen päivä, lomat ja arkipyhät (alku ja loppu mukaan lukien), ylimääräiset koulupäivät (esim. päätöslauantai). OPO-työtilassa on editori ja JSON-vienti. Tuo nykyinen tiedosto ennen muokkausta. Lataa korvaava JSON GitHubiin. Kalenterin lähde: Tampereen kaupungin perusopetuksen työ- ja loma-ajat, https://www.tampere.fi/koulutus/perusopetus/koulujen-loma-ajat (tarkistettu 1.12.2026). Koulukohtaisia poikkeuksia ei ole lisätty ilman vahvistusta.

Laskenta: Helsinki-aikavyöhykkeen päivämäärä, ma–pe, lomat pois, erikseen merkityt koulupäivät mukaan. Tänään mukana jäljellä olevissa päivissä, jos koulupäivä. 2026–27: 189 päivää yleisellä kalenterilla; 1.12.2026 jäljellä 111 päivää. Väärä tai puuttuva kalenteri näyttää virheen, ei nollaa. Laskuri ei arvaa uuden lukuvuoden päivämääriä.

OPO v0.6 HTML pidetään paikallisena, ei julkaista GitHubiin.

## v0.7 – Motivaatiomittari / Motivation Survey

T04 on julkaistu kaikille vuosiluokille. Kieli FI, EN, FI+EN. Oppilas valitsee aineet, arvioi motivaation −10…+10, tunnistaa hyvän asian ja perustelee sen. A2/B2 valinnaisia. Pohdinta ja kuvaaja, PDF-tulostus myös keskeneräiselle työlle, JSON-luonnos. Ainekohtaiset tekstit vain oppilaan valinnalla PDF:ään. OPO-työtila luo Teams-linkit ja Forms-kysymyspohjan; Forms-kysely luodaan käsin. Excel-vastaukset tallennetaan CSV UTF-8 -muotoon. Kahden ryhmän tai ajankohdan paikallinen vertailu, sarakekartoitus, keskiarvot, mediaanit, n ja jakaumat, PNG-vienti. Alle 5 kelvollisen vastauksen tulokset piilotetaan. Ei suoraa XLSX-tuontia tai Forms-integraatiota.

The survey includes motivation ratings, positive observations and reasons, a live chart, reflection, print/PDF and draft export. Teacher workspace supports CSV analysis of two groups; export Forms data to CSV UTF-8 first.

## v0.8 – Huomaa hyvä / Notice the Good

T02 on julkaistu 7.–9. luokkien dashboardeissa. Avaa myös itsenäisesti `tools/notice-the-good.html`. Ikäryhmät 1–3, 4–6, 7–9 ja aikuiset; FI/EN/FI+EN, oma harjoitus ja yhteinen älytaulu. Päivän kysymys, kolme hyvää asiaa, oppiaine, viikko- ja lukukausipohdinta (lukukausi rajattu tammi–kesä / elo–joulu), vapaaehtoinen toimijuuspohdinta. Pienimmille kuvasymbolit ja suullinen harjoitus. Älytaululla nimetön hyvän puu, tulostus ja tyhjennys; ei päiväkirjatietoja. Omat merkinnät, kategoriat, kuvaajat, suosikit ja valittujen merkintöjen PDF. Oletuksena vain istuntomuisti; selaintallennus erikseen suostumuksella, vain omalla laitteella. Ei palvelintallennusta, synkronointia tai yhteistä Omat työt -integraatiota. Julkinen URL ei ole käyttöoikeussuoja. OPO v0.8 HTML pidetään paikallisena. Teams-generaattori mahdollistaa myös harjoituksen ilman palautusta.

T02 is available in grade dashboards and as a standalone page. All language and age modes, board tree, personal reflections, optional browser storage, selected print/PDF and teacher instructions. No student accounts or server storage.

## v0.9 – Tunnepäiväkirja / Emotion Journal
T01 on julkaistu 7.–9. luokkien dashboardeissa. Itsenäinen `tools/emotion-journal.html` toimii myös paikallisesti. FI/EN/FI+EN, useita merkintöjä päivässä, jälkikäteen kirjaaminen, asteikko −5…+5, tunnesanat, voimakkuus 1–5, valinnainen muistiinpano, muokkaus ja poisto. Aikajana, tilannekohtainen keskiarvo ja n, jakauma sekä enintään 14 päivän lämpökartta. Suodatukset 7/30 päivää tai kaikki ja tilanne. Puuttuvat havainnot eivät ole nollia. Tallennus vain istunnossa oletuksena; selaintallennus erikseen valiten ja palautus vahvistaen, JSON-vienti ja tuonti. PDF oletuksena vain kirjoitetut pohdinnat; tilastot ja yksittäiset merkinnät valinnaisesti. Ei diagnoosia, automaattista jakamista tai Omat työt -integraatiota. OPO v0.9 pidetään paikallisena. Julkaistun sivun URL on julkinen; Teams ohjaa tehtävien ajoitusta.

## v0.10 – Oppimislaboratorio / Learning lab
T08–T11: itsenäiset FI/EN/FI+EN-pilottityökalut, JSON-tiedostojen vienti/tuonti, selain-PDF ja erillinen OPO:n Teams-ohjegeneraattori. T08 ja T09 7/9, T10 ja T11 7/8/9. Omat työt -yhteistallennus ei vielä käytössä. Oma oppimiseni tuo valittuja tuloksia T08–T10:n JSON-tiedostoista, tunnistekohtainen deduplikointi; ajastimen ja koelukusuunnitelman minuutteja ei summata yhteen. Julkaise vain oppilas-ZIP, säilytä OPO-HTML paikallisesti.

## v0.11 – Mikä minulle on tärkeää? / What Matters to Me?
T05: 7. ja 9. luokan FI/EN/FI+EN-työkalu. Omia kategorioita, erilliset tärkeys- ja toteutumisarviot, pylväät ja valinnainen tutkakuvaaja, kahdeksan ajatuskoetta, pieni askel ja tuen tarve. Valinnainen ajankäyttöpäiväkirjan JSON-tuonti (vain todellisen päivän minuutit, ei pohdintatekstejä). PDF:ään valitaan jaettavat osat, oletuksena ei mitään. JSON-vienti sisältää koko työn. OPO:ssa Teams-ohjegeneraattori. Ei yhteistallennusta Omat työt -näkymään. Julkaise vain oppilas-ZIP, säilytä OPO-HTML paikallisesti.


## v0.12 — Ammatit, TET ja tulevaisuus / Careers, work experience and futures

- T15 Ammattietsivä / Career Explorer (8–9): `tools/career-explorer.html`. Tutkimuskortit ja lähteet, koulutusreitit, palkka- ja koulutusaikavertailu, omat mieltymykset, suosikit ja esitysrungot. Nimipankki on rajallinen ideapankki, ei ajantasainen ammattitietokanta. / Research cards and sources, education routes, salary and duration comparisons, preferences, favourites and presentation outlines. Suggestions are a small idea bank, not a current occupational database.
- T16 TET (8–9): `tools/tet-toolkit.html`. Hakuseuranta, hakemuksen ja CV:n luonnos, haastatteluharjoittelu, 1–30 päivän päiväkirja, oppimistavoitteet, työelämätaidot ja valittavat raportit. Ei viestien lähettämistä. Koulukohtaiset ohjeet ja sopimukset erikseen. / Application tracking, editable application and CV, interview practice, 1–30-day journal, learning goals, work skills and selectable reports. No automatic sending. School-specific instructions and agreements are separate.
- T17 Tulevaisuuspolut / Future Pathways (7–9): `tools/future-pathways.html`. Kaksi seuraustasoa, muokattavat yhteydet, SVG-vienti, kolme polkua, vaikutuspiirit ja versiot. Tuo ammattisuosikkien tai hakusuunnitelman nimet JSON-tiedostosta. / Two consequence levels, editable connections, SVG export, three pathways, circles of influence and versions. Import names from career favourites or application plan JSON.
- FI/EN/FI+EN, vapaaehtoinen selaintallennus, JSON-vienti ja tuonti, PDF-esikatselu ja tulostus. JSON sisältää kaikki kentät; tarkista tiedostot ennen jakoa. / Three language modes, opt-in browser storage, JSON export/import, PDF preview and print. JSON includes all fields; check files before sharing.
- OPO-työtilassa uusi Teams-generaattori näille kolmelle työkalulle, tehtäväkohtaiset palautusosiot. Oppilasportaalin julkaisuasetukset päivitetty. / New teacher Teams generator with task-specific output sections, updated publication settings.
- Aiemmat työkalut säilyvät. Uudet työkalut eivät vielä liity yhteiseen Omat työt -tallennukseen, eikä reaaliaikaista yhteismuokkausta tai rajapintaintegraatiota ole. / Existing tools retained. New tools are not yet integrated with shared My Work storage, live collaboration or APIs.


## v0.13
T18 Budjettisimulaattori ja Kela-etsivä, T19 Palkka ja verotus, T20 Omaan kotiin, T22 Rahankäyttöpäiväkirja. T21 Säästäminen ja sijoittaminen on poistettu rekisteristä ja julkaisuasetuksista. Palkka- ja asumistiedot viedään budjettiin JSON-siirtotiedostolla. Laskentaprosentit ja Kela-arviot tutkitaan virallisista lähteistä; ei automaattista etuus- tai verolaskentaa. Tyhjät rahamäärät käsitellään nollina. Oppilaan tiedot eivät siirry palvelimelle. Työkalut eivät ole vielä yhteisessä Omat työt -tallennuksessa.

## v0.14
Shared navigation and saved language preferences (except the legacy time-use task which remains FI+EN). Shared navigation theme, full dashboard light/dark mode; experimental tool stimuli and individual tool colors unchanged. Teacher-only worksheet library in separate OPO HTML, not this public ZIP. All previous tool scripts retained.
