# TESTARE – misiunea „găsește obiectul portocaliu > 1,6 m”

Rezultatele testelor automate ale simulatorului DRONA pe cele 5 misiuni predefinite. Toate scenariile folosesc **același stimul și aceeași regulă de reacție**:

1. drona explorează locația autonom, doar cu radarul (hartă de ocupare 0,15 m) și camera de culoare;
2. un obiect portocaliu este acceptat numai dacă radarul măsoară o dimensiune **> 1,6 m** (verificare din două părți dacă e nevoie);
3. drona se apropie și se oprește la **~1 m** de obiect, cu fața spre el;
4. aprinde **girofarul**.

În fiecare scenariu există și **momeli**: obiecte portocalii mici (conuri, lăzi, coșuri) și obiecte înalte de altă culoare (dulapuri, stâlpi, motostivuitor, autobuz). Un test e reușit doar dacă drona ajunge la ținta corectă, fără să aprindă girofarul la o momeală, și se oprește la 0,7–1,3 m.

## Scenarii

| # | Misiune | Locație | Suprafață | Țintă (stimul) | Momeli |
|---|---|---|---|---|---|
| 1 | Verificare clădire – birouri | Clădire de birouri, 6 încăperi cu uși | 24 × 16 m | stâlp portocaliu 0,25 × 0,25 × 1,75 m | 2 obiecte portocalii mici, 2 dulapuri înalte albastru/gri |
| 2 | Hală logistică | Hală logistică cu 8 rafturi de 2,4 m | 26 × 18 m | stivă de cutii 0,9 × 0,9 × 1,8 m | 2 lăzi portocalii, motostivuitor galben 2,1 m, stâlp de hală |
| 3 | Parcare subterană | Parcare subterană, stâlpi și 16 mașini | 28 × 18 m | dulap de incendiu 0,8 × 0,35 × 1,8 m | 3 conuri, cutie de nisip portocalie, tablou electric gri 1,9 m |
| 4 | Intersecție urbană | Intersecție cu 4 blocuri, mașini, autobuz, dubă | 32 × 24 m | gard de șantier 2,0 m lungime, 1,0 m înălțime, ascuns după dubă | 3 conuri, container portocaliu 1,1 m, stâlpi de iluminat, copaci, autobuz |
| 5 | Stație de metrou | Peron cu coloane, bănci, automate, chioșc | 34 × 12 m | stâlp informativ 0,35 × 0,35 × 2,0 m | 2 coșuri portocalii, stâlp informativ gri 2,2 m, automate de bilete |

La scenariul 4 ținta are înălțimea de doar 1,0 m: criteriul „o dimensiune > 1,6 m” e îndeplinit de lungimea de 2,0 m.

## Rezultate – rulare de referință (zgomot radar 12345)

| Misiune | Rezultat | Detecție | Confirmare dimensiune | Poziționat | Distanță finală | Traseu | Energie | Zonă explorată |
|---|---|---|---|---|---|---|---|---|
| Verificare clădire – birouri | ✅ REUȘIT | 16.0 s | 20.8 s | 22.3 s | 1.09 m | 27 m | 0.70 Wh | 38 % |
| Hală logistică | ✅ REUȘIT | 49.0 s | 50.3 s | 52.6 s | 1.05 m | 50 m | 1.57 Wh | 66 % |
| Parcare subterană | ✅ REUȘIT | 98.6 s | 100.5 s | 101.9 s | 1.04 m | 116 m | 2.66 Wh | 76 % |
| Intersecție urbană | ✅ REUȘIT | 102.0 s | 102.0 s | 104.1 s | 0.94 m | 113 m | 2.74 Wh | 46 % |
| Stație de metrou | ✅ REUȘIT | 37.7 s | 39.6 s | 41.6 s | 1.05 m | 36 m | 1.13 Wh | 67 % |

Timpii sunt în secunde de simulare, de la pornirea misiunii.

## Robustețe – 10 semințe de zgomot radar × 5 scenarii

**50/50 teste reușite, 0 ținte greșite.**

| Misiune | Reușite | Timp poziționare (min / mediu / max) | Distanță finală (min – max) |
|---|---|---|---|
| Verificare clădire – birouri | 10/10 | 21.6 / 22.6 / 23.7 s | 1.08 – 1.09 m |
| Hală logistică | 10/10 | 52.6 / 62.8 / 72.6 s | 0.93 – 1.06 m |
| Parcare subterană | 10/10 | 80.4 / 92.4 / 106.2 s | 0.95 – 1.05 m |
| Intersecție urbană | 10/10 | 59.2 / 99.7 / 110.3 s | 0.94 – 1.07 m |
| Stație de metrou | 10/10 | 41.0 / 43.0 / 46.9 s | 1.05 – 1.07 m |

Pe 50 de clădiri de birouri generate aleator (testare anterioară): 49/50 reușite, 0 ținte greșite. Singurul eșec a fost un panou portocaliu foarte subțire (0,12 m) pe care radarul nu l-a putut măsura suficient.

## Cum se rulează testele

**În browser:** deschide simulatorul, introdu parola, apasă **T** sau butonul *Rulează toate testele*. Apare tabelul cu rezultatele celor 5 scenarii.

**Din consola browserului:**
```js
DRONA.runAll()               // toate cele 5 scenarii
DRONA.runScenario('strada')   // un singur scenariu: cladire, depozit, parcare, strada, metrou
DRONA.runTest(123456)         // o clădire de birouri aleatoare (sămânță)
```

**Din linia de comandă (Node 20):**
```bash
npm install
npx playwright install chromium
npm test                    # rularea de referință
NOISE=1,2,3,4,5 npm test    # mai multe semințe de zgomot radar
```
Rezultatele se scriu în `tests/rezultate.json`. La fiecare push, GitHub Actions rulează testele automat (`.github/workflows/test.yml`).

## Limitări

- Simularea fizică și senzorii sunt modele simplificate; parametrii dronei sunt estimări din proiect, nu măsurători.
- Camera „AI” e modelată ca detecție ideală de culoare în câmpul vizual (±50°, 9 m, cu linie de vedere). O cameră reală va avea erori de culoare și iluminare.
- Obiectele foarte subțiri (< 0,15 m) sunt greu de măsurat cu radarul la rezoluția hărții.
