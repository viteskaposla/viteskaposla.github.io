# Cjenik

Stranica: `preview/cjenik.html`.

Jedna HTML stranica prikazuje:

- **Važeći cjenik** — naziv CSV datoteke, zatim “- Usluge”.
- **Arhiva zadnjih 30 dana** — datum zamjene u obliku DD.MM.GGGG,
  zatim poveznice na CSV datoteke zamijenjene tog dana.

Oba su odjeljka stalno vidljiva. Nema kartica, tablica cijena ni PDF gumba.

## Početni predložak

Dok stvarni cjenici nisu uneseni, nazivi datoteka i datum `xx.xx.2027`
služe kao vidljiv, nepovezan predložak. Ne predstavljaju objavljene cijene
ni stvarnu povijest promjena.

Predložak naziva:

```text
MBO_ZA_SVA_PRODAJNA_MJESTA_USLUGE_BROJPOHRANE_GGGGMMDD_SSMM.csv
```

Zamijenite oznake stvarnim MBO-om, brojem pohrane te datumom i vremenom.
Datoteku izvezite u UTF-8 kodiranju s točka-zarezom kao razdjelnikom.

## Unos cjenika

Stvarne CSV datoteke spremite u mapu `preview/cjenici/`.
U bloku `<script id="cjenik-data" type="application/json">`
dodajte verzije ovakvog oblika:

```json
{
  "currentFiles": { "csv": null },
  "versions": [
    {
      "id": "v1",
      "validFrom": "2027-01-01T00:00:00+01:00",
      "files": {
        "csv": "cjenici/MBO_ZA_SVA_PRODAJNA_MJESTA_USLUGE_BROJPOHRANE_GGGGMMDD_SSMM.csv"
      }
    }
  ]
}
```

Primjer prikazuje strukturu; prije objave unesite stvarni datum i naziv
postojeće datoteke. Brojčane cijene ne unose se u HTML — sadržane su u CSV-u.

Najnovija verzija čiji je početak primjene nastupio prikazuje se kao važeća.
Datum početka sljedeće verzije označava zamjenu prethodne. Arhivski cjenik
ostaje ponuđen 30 dana (720 sati) nakon zamjene; zatim automatski nestaje
s popisa. Zapis i izvorna datoteka ne brišu se.

Pri svakoj izmjeni dodajte novu verziju s jedinstvenim ID-em i početkom
primjene. Sačuvajte stare zapise i datoteke pod njihovim izvornim nazivima.
Datumi se prikazuju za Europe/Zagreb. U `validFrom` navedite vremensku zonu
(+01:00 zimi, +02:00 ljeti).

Ako koristite stalnu aktualnu URL adresu, postavite `currentFiles.csv`
na njezinu lokalnu putanju i ažurirajte tu datoteku istodobno s verzijom.
U prikazu i dalje stoji naziv iz `files.csv` aktualne verzije.
Početak primjene i arhivski prozor provjeravaju se pri otvaranju, povratku
na stranicu i svake minute, prema vremenu uređaja posjetitelja.

Stranica ne izrađuje CSV datoteke. Ne učitava vanjske fontove ili biblioteke
i ne koristi kolačiće ni pohranu u pregledniku. Oznaka `noindex, nofollow`
ostaje uključena dok je stranica u razvojnoj verziji.
