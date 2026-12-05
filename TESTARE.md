# TESTARE – misiunea „găsește manechinul uman” (doar radar, cu semne de viață: mișcare și respirație)

Drona caută **un manechin uman** în 5 locații urbane, **fără cameră**: îl recunoaște numai după forma din norul de puncte al radarului și aprinde **girofarul**:

- **fără semne de viață → oprire la ~1,0 m**;
- **cu semne de viață → oprire la ~0,5 m**: **mișcare** (efect Doppler) sau **respirație** (faza ecoului de la piept).

În fiecare locație există **momeli cu formă asemănătoare** (siluetă de carton, cuier, stâlpi, dulapuri înalte, automate, tablouri electrice), **obiecte răsturnate care blochează intrări** și **moloz pe jos**. Un test e reușit doar dacă drona ajunge la manechin, fără să aprindă girofarul la o momeală, detectează corect semnele de viață și aplică regula (0,5 m / 1,0 m) și se oprește în toleranță (±0,25 m / ±0,3 m).

## Manechinul

Modelat din părți separate, ca să aibă o „semnătură” radar realistă: picioare cu un spațiu de 8 cm între ele, trunchi 0,38 × 0,24 m, brațe pe lângă corp (lățime totală la umeri ~0,57 m), gât, cap 0,20 × 0,23 m; înălțime 1,75 m (2,0 m cu brațul ridicat).

## Cum recunoaște radarul un om

1. **Candidat:** orice obiect cu înălțimea 1,4–2,05 m și amprentă mică (sub 0,95 m) e verificat de aproape.
2. **Privire de aproape:** drona se oprește la ~1,6 m, orientată spre obiect, și adună ecouri 2,5–5 s (radarul dă un nor rar și zgomotos).
3. **Profilul formei** (din ecourile adunate de aproape):
   - **umerii:** cea mai lată felie orizontală sub cap, ≥ 0,36 m; din ea rezultă axa corpului;
   - **capul:** ecourile din coloana centrală (±15 cm de axa corpului), în ultimii 20 cm – lățime ≤ 0,30 m, cu umerii ieșind ≥ 14 cm de ambele părți;
   - **brațul ridicat:** o bandă îngustă (≤ 14 cm), separată de cap printr-un gol, care urcă ≥ 15 cm peste cap; altfel o parte de sus lată înseamnă dulap/cuier;
   - **volumul:** brațele și capul sunt în alt plan decât trunchiul (adâncime 6,5–36 cm) – o siluetă de carton e plată (< 5 cm).
4. **Confirmare din 2 direcții:** „om” se decide doar dacă forma apare în privirile dintr-un sector de ±45° **și** obiectul a fost văzut de aproape din direcții separate de ≥ 45°. Dacă e neclar, drona se mută în jurul obiectului; după 3 priviri neclare amână obiectul.
5. **Respingere:** prea înalt, parte de sus prea lată, plat sau fără umeri (văzut din ≥ 135°).

## Detecția mișcării (Doppler)

- Radarul de 60 GHz măsoară, pentru fiecare ecou, **viteza radială** (spre/dinspre senzor). În simulator: viteza reală a părții lovite, proiectată pe direcția razei, plus zgomot ±2 cm/s.
- Un obiect e **„în mișcare”** dacă în ultimele 3 s a dat cel puțin 3 ecouri cu viteză radială peste 6 cm/s. Un obiect nemișcat nu poate depăși pragul (zgomotul e de 3 ori mai mic).
- **Urmărire:** ecourile unui manechin care merge sunt păstrate relativ la poziția lui urmărită, ca forma să nu se „întindă” (ca tracker-ul de persoane al radarelor TI).
- **Decizia:** imediat după recunoaștere, apoi continuu în apropiere; înainte de girofar drona mai „ascultă” 2 s. Dacă manechinul se mută în timp ce drona se poziționează, drona se reapropie.

| Misiune | Mișcarea manechinului |
|---|---|
| Parcare subterană | flutură brațul ridicat (înainte-înapoi ±6 cm, sus-jos ±3 cm, 0,8 Hz) și respiră 18/min |
| Stație de metrou | merge încolo și încoace pe peron, 2,4 m, 0,25 m/s, cu pauze de 1,5 s (respiră 16/min, nemăsurabil în mers) |
| Hală logistică | **nemișcat, dar respiră** 14/min (victimă inconștientă) |
| Birouri, intersecție | manechin nemișcat, fără respirație |

## Detecția respirației (semne vitale)

Pieptul se mișcă doar ~5 mm la 0,2–0,3 Hz (~0,8 cm/s) – sub pragul Doppler și în zgomotul lui. Radarele de 60 GHz măsoară respirația altfel: urmăresc **faza ecoului** din „bin-ul” de distanță al pieptului, care dă deplasarea cu precizie sub-milimetrică.

- **Model:** deplasarea pieptului ±5 mm, 12–18 respirații/min, ușor neregulată (frecvența ±8 %, amplitudinea ±15 %). Radarul vede toată mișcarea din față și ~25 % din lateral. Zgomot de fază ≈ 1 mm rms + derivă lentă.
- **Măsurare:** după ce a recunoscut omul și nu se deplasează, drona se așază **în fața sau în spatele pieptului** (axa umerilor e cunoscută din clasificare), stă pe loc și ascultă 8–15 s, la 20 eșantioane/s.
- **Analiză:** eliminarea tendinței, fereastră Hann, spectru 0,1–3 Hz; respirație = vârf în banda 0,1–0,7 Hz de ≥ 15× nivelul median al zgomotului și amplitudine ≥ 0,8 mm. Frecvența vârfului = ritmul respirator.
- **Om care merge:** respirația e „nemăsurabilă” (mersul acoperă semnalul), dar mișcarea e deja semn de viață.

### Laboratorul detectorului de respirație (măsurări sintetice, același model)

| Caz | Detectat | Eroare ritm |
|---|---|---|
| fără respirație, 8 s | 0 / 1000 | – |
| fără respirație, 15 s | 0 / 1000 | – |
| respiră 5 mm, din față, 8 s | 300 / 300 | ~1,0 /min |
| respiră 5 mm, diagonal, 8 s | 300 / 300 | ~1,0 /min |
| respiră 5 mm, din lateral, 8 s | 299 / 300 | ~1,1 /min |
| respirație slabă 2 mm, din față, 15 s | 300 / 300 | ~0,5 /min |
| respirație slabă 2 mm, din lateral, 15 s | 8 / 300 | – |
| rapidă 30/min, 3 mm, din față, 8 s | 300 / 300 | ~1,5 /min |

**0 alarme false în 2000 de măsurări.** Respirația slabă văzută din lateral e aproape nedetectabilă – de aceea drona se poziționează în fața pieptului.

## Laboratorul clasificatorului

Fiecare obiect, singur, privit de radar de la 1,3 / 1,6 / 2,0 m din 12 direcții (36 de poziții), 4 s pe privire; a doua privire la 1,6 m, la 45° de prima (`DRONA._lab`).

| Obiect | 2 priviri: om | nu | nesigur |
|---|---|---|---|
| manechin, brațe coborâte (umeri pe x) | 35 | 0 | 1 |
| manechin, rotit 90° | 34 | 0 | 2 |
| manechin cu brațul ridicat | 25 | 2 | 9 |
| siluetă de carton (plată) | 0 | 28 | 8 |
| cuier | 0 | 1 | 35 |
| stâlp 0,25 m | 0 | 0 | 36 |
| dulap 0,6 × 0,45 × 1,9 m | 0 | 29 | 7 |
| dulap de incendiu 0,3 × 0,6 × 1,8 m | 0 | 33 | 3 |
| automat de bilete 0,8 × 0,5 × 1,7 m | 0 | 35 | 1 |
| tablou electric 0,4 × 0,8 × 1,9 m | 0 | 28 | 8 |
| stâlp informativ 0,35 × 1,95 m | 0 | 20 | 16 |

**0 momeli acceptate ca om.** Dintr-o singură privire clasificatorul nu decide niciodată „om” (evită confuziile cu dulapuri văzute în diagonală). Manechinul e recunoscut în 34–35 din 36 de poziții, cel cu brațul ridicat în 25; restul rămân „nesigur” și drona privește din nou.

## Scenarii

| # | Misiune | Manechin | Momeli de formă | Obstacole |
|---|---|---|---|---|
| 1 | Verificare clădire – birouri | în picioare, într-o încăpere (uneori cu brațul ridicat) | cuier, stâlp, 2 dulapuri înalte | uși blocate de mobilier răsturnat, moloz |
| 2 | Hală logistică | **nemișcat, respiră**, pe culoarul închis la ambele capete | dulap de scule, cuier, motostivuitor | paleți răsturnați, raft prăbușit, moloz |
| 3 | Parcare subterană | **flutură brațul ridicat**, în nișa dintre mașini | dulap de incendiu, tablou electric | grindă de beton căzută, moloz |
| 4 | Intersecție urbană | ascuns după dubă | siluetă de carton, stâlpi, copaci | stâlp căzut, schelă prăbușită, moloz |
| 5 | Stație de metrou | **merge pe peron**, la capătul blocat | siluetă publicitară de carton, cuier, automate, stâlp informativ | panouri căzute, moloz |

## Rezultate – rulare de referință (zgomot radar 12345)

| Misiune | Rezultat | Semne de viață detectate | Girofar | Distanță finală | Salturi | Traseu | Energie |
|---|---|---|---|---|---|---|---|
| Verificare clădire – birouri | ✅ REUȘIT | niciunul → 1.0 m | 65.3 s | 1.10 m | 3 | 16 m | 2.01 Wh |
| Hală logistică | ✅ REUȘIT | respiră 13/min → 0.5 m | 224.5 s | 0.61 m | 5 | 224 m | 7.85 Wh |
| Parcare subterană | ✅ REUȘIT | mișcare + respiră 17/min → 0.5 m | 206.9 s | 0.57 m | 3 | 178 m | 6.97 Wh |
| Intersecție urbană | ✅ REUȘIT | niciunul → 1.0 m | 153.5 s | 1.06 m | 4 | 124 m | 4.85 Wh |
| Stație de metrou | ✅ REUȘIT | mișcare → 0.5 m | 167.4 s | 0.52 m | 6 | 101 m | 5.80 Wh |

## Robustețe – 6 semințe de zgomot radar × 5 scenarii

**30/30 teste reușite** (manechinul corect, semnele de viață corecte, distanța corectă), **0 ținte greșite**.

| Misiune | Reușite | Distanța cerută | Distanță finală | Ritm respirator măsurat | Timp până la girofar (min / mediu / max) |
|---|---|---|---|---|---|
| Verificare clădire – birouri | 6/6 | 1.0 m | 0.96 – 1.10 m | – | 49 / 54 / 65 s |
| Hală logistică | 6/6 | 0.5 m | 0.60 – 0.61 m | 12–13 /min | 189 / 212 / 251 s |
| Parcare subterană | 6/6 | 0.5 m | 0.53 – 0.57 m | 16–19 /min | 195 / 214 / 273 s |
| Intersecție urbană | 6/6 | 1.0 m | 0.99 – 1.11 m | – | 118 / 147 / 164 s |
| Stație de metrou | 6/6 | 0.5 m | 0.45 – 0.56 m | – | 112 / 130 / 167 s |

Ritmul real: hala ~14/min, parcarea ~18/min (cu variația modelată de ±8 %).

**Clădiri de birouri generate aleator** (manechin fără respirație, uși blocate, moloz): 18/20 reușite, 0 ținte greșite, **0 respirații detectate fals**; cele 2 eșecuri sunt depășiri ale limitei de 300 s.

Măsurarea respirației adaugă 8–15 s la fiecare misiune (drona trebuie să stea pe loc).

## Cum se rulează testele

**În browser:** deschide simulatorul, introdu parola, apasă **T** sau *Rulează toate testele*.

**Din consola browserului:**
```js
DRONA.runAll()                          // toate cele 5 scenarii
DRONA.runScenario('parcare')            // un scenariu: cladire, depozit, parcare, strada, metrou
DRONA.runTest(123456)                   // o clădire aleatoare
DRONA._lab('dulap', [[1.6, 0], [1.6, 45]])  // laboratorul clasificatorului
```

**Din linia de comandă (Node 20):** `npm install && npx playwright install chromium && npm test` (opțional `NOISE=1,2,3 npm test`). La fiecare push, GitHub Actions rulează testele (`.github/workflows/test.yml`).

## Limitări

- Radarul e simulat prin trasare de raze cu zgomot; un IWR6843 real are rezoluție unghiulară mult mai slabă (zeci de grade), deci forma se obține doar acumulând puncte din mai multe poziții – exact ce face drona, dar cu mai mult zgomot.
- Respirația e modelată ca mișcare pură a pieptului; în realitate faza ecoului e afectată și de alte obiecte din același bin de distanță, de vibrațiile dronei și de îmbrăcăminte groasă.
- Bătăile inimii (0,1–0,5 mm, ~1–1,5 Hz) nu sunt modelate – sunt mult mai greu de măsurat de pe o dronă.
- Un obiect cu mișcare periodică lentă (ventilator oscilant, perdea în curent) ar putea imita respirația – nu e inclus ca momeală.
- Urmărirea manechinului care merge e ideală în simulator (poziția urmărită e exactă); un tracker real are erori de câțiva centimetri.
- Doar poziția în picioare. Un manechin culcat sau așezat ar cere o scanare de sus (decolare și privire în jos).
- Verificarea „e ceva sub punctul de aterizare?” presupune un senzor orientat în jos (ex. ToF).
