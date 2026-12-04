# TESTARE – misiunea „găsește manechinul uman” (doar radar)

Drona caută **un manechin uman** în 5 locații urbane, **fără cameră**: îl recunoaște numai după forma din norul de puncte al radarului, se oprește la **~1 m** de el și aprinde **girofarul**.

În fiecare locație există **momeli cu formă asemănătoare** (siluetă de carton, cuier, stâlpi, dulapuri înalte, automate, tablouri electrice), **obiecte răsturnate care blochează intrări** și **moloz pe jos**. Un test e reușit doar dacă drona ajunge la manechin, fără să aprindă girofarul la o momeală, și se oprește la 0,7–1,3 m.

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
| 3 | Parcare subterană | cu brațul ridicat, în nișa dintre mașini | dulap de incendiu, tablou electric | grindă de beton căzută, moloz |
| 4 | Intersecție urbană | ascuns după dubă | siluetă de carton, stâlpi, copaci | stâlp căzut, schelă prăbușită, moloz |
| 5 | Stație de metrou | la capătul blocat al peronului | siluetă publicitară de carton, cuier, automate, stâlp informativ | panouri căzute, moloz |

## Rezultate – rulare de referință (zgomot radar 12345)

| Misiune | Rezultat | Primul ecou de siluetă | Recunoscut ca om | Poziționat | Distanță finală | Salturi | Traseu | Energie |
|---|---|---|---|---|---|---|---|---|
| Verificare clădire – birouri | ✅ REUȘIT | 21.9 s | 49.1 s | 50.4 s | 1.06 m | 3 | 18 m | 1.99 Wh |
| Hală logistică | ✅ REUȘIT | 227.1 s | 240.2 s | 241.5 s | 1.06 m | 7 | 277 m | 9.22 Wh |
| Parcare subterană | ✅ REUȘIT | 182.9 s | 206.0 s | 207.4 s | 1.07 m | 3 | 193 m | 7.23 Wh |
| Intersecție urbană | ✅ REUȘIT | 88.6 s | 102.8 s | 103.6 s | 1.14 m | 1 | 119 m | 3.30 Wh |
| Stație de metrou | ✅ REUȘIT | 58.3 s | 70.9 s | 71.9 s | 1.08 m | 1 | 47 m | 2.24 Wh |

## Robustețe – 6 semințe de zgomot radar × 5 scenarii

**30/30 teste reușite, 0 ținte greșite.**

| Misiune | Reușite | Timp poziționare (min / mediu / max) | Salturi |
|---|---|---|---|
| Verificare clădire – birouri | 6/6 | 30 / 38 / 50 s | 0–3 |
| Hală logistică | 6/6 | 186 / 208 / 241 s | 3–7 |
| Parcare subterană | 6/6 | 172 / 207 / 260 s | 3–9 |
| Intersecție urbană | 6/6 | 99 / 108 / 127 s | 1–3 |
| Stație de metrou | 6/6 | 72 / 106 / 151 s | 0–5 |

**Clădiri de birouri generate aleator** (manechin în picioare sau cu brațul ridicat, uși blocate, moloz): 18/20 reușite, 0 ținte greșite. Cele 2 eșecuri au fost depășiri ale limitei de 300 s.

Fără cameră, misiunile durează mai mult: fiecare obiect cu înălțime de om trebuie privit de aproape, de obicei din două direcții (~5–10 s pe obiect).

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
- Manechinele sunt statice: radarul nu poate folosi respirația sau bătăile inimii (micro-Doppler), cum ar putea la oameni reali.
- Doar poziția în picioare. Un manechin culcat sau așezat ar cere o scanare de sus (decolare și privire în jos).
- Verificarea „e ceva sub punctul de aterizare?” presupune un senzor orientat în jos (ex. ToF).
