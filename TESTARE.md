# TESTARE – misiunea „găsește manechinul uman” (doar radar, cu detecția mișcării)

Drona caută **un manechin uman** în 5 locații urbane, **fără cameră**: îl recunoaște numai după forma din norul de puncte al radarului și aprinde **girofarul**:

- **manechin nemișcat → oprire la ~1,0 m**;
- **manechin care se mișcă → oprire la ~0,5 m** (mișcarea e detectată prin efect Doppler).

În fiecare locație există **momeli cu formă asemănătoare** (siluetă de carton, cuier, stâlpi, dulapuri înalte, automate, tablouri electrice), **obiecte răsturnate care blochează intrări** și **moloz pe jos**. Un test e reușit doar dacă drona ajunge la manechin, fără să aprindă girofarul la o momeală, aplică regula corectă (0,5 m / 1,0 m) și se oprește în toleranță (±0,25 m / ±0,3 m).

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
| Parcare subterană | flutură brațul ridicat (înainte-înapoi ±6 cm, sus-jos ±3 cm, 0,8 Hz) |
| Stație de metrou | merge încolo și încoace pe peron, 2,4 m, 0,25 m/s, cu pauze de 1,5 s |
| celelalte 3 | stă nemișcat |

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
| 2 | Hală logistică | pe culoarul închis la ambele capete | dulap de scule, cuier, motostivuitor | paleți răsturnați, raft prăbușit, moloz |
| 3 | Parcare subterană | **flutură brațul ridicat**, în nișa dintre mașini | dulap de incendiu, tablou electric | grindă de beton căzută, moloz |
| 4 | Intersecție urbană | ascuns după dubă | siluetă de carton, stâlpi, copaci | stâlp căzut, schelă prăbușită, moloz |
| 5 | Stație de metrou | **merge pe peron**, la capătul blocat | siluetă publicitară de carton, cuier, automate, stâlp informativ | panouri căzute, moloz |

## Rezultate – rulare de referință (zgomot radar 12345)

| Misiune | Rezultat | Manechin | Recunoscut ca om | Girofar | Distanță finală | Salturi | Traseu | Energie |
|---|---|---|---|---|---|---|---|---|
| Verificare clădire – birouri | ✅ REUȘIT | nemișcat → 1,0 m | 46.9 s | 50.3 s | 1.10 m | 3 | 16 m | 1.95 Wh |
| Hală logistică | ✅ REUȘIT | nemișcat → 1,0 m | 208.9 s | 211.3 s | 1.09 m | 5 | 224 m | 7.73 Wh |
| Parcare subterană | ✅ REUȘIT | în mișcare → 0,5 m | 197.2 s | 198.9 s | 0.57 m | 3 | 178 m | 6.94 Wh |
| Intersecție urbană | ✅ REUȘIT | nemișcat → 1,0 m | 135.2 s | 138.5 s | 1.06 m | 4 | 124 m | 4.79 Wh |
| Stație de metrou | ✅ REUȘIT | în mișcare → 0,5 m | 158.6 s | 166.0 s | 0.61 m | 6 | 100 m | 5.78 Wh |

## Robustețe – 6 semințe de zgomot radar × 5 scenarii

**30/30 teste reușite** (manechinul corect, regula corectă 0,5 / 1,0 m), **0 ținte greșite**.

| Misiune | Reușite | Distanța cerută | Distanță finală (min – max) | Timp până la girofar (min / mediu / max) |
|---|---|---|---|---|
| Verificare clădire – birouri | 6/6 | 1.0 m | 1.01 – 1.10 m | 34 / 38 / 50 s |
| Hală logistică | 6/6 | 1.0 m | 1.04 – 1.09 m | 175 / 199 / 238 s |
| Parcare subterană | 6/6 | 0.5 m | 0.53 – 0.57 m | 187 / 206 / 265 s |
| Intersecție urbană | 6/6 | 1.0 m | 0.93 – 1.11 m | 102 / 132 / 149 s |
| Stație de metrou | 6/6 | 0.5 m | 0.43 – 0.63 m | 111 / 129 / 166 s |

**Clădiri de birouri generate aleator** (manechin nemișcat, uși blocate, moloz): 18/20 reușite, 0 ținte greșite; cele 2 eșecuri sunt depășiri ale limitei de 300 s.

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
- Doppler-ul detectează doar mișcarea vizibilă (mers, brațe). La oameni reali, radarul de 60 GHz poate sesiza și respirația / bătăile inimii (micro-Doppler) – nemodelat aici.
- Urmărirea manechinului care merge e ideală în simulator (poziția urmărită e exactă); un tracker real are erori de câțiva centimetri.
- Doar poziția în picioare. Un manechin culcat sau așezat ar cere o scanare de sus (decolare și privire în jos).
- Verificarea „e ceva sub punctul de aterizare?” presupune un senzor orientat în jos (ex. ToF).
