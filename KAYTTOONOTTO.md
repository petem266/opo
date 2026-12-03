# OPO Tools 1.0 RC — käyttöönotto / Getting started

Julkaisuehdokas / Release candidate · 2.12.2026

## 1. Tiedostot / Files

- **OPO_Tools_Oppilaat_v1.0_RC.zip**: julkinen oppilasportaali / public student portal.
- **OPO_Tools_OPO_v1.0_RC.html**: erillinen opettajan paikallinen työtila / separate local teacher workspace. Älä julkaise GitHubissa / Do not publish this file to GitHub.

## 2. Julkaise oppilasportaali / Publish the student portal

1. Ota varmuuskopio aiemmasta sivustosta. Jos oppilaat ovat jo tallentaneet töitä, pyydä heitä varmuuskopioimaan ne. / Back up the earlier site and any saved student work.
2. Pura ZIP. Siirrä sen sisältö GitHub-repositorion juureen: `index.html`, `.nojekyll`, `src/`, `config/`, `tools/`, `lessons/`, `README.md`. Älä siirrä pelkkää ZIP-tiedostoa. / Extract the archive and upload its contents, not the ZIP itself, to the repository root.
3. GitHub: Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save. Jos Pages on jo käytössä, säilytä nykyinen osoite ja hakemistorakenne. / Keep the existing URL and path if updating an existing deployment.
4. Avaa Pagesin julkaistu osoite. Tarkista etusivu, luokkanäkymät, koulupäivälaskuri ja työkalujen avautuminen. / Open the published Pages URL and verify the dashboard, grade pages, calendar and tools.
5. Avaa OPO-HTML omalta koneeltasi selaimessa. Syötä oppilasportaalin julkaistu osoite työtilan tehtävänantogeneraattoriin. / Open the teacher HTML locally and enter the published student portal URL in the assignment generator.

GitHub Pages is a public static site: unpublished menu entries can still be accessible by direct URL. Do not upload student records, personal files or the teacher workspace. Older commits may retain earlier files. Teams controls assignment distribution, not the technical visibility of a public page. The student portal uses modules and configuration files; opening index.html directly from disk is not a valid test of hosted navigation.

## 3. Omat työt / My work

Avaa työkalu → tee tai muokkaa työ → Tallenna Omiin töihin → anna tallenteelle nimi → palaa portaaliin → Omat työt → Jatka.

Open a tool → complete or edit your work → Save work → name the copy → return to the portal → My work → Continue.

- Tallennus on vapaaehtoinen, paikallinen ja käsin käynnistettävä; ei automaattista pilvitallennusta. Tallenne on viimeksi tallennettu kopio. Lisää keskeneräinen päiväkirjamerkintä, koe tai tutkimuskortti ensin kyseiseen työkaluun ennen yhteistallennusta. / Save explicitly after committing any draft entries in the tool; this is a snapshot, not continuous autosave.
- Omat tavoitteeni käyttää edelleen aikaisempaa IndexedDB-tallennusta ja näkyy samassa koontinäkymässä. / My Goals keeps its existing IndexedDB storage and appears in the same list.
- Työkalujen vanhat JSON-viennit ja niiden omat tallennusratkaisut säilyvät. Varmuuskopio kattaa Omiin töihin tallennetut kopiot, ei automaattisesti kaikkia aiempia työkalukohtaisia luonnoksia. / Older JSON imports/exports and native stores remain; the unified backup covers explicit saved work, not every unsaved or legacy native draft.
- Henkilökohtaiset työt piilotetaan oletuksena. Tavallinen varmuuskopio ei sisällä henkilökohtaisiksi luokiteltuja työkaluja. Myös tavallisissa töissä voi silti olla henkilökohtaisia tietoja. / Personal tools are hidden by default and excluded from regular backup; regular work can also contain personal information.
- Tallennus ei ole salasanasuojattu tai salattu. Älä tallenna henkilökohtaisia vastauksia yhteiskäyttöisellä selainprofiililla. / Storage is not password protected or encrypted; do not save sensitive work in shared browser profiles.
- Varmuuskopioi tarvittaessa, säilytä tiedosto yksityisesti ja poista tallenteet yhteiskoneelta. Selaintietojen tyhjennys tai osoitteen muuttaminen voi katkaista pääsyn vanhoihin tallenteisiin. / Back up privately; clearing browser data or changing the site URL can make saved copies unavailable.

## 4. Opettajan työtila / Teacher workspace

Etusivu, Tehtävänannot, Monistepankki, Tuntisuunnitelmat, Aineistoanalyysi, Julkaisu ja kalenteri.

Dashboard, Assignments, Worksheet library, Lesson plans, Data analysis, Publication & calendar.

- 20 aihetta, viisi monistetyyppiä, FI / EN / FI+EN. Erillinen FI + EN -yhteistulostus, tehtävien muokkaus ja opettajan versio. / 20 topics, five worksheet types, three languages, separate FI and EN printing, editable tasks, teacher version.
- 20 aihekohtaista 45 minuutin tuntirunkoa. Valitse aihe, vuosiluokka ja kieli; avaa monistepankkiin tai vie tuntirunko tekstinä. / 20 topic-specific lesson outlines; choose grade and language, open the worksheet topic or export the outline as text.
- Dynaaminen Vipunen-moniste käyttää lukioiden yleislinjoja. Digitaalinen tilastotyökalu sisältää myös ammatilliset ja erityislinjat. / Dynamic paper worksheet uses general upper-secondary tracks; the digital tool retains vocational and specialist tracks.
- Forms- ja Teams-integraatio ei ole automaattinen. CSV-aineistot käsitellään paikallisesti, ja tehtävät jaetaan Teamsissa käsin. / Forms and Teams workflows remain manual; CSV analysis is local.

## 5. PDF ja palautus / Printing and submission

Käytä työkalun omaa Tulosta / Tallenna PDF -painiketta ja tarkista raportin sisältö ennen palautusta. Yhteinen navigointipalkki ja tallennuspainikkeet eivät kuulu raporttiin. Päiväkirjamerkinnät sisällytetään vain kyseisen työkalun omilla jakovalinnoilla. Palauta Teamsiin käsin.

Use the tool's own Print / Save as PDF control. Check the report before sharing. Shared navigation and storage controls are excluded. Use each journal's explicit report-sharing options. Submit manually to Teams.

## 6. Ylläpito / Annual maintenance

| Aineisto / Data | Päivitys / Update |
|---|---|
| Lukuvuosi / School year | OPO-kalenterieditori → `config/school-year.json`; tarkista koulukohtaiset poikkeukset. |
| Julkaistut työkalut / Published tools | OPO-työtila → `config/publication.json`; ei käyttöoikeussuoja. |
| Vipunen | Vuosittainen uusi aineisto; sovitut lukioalias-säännöt säilytettävä, ammatillisia pk/yo-nimikkeitä ei yhdistellä. Aineisto on vielä useassa työkalutiedostossa, joten päivitys ei ole yhden painikkeen toiminto. |
| Yhteishaku / Joint application | Päivitä päivämäärät ja mahdolliset muuttuneet valintaperusteet työkalujen lähdekoodiin. |
| Verotus, Kela, koulutustarjonta / Tax, benefits, education | Oppilaat käyttävät virallisia lähteitä; tarkista linkit ja voimassa olevat säännöt. |

Nykyinen lukuvuosi 2026–27: Tampereen yleinen kalenteri, koulukohtaisia poikkeuksia ei lisätty. Kevään 2027 yhteishaku 16.2. klo 8 – 16.3. klo 15. Vipunen 2014–2026, 2 654 riviä (1 934 ammatillista), aiemman tarkistetun aineiston mukaisesti.

Lähteet / Sources:
- https://www.tampere.fi/koulutus/perusopetus/koulujen-loma-ajat
- https://opintopolku.fi/konfo/fi/sivu/hakuaikataulut
- https://www.finlex.fi/fi/lainsaadanto/2021/834
- https://www.finlex.fi/fi/lainsaadanto/2017/699

## 7. Testit ja rajaukset / QA and release limits

Tämä on **julkaisuehdokas**, ei varmennettu tuotantoversio. Testiympäristön verkkorajoitus esti sivuston todellisen HTTP-navigoinnin. Chromium-testeissä käytettiin suoraan HTML-sisältöä, simuloitua osoitetta, selaintallennusta ja dashboardin tiedostohakua. / Browser UI tests used direct HTML with mocked URL/storage/fetch because real hosted navigation was blocked.

- 19 erillisellä työkalusivulla tallennus, avaus, päivitys, kielivalinta ja teema testattu (T03 säilyy aina kaksikielisenä). Kuudessa työkalussa tarkistettiin myös esimerkkivastaus; kaikkia lomakekenttiä ja ääritapauksia ei testattu.
- Dashboard: 9. luokan 19 näkyvää työkalua, koulupäivälaskuri, henkilökohtaisten töiden piilotus, varmuuskopion rajaus, tuonti ja tyhjennys testattu simuloidulla tallennuksella. Ajankäyttö on edelleen opettajan linkillä jaettava tehtävä.
- OPO: uuden navigoinnin, tuntirungon, monistepankkiin siirtymisen, Teams-generaattorin ja kalenterin avautumisen käyttöliittymätestit onnistuivat. Aiemman v0.15:n 300 monisteyhdistelmän esikatselutestit säilyvät lähtökohtana.
- Kaikilta 19 erilliseltä työkalusivulta muodostui PDF Chromiumin tulostusmoottorilla; kyse oli perustason tulostustestistä. Kaikkia täytettyjä raportteja, sivujakoja, kieliversioita tai fyysisiä tulosteita ei ole tarkistettu.
- T06:n vanha tallennus/PDF on säilytetty. Sen todellinen IndexedDB-toiminta on varmistettava julkaistussa ympäristössä.
- Kaikille 20 työkalulle on pilottitoteutus; kaikki alkuperäisen laajan vaatimusmäärittelyn lisäominaisuudet eivät ole toteutuneet. Yhtenäinen navigointi ja teema ovat yhteisenä kerroksena, eivät täydellinen visuaalinen uudelleenkirjoitus. Ajankäyttötehtävä on tarkoituksella aina FI+EN.

### Tarkista ennen laajempaa käyttöönottoa / Classroom acceptance checklist

- [ ] Avaa julkaistu etusivu ja kaikki kolme vuosiluokkaa.
- [ ] Avaa Keskittyminen, tee koe, kirjoita pohdinta, tallenna, sulje selain ja avaa työ uudelleen.
- [ ] Vaihda FI → EN → FI+EN ja kokeile toisella työkalulla; testaa vaalea/tumma tila.
- [ ] Tallenna kokeilumerkintä Huomaa hyvä -työkalussa; varmista, että se ei näy tavallisten töiden listassa.
- [ ] Vie ja tuo testivarmuuskopio; varmista ettei vanha työ korvaudu.
- [ ] Tulosta keskittymisen raportti ja kaksi erillistä FI/EN-monistetta. Tarkista vastaukset ja sivujako.
- [ ] Avaa OPO-työtilassa muodostettu Teams-linkki oppilaan selaimessa.
- [ ] Testaa Windows/Edge, iPhone/tabletti ja koulun laitehallinnan rajoitukset.
- [ ] Varmista koulun tietosuoja- ja käyttöohjeet ennen henkilökohtaisten merkintöjen käyttämistä tai keräämistä.

Vasta näiden tarkistusten jälkeen kannattaa ottaa portaali koko koulun käyttöön.
