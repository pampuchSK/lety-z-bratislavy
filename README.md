# Lety z Bratislavy

Webová appka (PWA) s mapou priamych liniek Ryanair a Wizz Air z Bratislavy. Po kliknutí na destináciu ukáže, kam sa dá z jej letiska letieť ďalej s Ryanairom, Wizz Air, easyJetom a ďalšími nízkonákladovými dopravcami.

- Appka si raz za týždeň pri otvorení stiahne aktuálne linky z [airline-route-data](https://github.com/Jonty/airline-route-data). Dáta sú z flightsfrom.com a aktualizujú sa každý týždeň.
- Linky, ktoré pribudli za posledných 60 dní, majú značku NOVÉ.
- Funguje aj offline, lebo service worker a localStorage si uchovávajú posledné dáta.

## Inštalácia na iPad
Otvor adresu stránky v Safari, ťukni na Zdieľať a potom na „Pridať na plochu“.

Mapové podklady: Natural Earth / world-atlas. Knižnica: d3.js.

Verzia: 15
