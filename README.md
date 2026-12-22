# Crossroads Classic Tattooing

Voorstel voor een website, gemaakt door Samuel. Nog geen officiële site: bovenaan staat een demobalk en zoekmachines worden geweigerd (`noindex`).

**Probleem:** Een afspraak maken kan alleen door te bellen of langs te gaan. Een tatoeëerder die bezig is kan niet opnemen, en een vraag als 'wat kost een roos?' kan je niet beantwoorden zonder plaats en grootte.

**Oplossing:** De klant duidt de plaats aan op een lichaam, zet de grootte naast een bankkaart, kiest een stijl en voegt voorbeelden toe. De studio krijgt alles in één bericht en kan antwoorden tussen twee klanten door.

## Feiten en bronnen
| Feit | Bron |
|---|---|
| Adres Kortedagsteeg 2A, eerste verdieping, gsm +32 473 45 06 56 | Google Maps en Fresha |
| Ma tot vr 11:00 tot 19:00, za 11:00 tot 18:00, zo gesloten | Fresha, december 2026 |
| Japans, ook tebori, en Amerikaans traditioneel, staat open voor elke stijl | Eigen Facebookpagina |
| Witte muren vol flash in zwarte kaders, houten vloer, grote ramen | Foto van de studio op Google Maps |

## Nog na te vragen bij de zaak
- Het ondernemingsnummer en de rechtsvorm.
- Welke artiesten er werken, met foto's van hun werk.
- Eigen flash om in de kaders te hangen. De tekeningen in de demo zijn alleen voorbeelden.
- Vanaf welke leeftijd en met welk voorschot ze werken.
- Of aanvragen via WhatsApp mogen binnenkomen.
- Een betere foto van de studio, de huidige is klein.

## Hoe het werkt
Gewone HTML, CSS en JavaScript, geen bouwstap. Openen kan met `index.html`, online zetten kan met GitHub Pages (branch `main`, map `/`).

- `js/zaak.js`: gegevens van de zaak (openingsuren, telefoon). Hier pas je de uren aan.
- `js/site.js`: de functies van deze site. `js/basis.js`: menu, live openingsuren, berichtvenster. `js/laad.js`: laadscherm.
- `css/site.css`: de stijl van de zaak. `css/basis.css`: gedeelde bouwstenen.
- Testen op een ander moment: zet `?nu=5-10:30` achter het adres (0 is maandag, dan het uur).

Zodra de zaak akkoord is: demobalk weg, `noindex` weg, foto's van de zaak erin en de knoppen laten versturen in plaats van het voorbeeld tonen.
