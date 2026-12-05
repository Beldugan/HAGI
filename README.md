# DRONA – simulator sferă hibridă sol–aer

Simulator 3D interactiv (Three.js) al dronei sferice DRONA: o sferă de Ø210 mm care se rostogolește pe sol și zboară, propulsată cu jeturi de aer (EDF), cu navigație radar.

**Acces:** pagina e protejată cu parolă (ecran de intrare).

## Comenzi

| Tastă | Acțiune |
|---|---|
| W / S | înainte / înapoi |
| A / D | virare (pe sol: tracțiune diferențială a celor 2 EDF de 30 mm) |
| Spațiu / Shift | urcare (decolare) / coborâre |
| Q / E | deplasare laterală în zbor |
| J | salt peste obstacol |
| M | mod autonom pe sol (ocolire obstacole pe baza radarului) |
| R | radar pornit / oprit (nor de puncte + hartă 12 m) |
| C | cameră: urmărire / FPV / de sus / plan |
| B | teren deschis ↔ misiune |
| N | clădire de birouri aleatoare |
| G | pornește / oprește misiunea autonomă |
| T | rulează testele celor 5 misiuni predefinite |
| X | reset |
| Rotiță mouse | apropiere / depărtare (în FPV: zoom optic) |
| Tragere cu mouse-ul | rotire perspectivă în jurul dronei |
| V / dublu-clic | revenire la perspectiva implicită |

Pe telefon și tabletă apar butoane pe ecran; perspectiva se rotește trăgând cu un deget și se apropie/depărtează cu două degete (pinch).

## Misiuni predefinite – „găsește manechinul uman” (doar radar)

Drona caută **un manechin uman** într-o locație urbană, **fără cameră**: îl recunoaște numai după forma din norul de puncte radar (cap îngust, umeri lați, volum), ignoră momelile cu formă asemănătoare (siluetă de carton, cuier, stâlpi, dulapuri) și aprinde girofarul: **la ~0,5 m dacă are semne de viață** – mișcare (efect Doppler) sau **respirație** (faza ecoului de la piept, măsurată 8–15 s) – **altfel la ~1 m**.

În toate scenariile sunt **obiecte răsturnate care blochează intrări** și **moloz pe jos**; drona rulează cât se poate și **zboară peste obstacolele scunde** doar când drumul pe sol e blocat sau mult mai lung.

| # | Misiune | Manechin |
|---|---|---|
| 1 | **Verificare clădire** – birouri, 6 încăperi | în picioare, într-o încăpere |
| 2 | Hală logistică cu rafturi | **nemișcat, dar respiră**, pe culoarul blocat → 0,5 m |
| 3 | Parcare subterană | **flutură brațul**, în nișa dintre mașini → 0,5 m |
| 4 | Intersecție urbană | ascuns după dubă (alături: o siluetă de carton) |
| 5 | Stație de metrou | **merge pe peron**, la capătul blocat → 0,5 m |

Alegi misiunea din panoul din dreapta și apeși **G**. **T** rulează toate testele.

**Rezultat: 30/30 teste reușite** pe cele 5 misiuni (6 semințe de zgomot radar), cu semnele de viață și distanța corecte, **0 ținte greșite**; 18/20 pe clădiri aleatoare, 0 respirații detectate fals. Detalii în [TESTARE.md](TESTARE.md).

![Testare automată](media/scenariu-all.png)

| | |
|---|---|
| ![Birouri](media/scenariu-cladire.png) | ![Hală](media/scenariu-depozit.png) |
| ![Parcare](media/scenariu-parcare.png) | ![Intersecție](media/scenariu-strada.png) |
| ![Metrou](media/scenariu-metrou.png) | |

## Ce modelează

- **Cușca** se rotește în jurul axului la rostogolire. **Nucleul** e un pendul care rămâne vertical și se balansează la accelerare.
- **Pe sol:** rezistență la rulare, pante, coliziuni, girație prin tracțiune diferențială.
- **În aer:** mod asistat: comenzile dau înclinarea, iar Spațiu/Shift viteza verticală. Paletele de sub EDF se mișcă după comenzi.
- **Radar:** 2 senzori la ±45°, câmp vizual de 130°, rază de 12 m, 10 cadre/s. Norul de puncte e rar și zgomotos, iar ecourile solului sunt filtrate.
- **Misiune autonomă:** hartă de ocupare din radar, explorare de frontiere, salturi peste obstacole scunde (cost rulare 1 / zbor 5), zboruri scurte de observare (1,5 m, rotire 360°), clasificarea formei din norul de puncte radar (din cel puțin două direcții), apropiere la 1 m.
- **Energie:** 2× LiPo 4S 750 mAh (17,8 Wh utilizabili). Puterea consumată și autonomia sunt calculate în timp real.

Parametrii (masă ~0,9 kg, tracțiune, putere) sunt **estimări** din proiectul de proiectare, nu măsurători.

## Rulare locală

Deschide `index.html` într-un browser modern. Three.js se încarcă de pe jsDelivr.

Testele automate: `npm install && npx playwright install chromium && npm test` (vezi [TESTARE.md](TESTARE.md)).

---
Proiect DRONA · A.M. Beldugan · 2026
