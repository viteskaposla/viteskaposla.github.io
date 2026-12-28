# Cjenik

Stranica: `preview/cjenik.html`.

Samostalni HTML s prikazom važećeg cjenika i izborom arhivskih verzija.
Nema vanjskih fontova, biblioteka, kolačića ni pohrane u pregledniku.

## Prva objava

U elementu `<script id="cjenik-data" type="application/json">`
unesite stvarne podatke. Početno je popis verzija prazan jer još nisu
dostavljene konačne cijene ni povijesni cjenici.

Primjer strukture jedne verzije (zamijenite sve vrijednosti):

```json
{
  "currentFiles": {
    "pdf": "cjenici/aktualni.pdf",
    "csv": "cjenici/aktualni.csv"
  },
  "versions": [
    {
      "id": "v1",
      "label": "Cjenik usluga",
      "validFrom": "2027-01-01T00:00:00+01:00",
      "files": {
        "pdf": "cjenici/2027-01-01-v1.pdf",
        "csv": "cjenici/2027-01-01-v1.csv"
      },
      "items": [
        {
          "name": "NAZIV USLUGE, TRAJANJE I JEDINICA",
          "price": 123.45,
          "specialSale": false,
          "basePrice": 123.45
        }
      ],
      "note": "Napomene za ovu verziju cjenika."
    }
  ]
}
```

Iznosi u primjeru isključivo su ilustracija formata; nisu cijene usluga.
U JSON-u se za decimalni separator koristi točka, bez navodnika oko broja.
Na stranici se brojevi prikazuju prema hrvatskom formatu i s oznakom EUR.

- Datoteke spremite u mapu `preview/cjenici/`.
- Ne nudite format za koji nemate stvarnu datoteku: stavite `null`
  ili izostavite njegovo polje. Ako ne koristite stalne poveznice,
  `currentFiles` može ostati `{ "pdf": null, "csv": null }`.
- Ako se cijene nalaze samo u dokumentima, `items` može biti prazan.
- Ako prikazujete samo HTML tablicu, izostavite datoteke.
- Jedinicu, trajanje i opseg unesite u naziv usluge.
- Napomenu o porezu, putnim troškovima i ostalim uvjetima unesite tek
  kada su potvrđeni za konkretnu verziju.
- `validFrom` sadrži datum, vrijeme i vremensku zonu. Za Zagreb koristite
  odgovarajući pomak, zimi +01:00, ljeti +02:00.
- Uklonite `noindex, nofollow` pri prelasku iz razvojne u javnu verziju.

## Promjena cijena i arhiva

1. Sačuvajte postojeće verzije u popisu i ne mijenjajte njihove datoteke.
2. Dodajte novu verziju s jedinstvenim ID-em i početkom primjene.
3. Njezine PDF/CSV datoteke spremite pod novim, trajnim nazivima.
4. Pri objavi ažurirajte i `aktualni.pdf` / `aktualni.csv`
   ako koristite te stalne poveznice.

Najnovija verzija čiji je početak primjene nastupio prikazuje se kao važeća.
Datum početka sljedeće verzije ujedno označava zamjenu prethodne.
Prethodni cjenik ostaje ponuđen u arhivi 30 dana (720 sati) nakon zamjene,
čak i ako je izvorno objavljen mnogo ranije. Nakon toga automatski nestaje
iz izbora; datoteka i zapis u repozitoriju ne brišu se.

Budući datumi ne postaju važeći unaprijed. Podaci u HTML izvoru su javni,
pa nemojte unositi povjerljive buduće cijene. Stalne aktualne datoteke
mijenjajte tek kada novi cjenik stupi na snagu.

Datumi se prikazuju u zoni Europe/Zagreb. Odabir ovisi o vremenu na uređaju
posjetitelja. Prozor arhive osvježava se pri otvaranju, povratku na stranicu
i svake minute dok je otvorena.

Izravne poveznice:
- `cjenik.html#vazeci` — važeći cjenik
- `cjenik.html#arhiva` — arhiva
- `cjenik.html#arhiva/v1` — određena arhivska verzija dok je u prozoru arhive

HTML stranica ne stvara PDF/CSV datoteke i ne provjerava automatski jesu li
postavljene datoteke sadržajno jednake tablici. Izvezite ih iz istog izvora.
