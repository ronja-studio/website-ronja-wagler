/* =========================================================
   DEIN JOURNAL — alle Beiträge
   =========================================================

   Das hier ist die einzige Datei, die du anfassen musst,
   wenn du etwas posten willst.

   ---------------------------------------------------------
   SO POSTEST DU
   ---------------------------------------------------------

   1. Bild(er) in den Ordner  images/  legen
   2. Unten bei POSTS einen neuen Block GANZ OBEN einfügen
   3. Komma hinter dem Block nicht vergessen :)

   Ganz oben = neuester Beitrag. Die Reihenfolge in dieser
   Datei ist die Reihenfolge im Journal.

   ---------------------------------------------------------
   DREI ARTEN VON BEITRÄGEN — und du musst nichts auswählen
   ---------------------------------------------------------

   Du sagst nirgends "das ist ein Bild-Post". Die Website
   schaut einfach, was du ausgefüllt hast:

     nur  images    →  Bild-Beitrag
     nur  text      →  Text-Beitrag (bekommt einen blauen Rahmen)
     beides         →  Bild mit Text

   Alles ist optional ausser dem Datum. Ein Beitrag mit nur
   einem Satz ist genauso ein richtiger Beitrag wie einer mit
   fünf Bildern.

   ---------------------------------------------------------
   WAS DIE FELDER BEDEUTEN
   ---------------------------------------------------------

     date     Pflicht. Immer im Format "JAHR-MONAT-TAG",
              also "2026-10-02". Daraus wird auch der
              Permalink gebaut (die Adresse zu genau
              diesem Beitrag).

     title    Optional. Überschrift des Beitrags.

     text     Optional. Fliesstext. Jeder Absatz ist ein
              eigener Eintrag in den eckigen Klammern:
                 text: [
                   "Erster Absatz.",
                   "Zweiter Absatz."
                 ]

     images   Optional. Liste von Bildern. Pro Bild:
                 src      Pfad zum Bild
                 alt      Bildbeschreibung für Screenreader
                          und für den Fall, dass das Bild
                          nicht lädt. Beschreibe, was zu
                          sehen ist. Bitte immer ausfüllen.
                 caption  Optional. Bildunterschrift,
                          erscheint in Griffiths-Kursiv.

              Mehrere Bilder = mehrere Blöcke in { },
              mit Komma dazwischen. Pro Block nur EIN src:
                 images: [
                   { src: "images/a.jpg", alt: "…" },
                   { src: "images/b.jpg", alt: "…" }
                 ]

              Bilder bitte als .jpg (oder .png), nicht als
              .tif — TIFFs zeigen die meisten Browser gar
              nicht an. Und am besten ohne Leerzeichen im
              Dateinamen: plakate-zufall-1.jpg

     tags     Optional. Liste von Schlagworten, z.B.
              ["norte"]. Die Schlagworte stehen weiter
              unten bei TAGS — nur was dort steht,
              funktioniert hier.

     link     Optional. Ein Verweis nach draussen:
                 link: { href: "https://…", label: "ansehen" }

     id       Optional. Nur nötig, wenn du den Permalink
              selbst bestimmen willst. Normalerweise
              weglassen — der wird automatisch gebaut.

   ---------------------------------------------------------
   PROJEKTE SIND SCHLAGWORTE
   ---------------------------------------------------------

   Es gibt keine getrennte Projektseite mehr. Ein Projekt
   ist ein Schlagwort: alle Beiträge mit  tags: ["norte"]
   bilden zusammen die Seite  journal.html?tag=norte  —
   und zwar von alt nach neu, damit man den Weg durch das
   Projekt lesen kann.

   Die Projektseite schreibt sich also selbst, während du
   postest. Du musst nichts doppelt pflegen.

   ========================================================= */


/* =========================================================
   SCHLAGWORTE
   =========================================================

   Pro Schlagwort:
     title    wie es auf der Seite steht
     project  true  = ist ein Projekt (wird oben im Journal
                      als Filter angezeigt)
              false = lockeres Schlagwort (z.B. "Gedanken")
     blurb    Optional. Ein Satz, der oben auf der
              Schlagwort-Seite steht.

   Der Schlüssel links (z.B. norte:) ist das, was du bei
   tags: [...] schreibst. Kurz, keine Leerzeichen, keine
   Umlaute — er landet in der Web-Adresse.
   ========================================================= */

window.TAGS = {

  konzept: {
    title:   'Konzept',
    project: true,
    blurb:   'Konzeptuelle Projekte.'
  },

  grafik: {
    title:   'Grafik',
    project: true,
    blurb:   'Grafische Projekte.'
  },

  norte: {
    title:   "Magazin NORTE #7",
    project: true,
    blurb:   'Eine umfassende Betrachtung von "Wert".'
  },

  kiruna: {
    title:   "snow festival Kiruna",
    project: true,
    blurb:   "Schneeskulptur JEAHKAL beim Snöfestivalen in Kiruna."
  },

  adorno: {
    title:   "Kalender „Buongiorno Adorno“",
    project: true,
    blurb:   "Ein ewiger Kalender mit Gedanken von Theodor W. Adorno."
  },

  monster: {
    title:   "children's book \"Mein Monster und ich\"",
    project: true,
    blurb:   ""
  },

  reflektor: {
    title:   'festival "reflektor"',
    project: true,
    blurb:   ""
  },

  /* Kein Projekt, sondern ein lockeres Schlagwort.
     So kannst du auch Dinge posten, die zu keinem
     Projekt gehören. Lege gern weitere an. */
  gedanken: {
    title:   "Gedanken",
    project: false,
    blurb:   "Halbfertige Gedanken über Gestaltung."
  },

  prozess: {
    title:   "Prozess",
    project: false,
    blurb:   "Zwischenstände, Fehlversuche, Druckproben."
  }

};


/* =========================================================
   BEITRÄGE — neueste ganz oben
   ========================================================= */

window.POSTS = [



  {
    date:  "2026-10-03",
    title: "anfang",
    text: [
      "Zeit für was Neues",
    ],
    tags: ["gedanken"]
  },

  /* ------------------------------------------------------
     BEISPIEL 1: nur Text
     Kein Bild, nur Gedanken. Bekommt im Raster einen
     blauen Rahmen, damit man sieht, dass es ein
     Text-Beitrag ist.
     ------------------------------------------------------ */
  {
    date:  "2026-10-02",
    title: "Warum dieses Journal",
    text: [
      "Ich studiere noch und gestalte freiberuflich nebenbei. Eine Portfolioseite verlangt, dass alles fertig ist, bevor es gezeigt werden darf — und so arbeite ich nicht.",
      "Also: kein Portfolio, sondern ein Journal. Hier liegt der Prozess. Druckproben, die daneben gingen, Sätze, die ich noch nicht zu Ende gedacht habe, und manchmal auch etwas Fertiges."
    ],
    tags: ["gedanken"]
  },

  /* ------------------------------------------------------
     BEISPIEL 2: nur Bilder
     Kein Text, nur schauen. Mehrere Bilder in einem
     Beitrag sind erlaubt — im Raster erscheint das erste,
     beim Anklicken alle.
     ------------------------------------------------------ */
  {
    date: "2026-01-30",
    images: [
      {
        src:     "images/jeahkal-landschaft.jpg",
        alt:     "verschneite Landschaft, schneebedeckter Wald im Hintergrund",
        caption: "Landschaft um Kiruna"
      }
    ],
    tags: ["kiruna"]
  },


  /* ======================================================
     AB HIER: die fünf Projekte von vorher.

     ⚠️ Die Daten unten sind geraten — bitte durch die
     echten ersetzen. Das Datum bestimmt die Reihenfolge
     im Journal, deshalb lohnt es sich.
     ====================================================== */

  /* NORTE #7 — so sieht ein Beitrag mit VIELEN Bildern aus.
     Jedes Bild ist ein eigenes { … }-Päckchen mit src, alt
     und caption, getrennt durch Kommas. Das ERSTE Bild ist
     das, was im Raster zu sehen ist — also das stärkste
     nach vorne. Beim Anklicken erscheinen alle, in dieser
     Reihenfolge. */
  {
    date:  "2023-07-01",               
    title: "Magazin NORTE #7",
    text: [
      "In der siebten Ausgabe des Magazins NORTE setzten wir uns intensiv mit der Frage auseinander, was „Wert“ in unserer Gesellschaft, für uns persönlich, im emotionalen, monetären und nostalgischen Sinne wohl bedeutet. Entstanden sind Texte, Illustrationen, Fotos und Infografiken, die das Thema aus den verschiedensten Blickwinkeln unter die Lupe nehmen.",
      "Es ist eine Expedition in die Tiefen des Wertbegriffs, eine Reise durch persönliche Erfahrungen, theoretische Höhenflüge und greifbare Realitäten.",
      "Wie eine Strömung zieht uns das Magazin zunächst in persönliche Geschichten hinein, lässt uns teilhaben an individuellen Erlebnissen und Perspektiven. Von dort aus wagen wir den Aufstieg in die theoretischen Sphären des Wertbegriffs, wo wir durch Zeit und Raum reisen, bis wir schließlich wieder Boden unter den Füßen spüren – in der gegenwärtigen Realität mit ihren drängenden Fragen und möglichen Antworten. NORTE #7 ist die bisher umfangreichste Ausgabe des Magazins – und vielleicht auch die ambitionierteste. Sie lädt ein zu einer Expedition, deren Route die Redaktion zwei Jahre lang erkundet hat, um Wegweiser zu setzen für alle, die sich auf die Suche nach dem Wert der Werte begeben möchten."
    ],
    images: [
      {
        src:     "images/norte-magazin.jpg",
        alt:     "Hände halten das Magazin vor schwarzem Hintergrund. Auf dem weißen Cover steht in wuchernden neongrünen Buchstaben „WERT“, darunter liegen abgedruckte Kassenbons.",
        caption: "NORTE #7"
      },
      {
        src:     "images/norte-stapel.jpg",
        alt:     "Ein Stapel von fünf Magazinen mit neongrünem Buchrücken, auf dem „WERT“ steht.",
        caption: "NORTE #7, gestapelt"
      },
      {
        src:     "images/norte-doppelseite-1.jpg",
        alt:     "Aufgeschlagene Doppelseite: links der Text „Es ist nur ein ›e‹“ von Guido Hölker mit grüner Überschrift, rechts ein riesiges, blau verschwommenes kleines e.",
        caption: "„Es ist nur ein ›e‹“"
      },
      {
        src:     "images/norte-doppelseite-2.jpg",
        alt:     "Aufgeschlagene Doppelseite aus der Rubrik „Wertgegenstände“: links ein Regal aus DDR-Modulen, rechts eine geschwungene Holztrompete, jeweils in Blau-Grün eingefärbt und von Text umflossen.",
        caption: "Wertgegenstände"
      },
      {
        src:     "images/norte-detail.jpg",
        alt:     "Nahaufnahme einer grün-blauen Seite, auf der sich in weißen Großbuchstaben immer wieder die Frage „Was ist der Wert des Denkens?“ wiederholt.",
        caption: "Was ist der Wert des Denkens?"
      },
      {
        src:     "images/norte-redaktion.jpg",
        alt:     "Zwei Personen von hinten vor einer Betonwand voller ausgedruckter Magazinseiten. Eine zeigt mit einem blauen Stift auf ein Raster aus kleinen Illustrationen, einige davon rot durchgestrichen.",
        caption: "In der Redaktion: Seiten an der Wand"
      }
    ],
       link: { href: "https://fg.hs-wismar.de/norte/norte-7/", label: "zur NORTE-Website" },
    tags: ["norte"]
  },

  {
    date:  "2026-01-30",
    title: "Snöfestivalen Kiruna",
    text: [
      "27m³ Schnee. 3 Tage Zeit. Eine Skulptur.",
      "Jeahkál ist Sami für Rentierflechte. Sie ist das Hauptnahrungsmittel der Rentiere, die, zusammen mit den Sami, auch in und um Kiruna leben. Dort durfte ich beim Kiruna Snöfestivalen gemeinsam mit Ilka Raupach und Matthes Golz diese Skulptur bauen. Die fragilen Ärmchen der Flechte erstrecken sich nach oben, öffnen und verbinden sich und erzeugen so Stabilität durch Berührung. Die Rentierflechte erinnert an das Gleichgewicht der Natur, welches wir unbedingt bewahren sollten.",
      "Gruppenprojekt mit Prof. Ilka Raupach, Prof. Christian Stollberg, Matthes Golz, Franz Kotte und Aljoscha Schmidt."
    ],
    images: [
      {
        src:     "images/jeahkal-skulptur.jpg",
        alt:     "Schneeskulptur JEAHKAL beim Snöfestivalen in Kiruna",
        caption: "Schneeskulptur JEAHKAL, Kiruna Snöfestivalen"
      },
       {
        src:     "images/jeahkal-skulptur-detail.jpg",
        alt:     "Detail der Schneearme der Schneeskulptur JEAHKAL beim Snöfestivalen in Kiruna",
        caption: "Detail der Schneeskulptur"
      },
       {
        src:     "images/jeahkal-alle-am-arbeiten.jpg",
        alt:     "Verschwommene Silhouetten schippen Schnee und arbeiten an Schneeskulpturen",
        caption: "alle am Arbeiten"
      },
       {
        src:     "images/jeahkal-prozess.jpg",
        alt:     "Eine Person bohrt Löcher mit einem Eisbohrer in eine große Kugel aus Schnee",
        caption: "die Skulptur entsteht"
      },
       {
        src:     "images/jeahkal-snoefestival.jpg",
        alt:     "Menschen gehen vor Schneeskulpturen, der Himmel leuchtet golden",
        caption: "zu Besuch beim Snöfestivalen in Kiruna"
      },
       {
        src:     "images/jeahkal-landschaft.jpg",
        alt:     "Schneebedeckte Bäume im Vordergrund, ein verschneiter Wald im Hintergrund",
        caption: "Landschaft bei Kiruna"
      },
       {
        src:     "images/jeahkal-von-innen.jpg",
        alt:     "Schneeskulptur JEAHKAL von innen, weiße Schneearme treffen sich vor schwarzem Himmel",
        caption: "Blick aus der Skulptur in den Nachthimmel"
      }
    ],
    tags: ["kiruna"]
  },

  {
    date:  "2026-01-01",
    title: 'Kalender "Buongiorno Adorno"',
    text: [
      "Teddie Adorno war einer der größten Denker seiner Zeit — und faszinierenderweise haben seine Gedanken kein Verfallsdatum. Seine scharfe Analyse und Generalkritik an der „ganzen modernen verwalteten Gesellschaft“, am Zusammenhang zwischen Ökonomie, Gesellschaft und Ich ist brutal aktuell und relevant.",
      "Dieser Kalender ist ewig und nicht-verwaltet: Jeden Tag, Monat oder Jahr kann neu entschieden werden, welche Seite man aufhängt.", 
      "Er ist eine Einladung: Zum Selber- und Weiterdenken. Als Gehirn- und Herzöffner. Als Selbstermächtigung."
    ],
    images: [
       {
        src:     "images/adorno-kalender-eingepackt.jpg",
        alt:     "Eine Hand zieht die Kalenderblätter aus einer silbernen Hülle. Auf der Hülle steht in einem blauen Feld „öffnen zum denken“, darunter ein Text über Teddie Adorno.",
        caption: "öffnen zum denken"
      },
      {
        src:     "images/adorno-kalender.jpg",
        alt:     "Aufgefächerte Kalenderblätter in Rosa, Grün und Grau. Oben liegt ein durchscheinendes Blatt mit gerasterter Wasseroberfläche, einem Adorno-Zitat und der Frage „Wie wäre es, einfach nur zu sein?“ in Neonpink.",
        caption: "Der ewige Kalender"
      },
      {
        src:     "images/adorno-aufklaerung-2-mit-zitat.jpg",
        alt:     "Kalenderblatt „Aufklärung II“: ein Windhund in grauem Strickpullover an einer langen roten Leine, darunter „Wie pseudo bist du eigentlich?“. Darüber liegt ein durchscheinendes Blatt mit einem Zitat über Autonomie und das Nicht-Mitmachen.",
        caption: "Aufklärung II, mit Zitat"
      },
      {
        src:     "images/adorno-aufklaerung-2-ohne-zitat.jpg",
        alt:     "Dasselbe Kalenderblatt ohne das durchscheinende Zitatblatt: der Windhund im Pullover mit Leine, an den Rändern die Tage 01 bis 31 und die Monate Januar bis Dezember.",
        caption: "Aufklärung II, ohne Zitat"
      },
      {
        src:     "images/adorno-gesellschaft-2-mit-zitat.jpg",
        alt:     "Kalenderblatt „Gesellschaft II“: ineinander verschlungene Buchstabenformen in Dunkelrot und Gold, unten „Mit wem fädelst du?“. Darüber ein durchscheinendes Blatt mit einem Zitat über das feine Gefädel zwischen Menschen.",
        caption: "Gesellschaft II, mit Zitat"
      },
      {
        src:     "images/adorno-gesellschaft-2-ohne-zitat.jpg",
        alt:     "Dasselbe Kalenderblatt ohne Zitatblatt: die verschlungenen Buchstabenformen leuchten kräftig in Dunkelrot und glänzendem Gold.",
        caption: "Gesellschaft II, ohne Zitat"
      }
    ],
    tags: ["adorno"]
  },

  {
    date:  "2025-09-01",                 /* TODO: echtes Datum */
    title: "children's book \"Mein Monster und ich\"",
    text: [
      "Hier kommt der Text zum Projekt hin."
    ],
    images: [
      {
        src:     "images/monster.jpg",
        alt:     "",                     /* TODO: Bildbeschreibung */
        caption: "Kinderbuch \"Mein Monster und ich\""
      }
    ],
    tags: ["monster"]
  },

  {
    date:  "2025-06-01",                 /* TODO: echtes Datum */
    title: 'festival "reflektor"',
    text: [
      "Hier kommt der Text zum Projekt hin."
    ],
    images: [
      {
        src:     "images/reflektor.jpg",
        alt:     "",                     /* TODO: Bildbeschreibung */
        caption: 'Festival "reflektor"'
      }
    ],
    tags: ["reflektor"]
  },

  {
    date:  "2022-06-20",
    title: "zufall",
    text: [
      "Wir alle hören es und wir alle tun es: Wir reden in der Öffentlichkeit und Unbekannte können uns zuhören. Ich habe an drei Orten zugehört und alles, was ich zufällig aufgeschnappt habe, in dieser Plakatserie dargestellt."
    ],
    images: [
      {
        src:     "images/plakate-zufall-1.jpg",
        alt:     "Drei Plakate hängen an einer Wand, man sieht verwobene schwarze Typografie auf Spiegelkarton",
        caption: "Zufall"
      },
      {
        src:     "images/plakate-zufall-2.jpg",
        alt:     "Zwei Menschen schauen zu drei Plakaten an einer Betonwand hoch. Im Spiegelkarton spiegelt sich ein Mann in orangem Pullover.",
        caption: "Zufall"
      }
    ],
    tags: ["grafik", "konzept"]
  },

];
