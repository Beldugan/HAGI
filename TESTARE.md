# TESTARE – misiunea „găsește obiectul portocaliu > 1,6 m”

Rezultatele testelor automate ale simulatorului DRONA pe cele 5 misiuni predefinite. Toate scenariile folosesc **același stimul și aceeași regulă de reacție**:

1. drona explorează locația autonom, cu radarul (hartă de ocupare 0,15 m) și camera de culoare;
2. un obiect portocaliu este acceptat numai dacă radarul măsoară o dimensiune **> 1,6 m** (verificare din două părți dacă e nevoie);
3. drona se apropie și se oprește la **~1 m** de obiect, cu fața spre el;
4. aprinde **girofarul**.

În fiecare scenariu există **momeli** (obiecte portocalii mici și obiecte înalte de altă culoare), **obiecte răsturnate care blochează intrări** și **moloz pe jos**. Un test e reușit doar dacă drona ajunge la ținta corectă, fără să aprindă girofarul la o momeală, și se oprește la 0,7–1,3 m.

## Obstacole răsturnate și moloz

| Misiune | Intrări blocate | Moloz |
|---|---|---|
| Verificare clădire | dulap / bibliotecă / birou răsturnat în fața a 2 uși (una a încăperii-țintă) | ~22 bucăți + grămezi la uși |
| Hală logistică | culoarul țintei închis la ambele capete: paleți răsturnați și raft prăbușit | ~22 bucăți + grămezi |
| Parcare subterană | grindă de beton căzută peste accesul la nișa țintei; barieră și tablă căzute | ~26 bucăți + grămadă |
| Intersecție urbană | stâlp de iluminat căzut și schelă prăbușită închid zona cu ținta; copac căzut | ~28 bucăți + grămadă |
| Stație de metrou | capătul de vest al peronului închis de panouri publicitare căzute; bancă răsturnată | ~24 bucăți + grămadă |

Molozul are două tipuri: bucăți de 6–16 cm (obstacole: drona urcă rostogolindu-se doar trepte de 2 cm) și fragmente plate sub 2 cm (doar vizuale, se pot traversa).

## Cum decide drona: rulare sau zbor

- **Percepție:** pe lângă radarul orizontal, un evantai înclinat 5° în jos detectează molozul. Pentru fiecare celulă a hărții, radarul reține cea mai joasă înălțime la care o rază a trecut liber peste ea și cel mai înalt ecou primit de acolo. O celulă e **obstacol scund** (se poate sări) doar dacă ambele valori sunt sub 0,9 m.
- **Planificare cu cost:** rulare = 1 / celulă, zbor peste obstacol scund = 5 / celulă (≈ raportul de energie aer/sol). Zborul se alege doar dacă rularea e imposibilă sau de peste 2 ori mai lungă.
- **Saltul (HOP):** decolare la înălțimea obstacolului + 0,3 m, zbor cu radarul frontal pe direcția de deplasare (dacă vede ceva înalt urcă; peste 1,5 m renunță și marchează obstacolul ca înalt), coborâre cu corecție de poziție. Dacă sub punctul de aterizare e un obstacol, mută punctul spre direcția de mers.
- **Explorare peste obstacole:** dacă pe sol nu mai e nimic de explorat, drona zboară peste un obstacol scund spre zona necunoscută din spatele lui (ex. o ușă blocată).
- **Siguranță:** dacă ajunge pe un obstacol sau rămâne blocată între obstacole, face o coborâre / un mic salt de eliberare.

## Scenarii

| # | Misiune | Locație | Suprafață | Țintă (stimul) | Momeli |
|---|---|---|---|---|---|
| 1 | Verificare clădire – birouri | Clădire de birouri, 6 încăperi cu uși | 24 × 16 m | stâlp portocaliu 0,25 × 0,25 × 1,75 m | 2 obiecte portocalii mici, 2 dulapuri înalte |
| 2 | Hală logistică | Hală logistică cu 8 rafturi de 2,4 m | 26 × 18 m | stivă de cutii 0,9 × 0,9 × 1,8 m | 2 lăzi portocalii, motostivuitor galben 2,1 m, stâlp de hală |
| 3 | Parcare subterană | Parcare subterană, stâlpi și 16 mașini | 28 × 18 m | dulap de incendiu 0,8 × 0,35 × 1,8 m | 3 conuri, cutie de nisip portocalie, tablou electric gri 1,9 m |
| 4 | Intersecție urbană | Intersecție cu 4 blocuri, mașini, autobuz, dubă | 32 × 24 m | gard de șantier 2,0 m lungime, 1,0 m înălțime | 3 conuri, container portocaliu 1,1 m, stâlpi, copaci, autobuz |
| 5 | Stație de metrou | Peron cu coloane, bănci, automate, chioșc | 34 × 12 m | stâlp informativ 0,35 × 0,35 × 2,0 m | 2 coșuri portocalii, stâlp informativ gri 2,2 m, automate de bilete |

## Rezultate – rulare de referință (zgomot radar 12345)

| Misiune | Rezultat | Detecție | Confirmare dimensiune | Poziționat | Distanță finală | Salturi | Traseu | Energie |
|---|---|---|---|---|---|---|---|---|
| Verificare clădire – birouri | ✅ REUȘIT | 16.3 s | 21.5 s | 22.8 s | 1.09 m | 0 | 27 m | 0.74 Wh |
| Hală logistică | ✅ REUȘIT | 66.1 s | 93.6 s | 97.0 s | 1.11 m | 3 | 75 m | 4.06 Wh |
| Parcare subterană | ✅ REUȘIT | 183.1 s | 205.2 s | 211.5 s | 1.05 m | 3 | 200 m | 8.04 Wh |
| Intersecție urbană | ✅ REUȘIT | 104.6 s | 107.7 s | 113.3 s | 1.06 m | 1 | 119 m | 3.75 Wh |
| Stație de metrou | ✅ REUȘIT | 33.6 s | 42.5 s | 46.5 s | 1.09 m | 1 | 32 m | 1.66 Wh |

Timpii sunt în secunde de simulare, de la pornirea misiunii. Energia e din bateria de 17,8 Wh.

## Robustețe – 8 semințe de zgomot radar × 5 scenarii

**40/40 teste reușite, 0 ținte greșite.**

| Misiune | Reușite | Timp poziționare (min / mediu / max) | Salturi (min–max) | Distanță finală |
|---|---|---|---|---|
| Verificare clădire – birouri | 8/8 | 18 / 22 / 27 s | 0–0 | 1.08 – 1.10 m |
| Hală logistică | 8/8 | 94 / 137 / 189 s | 1–3 | 0.97 – 1.11 m |
| Parcare subterană | 8/8 | 169 / 186 / 212 s | 1–3 | 1.00 – 1.09 m |
| Intersecție urbană | 8/8 | 77 / 118 / 137 s | 1–2 | 0.96 – 1.08 m |
| Stație de metrou | 8/8 | 45 / 46 / 47 s | 1–1 | 1.07 – 1.09 m |

**Clădiri de birouri generate aleator** (cu uși blocate și moloz): 18/20 reușite, 0 ținte greșite. Cele 2 eșecuri au fost depășiri ale limitei de 300 s în clădiri unde camera-țintă era accesibilă doar prin zbor. Înainte de obstacole, rata era 49/50.

Obstacolele lungesc misiunile: în hală, parcare și intersecție poziționarea durează acum 1,5–3,5 minute (față de ~1 minut fără obstacole), din cauza explorării suplimentare și a salturilor.

## Cum se rulează testele

**În browser:** deschide simulatorul, introdu parola, apasă **T** sau butonul *Rulează toate testele*.

**Din consola browserului:**
```js
DRONA.runAll()               // toate cele 5 scenarii
DRONA.runScenario('strada')   // un scenariu: cladire, depozit, parcare, strada, metrou
DRONA.runTest(123456)         // o clădire de birouri aleatoare (sămânță)
```

**Din linia de comandă (Node 20):**
```bash
npm install
npx playwright install chromium
npm test                    # rularea de referință
NOISE=1,2,3,4,5 npm test    # mai multe semințe de zgomot radar
```
La fiecare push, GitHub Actions rulează testele automat (`.github/workflows/test.yml`).

## Limitări

- Simularea fizică și senzorii sunt modele simplificate; parametrii dronei sunt estimări din proiect, nu măsurători.
- Camera „AI” e modelată ca detecție ideală de culoare în câmpul vizual (±50°, 9 m, cu linie de vedere).
- Verificarea „e ceva sub punctul de aterizare?” presupune un senzor orientat în jos (ex. ToF), care nu e încă în lista de componente.
- Obiectele foarte subțiri (< 0,15 m) sunt greu de măsurat cu radarul la rezoluția hărții.
