const questionsLegacy = [
  {
    category: "Preise und Ausstattung",
    scenario: "In einem Bürohaus werden kleine, mittlere und große Räume vermietet. Jeder große Raum kostet mindestens 700 Euro monatlich. Alle Räume mit Klimaanlage kosten mehr als 600 Euro. Kein kleiner Raum ohne Klimaanlage kostet mehr als 550 Euro. Einige kleine Räume verfügen über eine Klimaanlage.",
    claim: "Ein Raum kostet 650 Euro im Monat. Also ist er klein.",
    answer: "unbestimmt",
    reasoning: "Aus dem Preis von 650 Euro folgt nur, dass der Raum kein großer Raum sein kann, denn große Räume kosten mindestens 700 Euro. Er könnte klein und klimatisiert oder mittelgroß sein. Der Preis legt die Größe daher nicht eindeutig fest."
  },
  {
    category: "Preise und Ausstattung",
    scenario: "Ein Hotel bietet Standard-, Komfort- und Suiten-Zimmer an. Jede Suite hat einen Balkon. Zimmer mit Balkon kosten mindestens 160 Euro. Kein Standardzimmer kostet mehr als 120 Euro. Einige Komfortzimmer kosten 150 Euro und haben keinen Balkon.",
    claim: "Ein Zimmer kostet 110 Euro. Also ist es eine Suite.",
    answer: "falsch",
    reasoning: "Jede Suite hat einen Balkon, und jedes Zimmer mit Balkon kostet mindestens 160 Euro. Ein Zimmer für 110 Euro kann deshalb keine Suite sein."
  },
  {
    category: "Preise und Ausstattung",
    scenario: "In einem Wohnheim sind alle möblierten Zimmer mindestens 260 Euro teuer. Jedes möblierte Zimmer mit eigener Küche kostet mindestens 320 Euro. Unmöblierte Zimmer mit eigener Küche kosten nie 300 Euro oder mehr. Alle unmöblierten Zimmer ohne eigene Küche kosten zwischen 190 und 240 Euro.",
    claim: "Ein Zimmer kostet 310 Euro und hat eine eigene Küche. Also ist es möbliert.",
    answer: "falsch",
    reasoning: "Wäre das Zimmer möbliert und hätte eine eigene Küche, müsste es mindestens 320 Euro kosten. Mit 310 Euro kann es daher nicht möbliert sein. Es kann ein unmöbliertes Zimmer mit Küche sein, solange sein Preis unter 300 Euro läge; bei 310 Euro widerspricht allerdings auch das der Regel. Die Behauptung ‚möbliert‘ ist jedenfalls ausgeschlossen."
  },
  {
    category: "Tarife",
    scenario: "Alle Mobilfunktarife über 35 Euro enthalten unbegrenztes Datenvolumen. Kein Tarif unter 20 Euro enthält Telefonate ins Ausland. Jeder Geschäftstarif enthält Telefonate ins Ausland. Manche Tarife zwischen 20 und 35 Euro enthalten unbegrenztes Datenvolumen.",
    claim: "Ein Tarif enthält kein unbegrenztes Datenvolumen. Also kostet er höchstens 35 Euro.",
    answer: "richtig",
    reasoning: "Alle Tarife über 35 Euro haben unbegrenztes Datenvolumen. Die Kontraposition ist zulässig: Hat ein Tarif dieses Merkmal nicht, kann er nicht über 35 Euro kosten, also kostet er höchstens 35 Euro."
  },
  {
    category: "Tarife",
    scenario: "Kein Stromtarif mit einer Laufzeit von weniger als zwölf Monaten gewährt einen Neukundenbonus. Alle Tarife mit Preisgarantie laufen mindestens zwölf Monate. Einige Tarife ohne Preisgarantie laufen genau 24 Monate. Der Tarif Flex hat keinen Neukundenbonus.",
    claim: "Der Tarif Flex hat eine Laufzeit von weniger als zwölf Monaten.",
    answer: "unbestimmt",
    reasoning: "Kurze Laufzeit führt zu keinem Bonus. Aus dem fehlenden Bonus darf aber nicht rückwärts auf eine kurze Laufzeit geschlossen werden. Auch ein längerer Tarif kann keinen Bonus haben."
  },
  {
    category: "Tarife",
    scenario: "Jedes Abonnement, das monatlich kündbar ist, kostet mindestens 18 Euro. Alle Abonnements über 25 Euro enthalten Premium-Inhalte. Kein Basis-Abonnement enthält Premium-Inhalte. Das Abonnement Nova kostet 27 Euro.",
    claim: "Nova ist kein Basis-Abonnement.",
    answer: "richtig",
    reasoning: "Mit 27 Euro liegt Nova über 25 Euro und enthält deshalb Premium-Inhalte. Da Basis-Abonnements keine Premium-Inhalte enthalten, kann Nova kein Basis-Abonnement sein."
  },
  {
    category: "Personal",
    scenario: "Alle Teamleitungen haben mindestens fünf Jahre Berufserfahrung. Wer eine Führungsfortbildung abgeschlossen hat, darf Projekte leiten. Niemand ohne Hochschulabschluss wird Teamleitung. Einige Projektleitende sind keine Teamleitungen.",
    claim: "Mara leitet ein Projekt. Also hat sie eine Führungsfortbildung abgeschlossen.",
    answer: "unbestimmt",
    reasoning: "Die Fortbildung ist eine hinreichende Bedingung für die Erlaubnis, Projekte zu leiten, aber keine notwendige. Mara könnte auf einem anderen Weg zur Projektleitung berechtigt sein."
  },
  {
    category: "Personal",
    scenario: "In einer Kanzlei sprechen alle Partnerinnen und Partner Englisch. Wer internationale Mandate betreut, spricht Englisch und Französisch. Kein Praktikant betreut internationale Mandate. Leon spricht kein Englisch.",
    claim: "Leon ist Partner der Kanzlei.",
    answer: "falsch",
    reasoning: "Alle Partnerinnen und Partner sprechen Englisch. Da Leon kein Englisch spricht, kann er kein Partner sein."
  },
  {
    category: "Personal",
    scenario: "Jede Person in der Entwicklung kann programmieren. Einige Personen im Produktmanagement können programmieren. Niemand aus dem Vertrieb gehört zugleich zur Entwicklung. Kim arbeitet im Vertrieb.",
    claim: "Kim kann nicht programmieren.",
    answer: "unbestimmt",
    reasoning: "Kim ist wegen der Vertriebszugehörigkeit nicht in der Entwicklung. Die Fähigkeit zu programmieren ist aber nicht auf die Entwicklung beschränkt, wie schon das Produktmanagement zeigt. Über Kims Fähigkeit ist nichts entschieden."
  },
  {
    category: "Personal",
    scenario: "Alle Beschäftigten im Nachtdienst erhalten einen Zuschlag. Beschäftigte mit mehr als zehn Überstunden erhalten ebenfalls einen Zuschlag. Niemand in Teilzeit arbeitet im Nachtdienst. Dana arbeitet in Teilzeit und erhält keinen Zuschlag.",
    claim: "Dana hat höchstens zehn Überstunden.",
    answer: "richtig",
    reasoning: "Mehr als zehn Überstunden würden zwingend zu einem Zuschlag führen. Da Dana keinen Zuschlag erhält, kann sie nicht mehr als zehn Überstunden haben."
  },
  {
    category: "Produktion",
    scenario: "Alle Bauteile aus Werk A werden maschinell geprüft. Fehlerhafte Bauteile werden zusätzlich manuell geprüft. Kein Bauteil, das beide Prüfungen besteht, wird aussortiert. Bauteil X wurde nicht maschinell geprüft.",
    claim: "Bauteil X stammt aus Werk A.",
    answer: "falsch",
    reasoning: "Jedes Bauteil aus Werk A wird maschinell geprüft. Da X nicht maschinell geprüft wurde, kann es nicht aus Werk A stammen."
  },
  {
    category: "Produktion",
    scenario: "Eine Maschine wird gewartet, wenn sie mehr als 1.000 Stunden gelaufen ist oder eine Störung meldet. Nach jeder Wartung wird ein Testlauf durchgeführt. Ein Testlauf findet nur statt, wenn die Produktion unterbrochen ist. Maschine B meldet keine Störung und wurde gewartet.",
    claim: "Nach der Wartung von Maschine B fand kein Testlauf statt.",
    answer: "falsch",
    reasoning: "Nach jeder Wartung wird ausnahmslos ein Testlauf durchgeführt. Da B gewartet wurde, muss danach ein Testlauf stattgefunden haben."
  },
  {
    category: "Produktion",
    scenario: "Jedes Produkt der Premiumlinie erhält eine Seriennummer. Produkte mit Seriennummer werden registriert, sofern sie für den Export bestimmt sind. Kein unregistriertes Produkt darf exportiert werden. Produkt Y hat keine Seriennummer.",
    claim: "Produkt Y gehört zur Premiumlinie.",
    answer: "falsch",
    reasoning: "Alle Premiumprodukte erhalten eine Seriennummer. Ohne Seriennummer kann Y daher nicht zur Premiumlinie gehören."
  },
  {
    category: "Produktion",
    scenario: "Alle Pakete über 20 Kilogramm werden mit einem Warnaufkleber versehen. Zerbrechliche Pakete erhalten unabhängig vom Gewicht ebenfalls einen Warnaufkleber. Kein Paket ohne Warnaufkleber wird per Spedition versendet. Paket Z trägt einen Warnaufkleber.",
    claim: "Paket Z wiegt über 20 Kilogramm oder ist zerbrechlich.",
    answer: "unbestimmt",
    reasoning: "Beide genannten Eigenschaften führen zu einem Warnaufkleber. Es ist aber nicht gesagt, dass dies die einzigen Gründe für einen Aufkleber sind. Deshalb folgt aus dem Aufkleber nicht sicher eine der Eigenschaften."
  },
  {
    category: "Verkehr",
    scenario: "Alle Expresszüge halten in Nordstadt. Kein Regionalzug fährt ohne Halt durch Westheim. Züge, die in Nordstadt und Westheim halten, erreichen den Hauptbahnhof vor 10 Uhr. Zug R ist ein Regionalzug und fährt ohne Halt durch Westheim.",
    claim: "Die Angaben zu Zug R widersprechen den Regeln.",
    answer: "richtig",
    reasoning: "Kein Regionalzug darf Westheim ohne Halt durchfahren. R wird zugleich als Regionalzug und als durchfahrend beschrieben. Das ist ein direkter Widerspruch."
  },
  {
    category: "Verkehr",
    scenario: "Ein Fahrzeug darf in die Umweltzone fahren, wenn es elektrisch angetrieben wird oder eine grüne Plakette besitzt. Alle neuen Lieferwagen besitzen eine grüne Plakette. Kein Dieselfahrzeug ist elektrisch angetrieben. Fahrzeug F darf nicht in die Umweltzone fahren.",
    claim: "F ist kein neuer Lieferwagen.",
    answer: "richtig",
    reasoning: "Jeder neue Lieferwagen hat eine grüne Plakette und dürfte damit in die Zone fahren. Da F nicht fahren darf, kann F kein neuer Lieferwagen sein."
  },
  {
    category: "Verkehr",
    scenario: "Alle Flüge nach Insel A starten von Terminal 2. Flüge mit mehr als 180 Passagieren nutzen ein Großraumflugzeug. Kein Flug von Terminal 1 nutzt ein Großraumflugzeug. Flug K startet von Terminal 2.",
    claim: "Flug K startet nicht von Terminal 2.",
    answer: "falsch",
    reasoning: "Die Aussage widerspricht unmittelbar der Information, dass Flug K von Terminal 2 startet."
  },
  {
    category: "Verkehr",
    scenario: "Jedes Fahrrad mit Elektromotor wiegt mindestens 15 Kilogramm. Rennräder wiegen weniger als 12 Kilogramm. Kein Lastenrad ist ein Rennrad. Rad Q wiegt 11 Kilogramm.",
    claim: "Rad Q besitzt einen Elektromotor.",
    answer: "falsch",
    reasoning: "Ein Fahrrad mit Elektromotor müsste mindestens 15 Kilogramm wiegen. Q wiegt nur 11 Kilogramm und kann daher keinen Elektromotor besitzen."
  },
  {
    category: "Bildung",
    scenario: "Alle Teilnehmenden des Aufbaukurses haben den Grundkurs bestanden. Wer die Abschlussprüfung besteht, erhält ein Zertifikat. Nur Teilnehmende des Aufbaukurses dürfen die Abschlussprüfung ablegen. Nina hat ein Zertifikat erhalten.",
    claim: "Nina hat den Grundkurs bestanden.",
    answer: "unbestimmt",
    reasoning: "Ein bestandenes Examen führt zum Zertifikat, aber es ist nicht festgelegt, dass Zertifikate ausschließlich auf diesem Weg vergeben werden. Aus dem Zertifikat allein folgt daher weder Prüfung noch Aufbau- oder Grundkurs."
  },
  {
    category: "Bildung",
    scenario: "Keine Prüfung mit weniger als 50 Punkten gilt als bestanden. Ab 80 Punkten wird die Note sehr gut vergeben. Jede bestandene Prüfung wird im System verbucht. Toms Prüfung ist nicht im System verbucht.",
    claim: "Tom hat die Prüfung nicht bestanden.",
    answer: "richtig",
    reasoning: "Jede bestandene Prüfung wird verbucht. Ist Toms Prüfung nicht verbucht, kann sie nach der Kontraposition nicht bestanden sein."
  },
  {
    category: "Bildung",
    scenario: "Alle Seminare mit mehr als 25 Personen finden im großen Saal statt. Online-Seminare benötigen keinen Raum. Kein Seminar im kleinen Saal hat mehr als 20 Personen. Seminar S findet im großen Saal statt.",
    claim: "Seminar S hat mehr als 25 Personen.",
    answer: "unbestimmt",
    reasoning: "Mehr als 25 Personen machen den großen Saal erforderlich. Der große Saal kann jedoch auch für kleinere Seminare genutzt werden. Die Teilnehmerzahl folgt nicht aus dem Raum."
  },
  {
    category: "Bildung",
    scenario: "Wer im Fach Statistik mindestens 90 Punkte erreicht, erhält eine Auszeichnung. Alle Stipendiatinnen und Stipendiaten haben mindestens 85 Punkte in Statistik. Niemand mit weniger als 70 Punkten wird zum Master zugelassen. Alex erhielt keine Auszeichnung.",
    claim: "Alex hat in Statistik weniger als 90 Punkte erreicht.",
    answer: "richtig",
    reasoning: "Mindestens 90 Punkte führen zwingend zur Auszeichnung. Da Alex keine erhalten hat, muss die Punktzahl unter 90 liegen."
  },
  {
    category: "Medizinische Logik",
    scenario: "Alle Proben mit Marker M werden genauer untersucht. Eine Probe wird gekühlt, wenn sie länger als zwei Stunden transportiert wird. Keine ungekühlte Probe mit langer Transportzeit wird ausgewertet. Probe P wurde ausgewertet und nicht gekühlt.",
    claim: "Probe P wurde höchstens zwei Stunden transportiert.",
    answer: "richtig",
    reasoning: "Bei mehr als zwei Stunden wäre Kühlung vorgeschrieben. P war nicht gekühlt; deshalb kann ihre Transportzeit nicht über zwei Stunden gelegen haben."
  },
  {
    category: "Medizinische Logik",
    scenario: "Jede Person mit Termin wird am Empfang registriert. Notfälle werden auch ohne Termin sofort behandelt. Niemand wird behandelt, bevor die Registrierung oder die Einstufung als Notfall erfolgt ist. Sam wurde am Empfang registriert.",
    claim: "Sam hatte einen Termin.",
    answer: "unbestimmt",
    reasoning: "Ein Termin führt zur Registrierung. Registriert werden können jedoch möglicherweise auch Personen ohne Termin. Die Regel erlaubt nicht den Rückschluss von der Registrierung auf einen Termin."
  },
  {
    category: "Medizinische Logik",
    scenario: "Alle Medikamente der Gruppe A sind verschreibungspflichtig. Kein frei verkäufliches Medikament ist verschreibungspflichtig. Einige Schmerzmittel gehören zur Gruppe A. Mittel M ist frei verkäuflich.",
    claim: "Mittel M gehört zur Gruppe A.",
    answer: "falsch",
    reasoning: "Gruppe A ist vollständig verschreibungspflichtig. Frei verkäufliche Mittel sind nicht verschreibungspflichtig. M kann deshalb nicht zur Gruppe A gehören."
  },
  {
    category: "Finanzen",
    scenario: "Alle Kredite über 50.000 Euro benötigen zwei Sicherheiten. Kredite ohne Sicherheit werden nur bis 10.000 Euro vergeben. Jeder Firmenkredit benötigt mindestens eine Sicherheit. Kredit K besitzt genau eine Sicherheit.",
    claim: "Kredit K beträgt höchstens 50.000 Euro.",
    answer: "richtig",
    reasoning: "Ein Kredit über 50.000 Euro müsste zwei Sicherheiten haben. K hat genau eine und kann daher nicht über 50.000 Euro liegen."
  },
  {
    category: "Finanzen",
    scenario: "Wenn der Aktienindex an einem Tag um mindestens zwei Prozent fällt, verkauft die Fondsleitung Anleihen. Steigt der Index, kauft sie Aktien. Bleibt er unverändert, führt sie keine Transaktion aus. Heute wurden Anleihen verkauft.",
    claim: "Der Aktienindex ist heute um mindestens zwei Prozent gefallen.",
    answer: "unbestimmt",
    reasoning: "Ein starker Indexrückgang löst den Anleihenverkauf aus. Es ist aber nicht gesagt, dass Anleihen ausschließlich in diesem Fall verkauft werden. Der beobachtete Verkauf beweist den Rückgang daher nicht."
  },
  {
    category: "Finanzen",
    scenario: "Jede Rechnung über 5.000 Euro muss von der Abteilungsleitung freigegeben werden. Auslandsrechnungen benötigen zusätzlich eine Prüfung durch die Steuerabteilung. Keine ungeprüfte Auslandsrechnung wird bezahlt. Rechnung R wurde bezahlt, aber nicht von der Steuerabteilung geprüft.",
    claim: "Rechnung R ist keine Auslandsrechnung.",
    answer: "richtig",
    reasoning: "Eine bezahlte Auslandsrechnung müsste zuvor von der Steuerabteilung geprüft worden sein. Da R bezahlt und nicht geprüft wurde, kann sie keine Auslandsrechnung sein."
  },
  {
    category: "Organisation",
    scenario: "Alle vertraulichen Dokumente werden verschlüsselt gespeichert. Dokumente der Personalabteilung sind vertraulich, sofern sie Gehaltsdaten enthalten. Kein unverschlüsseltes Dokument darf extern versendet werden. Dokument D ist verschlüsselt gespeichert.",
    claim: "Dokument D ist vertraulich.",
    answer: "unbestimmt",
    reasoning: "Vertrauliche Dokumente sind verschlüsselt. Auch nicht vertrauliche Dokumente können verschlüsselt sein. Aus der Verschlüsselung folgt deshalb nicht die Vertraulichkeit."
  },
  {
    category: "Organisation",
    scenario: "Jede Sitzung mit mehr als acht Personen wird im Konferenzraum abgehalten. Virtuelle Sitzungen benötigen keinen Raum. Der kleine Besprechungsraum fasst höchstens sechs Personen. Sitzung T findet mit sieben Personen statt.",
    claim: "Sitzung T findet im kleinen Besprechungsraum statt.",
    answer: "falsch",
    reasoning: "Der kleine Raum fasst höchstens sechs Personen. Für sieben Personen reicht er nicht aus, daher kann T dort nicht stattfinden."
  }
];

const questions = [
  {
    category: "Immobilien",
    scenario: "Alle Premiumwohnungen sind möbliert. Jede möblierte Wohnung kostet mindestens 650 Euro. Wohnungen mit Dachterrasse kosten mindestens 700 Euro. Keine Wohnung ohne Einbauküche ist möbliert. Wohnung A kostet 620 Euro und hat keine Dachterrasse.",
    claim: "Wohnung A ist weder möbliert noch eine Premiumwohnung.",
    answer: "richtig",
    reasoning: "Bei 620 Euro kann A nicht möbliert sein, da jede möblierte Wohnung mindestens 650 Euro kostet. Weil jede Premiumwohnung möbliert ist, scheidet damit über die Kontraposition auch die Premiumkategorie aus."
  },
  {
    category: "Immobilien",
    scenario: "Jedes Büro im Neubau hat eine Klimaanlage. Büros mit Klimaanlage oder Dachterrasse kosten mehr als 900 Euro. Kein Büro im Altbau hat eine Dachterrasse. Alle renovierten Altbaubüros besitzen Schallschutzfenster. Büro B kostet 950 Euro und hat keine Schallschutzfenster.",
    claim: "Büro B befindet sich im Neubau.",
    answer: "unbestimmt",
    reasoning: "Der hohe Preis beweist weder Klimaanlage noch Dachterrasse, denn die Preisregel gilt nur in eine Richtung. Fehlende Schallschutzfenster schließen lediglich ein renoviertes Altbaubüro aus, nicht aber jeden Altbau. Neubau und unrenovierter Altbau bleiben möglich."
  },
  {
    category: "Tarife",
    scenario: "Nur Tarife mit Identitätsprüfung können eine Auslandskarte enthalten. Jeder Tarif mit Auslandskarte kostet mindestens 40 Euro. Geschäftstarife enthalten entweder eine Auslandskarte oder eine Geräteversicherung, aber nicht beides. Tarife ohne Mindestlaufzeit enthalten keine Geräteversicherung. Tarif C ist ein Geschäftstarif ohne Mindestlaufzeit und kostet 45 Euro.",
    claim: "Tarif C enthält eine Geräteversicherung und keine Auslandskarte.",
    answer: "falsch",
    reasoning: "Ohne Mindestlaufzeit hat C keine Geräteversicherung. Da ein Geschäftstarif genau eine der beiden Leistungen enthält, muss C stattdessen die Auslandskarte haben. Beide Teile der Aussage sind somit falsch."
  },
  {
    category: "Personal",
    scenario: "Alle Bereichsleitungen dürfen Budgets freigeben. Wer Budgets freigeben darf, hat entweder Prokura oder eine Sondervollmacht. Niemand mit Sondervollmacht arbeitet in Teilzeit. Keine Person ohne Führungserfahrung erhält Prokura. Mira arbeitet in Teilzeit und hat keine Führungserfahrung.",
    claim: "Mira ist keine Bereichsleitung.",
    answer: "richtig",
    reasoning: "Wäre Mira Bereichsleitung, dürfte sie Budgets freigeben und müsste Prokura oder Sondervollmacht haben. Teilzeit schließt Sondervollmacht aus; fehlende Führungserfahrung schließt Prokura aus. Beide notwendigen Alternativen entfallen, also kann sie keine Bereichsleitung sein."
  },
  {
    category: "Personal",
    scenario: "Jede Projektleitung hat entweder eine technische Zertifizierung oder mindestens acht Jahre Berufserfahrung. Wer beides besitzt, wird in Entgeltgruppe E eingestuft. Niemand in Entgeltgruppe E arbeitet ausschließlich im Inland. Einige technisch Zertifizierte arbeiten ausschließlich im Inland. Noor ist Projektleitung und arbeitet ausschließlich im Inland.",
    claim: "Noor hat keine technische Zertifizierung und mindestens acht Jahre Berufserfahrung.",
    answer: "unbestimmt",
    reasoning: "Noor muss Zertifizierung oder Erfahrung besitzen. Wegen der reinen Inlandstätigkeit ist Noor nicht in E und kann daher nicht zwingend beides besitzen. Möglich ist nur Erfahrung, aber ebenso nur die Zertifizierung. Welche der beiden Alternativen gilt, bleibt offen."
  },
  {
    category: "Personal",
    scenario: "Alle Personen im Prüfungsausschuss haben eine Sicherheitsfreigabe. Wer eine Sicherheitsfreigabe besitzt und extern beschäftigt ist, darf keine Personalakten bearbeiten. Jede Teamleitung bearbeitet Personalakten. Lea ist extern beschäftigt und Mitglied des Prüfungsausschusses.",
    claim: "Lea ist Teamleitung.",
    answer: "falsch",
    reasoning: "Als Ausschussmitglied besitzt Lea eine Sicherheitsfreigabe. Zusammen mit ihrer externen Beschäftigung folgt, dass sie keine Personalakten bearbeiten darf. Da jede Teamleitung Personalakten bearbeitet, kann Lea keine Teamleitung sein."
  },
  {
    category: "Produktion",
    scenario: "Jedes Bauteil aus Linie 1 wird optisch geprüft. Optisch auffällige Bauteile werden geröntgt. Ein geröntgtes Bauteil wird nur freigegeben, wenn zusätzlich ein Belastungstest bestanden wurde. Kein Bauteil ohne Seriennummer besteht den Belastungstest. Bauteil D stammt aus Linie 1, ist optisch auffällig und wurde freigegeben.",
    claim: "Bauteil D besitzt eine Seriennummer und hat den Belastungstest bestanden.",
    answer: "richtig",
    reasoning: "D wird als auffälliges Bauteil aus Linie 1 geröntgt. Die Freigabe eines geröntgten Bauteils setzt einen bestandenen Belastungstest voraus. Ohne Seriennummer könnte dieser Test nicht bestanden werden; daher gelten beide Teile der Aussage."
  },
  {
    category: "Produktion",
    scenario: "Maschinen mit mehr als 10.000 Betriebsstunden werden wöchentlich gewartet. Jede wöchentlich gewartete Maschine erhält ein digitales Protokoll. Bei einer Störungsmeldung wird unabhängig von der Laufzeit ein digitales Protokoll angelegt. Maschinen der Serie X melden Störungen automatisch. Maschine E besitzt ein digitales Protokoll und gehört nicht zur Serie X.",
    claim: "Maschine E hat mehr als 10.000 Betriebsstunden.",
    answer: "unbestimmt",
    reasoning: "Das Protokoll kann aus einer wöchentlichen Wartung, aus einer Störung oder aus einem nicht genannten Grund stammen. Dass E nicht zur Serie X gehört, schließt eine Störung ebenfalls nicht aus. Die Betriebsstunden sind nicht bestimmbar."
  },
  {
    category: "Produktion",
    scenario: "Alle Exportgeräte werden versiegelt. Versiegelte Geräte mit Lithiumakku tragen ein Gefahrgutetikett. Kein Gerät ohne Gefahrgutetikett wird per Luftfracht verschickt, sofern es einen Lithiumakku besitzt. Gerät F wird per Luftfracht verschickt, besitzt einen Lithiumakku und ist nicht versiegelt.",
    claim: "Gerät F ist ein Exportgerät.",
    answer: "falsch",
    reasoning: "Jedes Exportgerät wäre versiegelt. F ist ausdrücklich nicht versiegelt und kann deshalb kein Exportgerät sein. Luftfracht und Lithiumakku erzwingen zwar ein Gefahrgutetikett, ändern daran aber nichts."
  },
  {
    category: "Logistik",
    scenario: "Pakete über 25 Kilogramm werden entweder auf Palette oder als Sperrgut transportiert. Sperrgut wird nur mit Zusatzversicherung angenommen. Palettenware erhält stets einen Barcode. Kein Paket ohne Barcode und ohne Zusatzversicherung wiegt mehr als 25 Kilogramm. Paket G hat weder Barcode noch Zusatzversicherung.",
    claim: "Paket G wiegt höchstens 25 Kilogramm.",
    answer: "richtig",
    reasoning: "Die letzte Regel erfasst genau Pakete, denen beides fehlt. Da G weder Barcode noch Zusatzversicherung hat, kann sein Gewicht nicht über 25 Kilogramm liegen."
  },
  {
    category: "Logistik",
    scenario: "Alle Expresssendungen werden am selben Tag sortiert. Sendungen mit Zollinhalt werden erst nach Freigabe weitergeleitet. Jede am selben Tag sortierte und freigegebene Sendung erreicht das Nachtlager. Keine beschädigte Sendung erreicht das Nachtlager. Sendung H wurde am selben Tag sortiert, erreichte das Nachtlager aber nicht.",
    claim: "Sendung H war beschädigt.",
    answer: "unbestimmt",
    reasoning: "Beschädigung verhindert das Nachtlager, doch aus dem Nichterreichen folgt nicht zwingend eine Beschädigung. H könnte etwa keine Freigabe erhalten haben. Auch ob H Express- oder Zollsendung war, bleibt offen."
  },
  {
    category: "Logistik",
    scenario: "Jeder Kühltransport wird permanent überwacht. Nur überwachte Transporte können ein Temperaturzertifikat erhalten. Transporte mit Zertifikat und unbeschädigtem Siegel werden sofort entladen. Kein sofort entladener Transport kommt in die Nachkontrolle. Transport J hat ein Zertifikat und kam in die Nachkontrolle.",
    claim: "Transport J wurde sofort entladen.",
    answer: "falsch",
    reasoning: "Kein sofort entladener Transport kommt in die Nachkontrolle. Da J in die Nachkontrolle kam, folgt per Kontraposition, dass J nicht sofort entladen wurde. Das Zertifikat allein reicht ohne Information über das Siegel ohnehin nicht zur sofortigen Entladung."
  },
  {
    category: "Bildung",
    scenario: "Zur mündlichen Prüfung wird nur zugelassen, wer die Hausarbeit bestanden hat. Wer Hausarbeit und Klausur besteht, erhält automatisch eine Gesamtnote. Ohne Gesamtnote wird kein Zertifikat ausgestellt. Einzelne Gasthörende erhalten trotz fehlender Klausur kein Zertifikat. Pia wurde zur mündlichen Prüfung zugelassen und besitzt ein Zertifikat.",
    claim: "Pia hat die Hausarbeit bestanden und besitzt eine Gesamtnote.",
    answer: "richtig",
    reasoning: "Die Zulassung zur mündlichen Prüfung setzt die bestandene Hausarbeit voraus. Das Zertifikat kann nur bei vorhandener Gesamtnote ausgestellt werden. Damit folgen beide Aussagen unabhängig voneinander."
  },
  {
    category: "Bildung",
    scenario: "Alle Vertiefungskurse setzen Modul A voraus. Modul A oder eine anerkannte Ersatzleistung berechtigen zur Klausur. Wer die Klausur mit mindestens 80 Punkten besteht, darf das Forschungsseminar besuchen. Kein Gaststudierender besucht einen Vertiefungskurs. Robin darf die Klausur schreiben und ist kein Gaststudierender.",
    claim: "Robin hat Modul A absolviert.",
    answer: "unbestimmt",
    reasoning: "Die Klausurberechtigung kann durch Modul A oder durch eine Ersatzleistung entstehen. Dass Robin kein Gaststudierender ist, erzwingt keinen Vertiefungskurs und damit ebenfalls nicht Modul A."
  },
  {
    category: "Bildung",
    scenario: "Jede Dissertation mit empirischem Teil benötigt ein Ethikvotum. Arbeiten mit Patientendaten haben stets einen empirischen Teil. Ohne Datenschutzfreigabe dürfen Patientendaten nicht ausgewertet werden. Dissertation K wertet Patientendaten aus und hat eine Datenschutzfreigabe.",
    claim: "Dissertation K hat keinen empirischen Teil und benötigt kein Ethikvotum.",
    answer: "falsch",
    reasoning: "Arbeiten mit Patientendaten haben ausdrücklich immer einen empirischen Teil. Weil K solche Daten auswertet, ist dieser Teil vorhanden; damit benötigt K außerdem ein Ethikvotum. Beide Teile der Aussage sind falsch."
  },
  {
    category: "Finanzen",
    scenario: "Überweisungen ab 20.000 Euro benötigen eine zweite Freigabe. Auslandsüberweisungen benötigen zusätzlich einen Herkunftsnachweis. Keine Zahlung ohne alle erforderlichen Freigaben wird ausgeführt. Zahlung L wurde ausgeführt, besitzt keinen Herkunftsnachweis und hat nur eine Freigabe.",
    claim: "Zahlung L liegt unter 20.000 Euro und ist keine Auslandsüberweisung.",
    answer: "richtig",
    reasoning: "Mit nur einer Freigabe kann eine ausgeführte Zahlung nicht mindestens 20.000 Euro betragen. Ohne Herkunftsnachweis kann eine ausgeführte Zahlung außerdem keine Auslandsüberweisung sein. Beide Schlüsse verwenden die Ausführung als Ausschluss widersprechender Fälle."
  },
  {
    category: "Finanzen",
    scenario: "Jeder Firmenkredit über 100.000 Euro verlangt zwei Sicherheiten. Kredite mit zwei Sicherheiten erhalten meist, aber nicht immer, einen Vorzugszins. Kein Kredit mit negativer Bonitätsprüfung erhält einen Vorzugszins. Kredit M hat zwei Sicherheiten, aber keinen Vorzugszins; seine Bonitätsprüfung war nicht negativ.",
    claim: "Kredit M ist ein Firmenkredit über 100.000 Euro.",
    answer: "unbestimmt",
    reasoning: "Zwei Sicherheiten sind für große Firmenkredite notwendig, können aber auch bei anderen Krediten vorkommen. Der fehlende Vorzugszins ist ausdrücklich trotz zweier Sicherheiten möglich. Art und Höhe des Kredits bleiben offen."
  },
  {
    category: "Finanzen",
    scenario: "Alle Rechnungen über 8.000 Euro werden von der Revision geprüft. Rechnungen der Kategorie R werden nur nach einer solchen Prüfung bezahlt. Keine von der Revision beanstandete Rechnung wird bezahlt. Rechnung N gehört zur Kategorie R, wurde bezahlt und nicht beanstandet.",
    claim: "Rechnung N wurde nicht von der Revision geprüft.",
    answer: "falsch",
    reasoning: "Als bezahlte Rechnung der Kategorie R muss N von der Revision geprüft worden sein. Die Behauptung, es habe keine Prüfung gegeben, widerspricht damit einer notwendigen Zahlungsbedingung."
  },
  {
    category: "IT-Sicherheit",
    scenario: "Jeder administrative Zugang erfordert Mehrfaktorauthentifizierung. Externe Konten erhalten nur dann administrative Rechte, wenn zusätzlich eine zeitliche Befristung besteht. Kein unbefristetes externes Konto nutzt Mehrfaktorauthentifizierung. Konto P ist extern und unbefristet.",
    claim: "Konto P besitzt keine administrativen Rechte.",
    answer: "richtig",
    reasoning: "Ein externes Administrationskonto müsste befristet sein und Mehrfaktorauthentifizierung nutzen. P ist unbefristet und nutzt nach der letzten Regel zudem keine Mehrfaktorauthentifizierung. Administrative Rechte sind daher ausgeschlossen."
  },
  {
    category: "IT-Sicherheit",
    scenario: "Verschlüsselte Datensätze dürfen extern gespeichert werden, wenn sie pseudonymisiert sind. Personenbezogene Datensätze werden nur nach Freigabe pseudonymisiert. Keine nicht freigegebene Datei wird automatisch synchronisiert. Datei Q wird extern gespeichert, ist verschlüsselt und wurde freigegeben.",
    claim: "Datei Q ist pseudonymisiert und personenbezogen.",
    answer: "unbestimmt",
    reasoning: "Die erste Regel sagt, wann externe Speicherung erlaubt ist, aber nicht, dass jede tatsächlich extern gespeicherte Datei pseudonymisiert sein muss. Eine Freigabe beweist außerdem weder Personenbezug noch Pseudonymisierung. Beide Merkmale bleiben offen."
  },
  {
    category: "IT-Sicherheit",
    scenario: "Alle kritischen Server werden täglich gesichert. Eine tägliche Sicherung wird nur bei erfolgreicher Integritätsprüfung archiviert. Kein nicht archiviertes Backup gilt als wiederherstellbar. Server R ist kritisch; sein heutiges Backup wurde nicht archiviert.",
    claim: "Das heutige Backup von Server R ist wiederherstellbar.",
    answer: "falsch",
    reasoning: "Der kritische Server wird zwar täglich gesichert. Das konkrete Backup wurde aber nicht archiviert, und nicht archivierte Backups gelten ausdrücklich nicht als wiederherstellbar."
  },
  {
    category: "Medizinische Logik",
    scenario: "Patienten mit positivem Test A erhalten Test B. Ist auch Test B positiv, wird eine Isolation angeordnet. Eine Isolation wird nur aufgehoben, wenn Test C negativ ist und keine Symptome vorliegen. Bei Patientin S wurde die Isolation aufgehoben; Test A war zuvor positiv.",
    claim: "Bei S war Test C negativ und sie hatte zum Zeitpunkt der Aufhebung keine Symptome.",
    answer: "richtig",
    reasoning: "Die Formulierung „nur wenn“ macht den negativen Test C und die Symptomfreiheit zu notwendigen Bedingungen der Aufhebung. Der frühere Test A ist für diesen Schluss nicht erforderlich."
  },
  {
    category: "Medizinische Logik",
    scenario: "Jede Probe mit erhöhtem Marker X wird erneut analysiert. Nur erneut analysierte Proben können an das Speziallabor gehen. Proben mit Marker Y gehen unabhängig von X ebenfalls an das Speziallabor. Probe T wurde erneut analysiert, ging aber nicht an das Speziallabor.",
    claim: "Probe T hatte einen erhöhten Marker X.",
    answer: "unbestimmt",
    reasoning: "Ein erhöhter Marker X würde die erneute Analyse erklären. Die Analyse kann jedoch auch aus anderen Gründen erfolgen. Dass T nicht an das Speziallabor ging, erlaubt keinen Rückschluss auf X."
  },
  {
    category: "Medizinische Logik",
    scenario: "Alle Wirkstoffe der Klasse C werden über die Leber abgebaut. Bei eingeschränkter Leberfunktion wird die Dosis jedes über die Leber abgebauten Wirkstoffs reduziert. Keine reduzierte Dosis überschreitet 50 Milligramm. Medikament U gehört zur Klasse C; bei einer Person mit eingeschränkter Leberfunktion wurden 70 Milligramm verordnet.",
    claim: "Die Dosis von Medikament U wurde vorschriftsgemäß reduziert.",
    answer: "falsch",
    reasoning: "U wird als Klasse-C-Wirkstoff über die Leber abgebaut und müsste bei eingeschränkter Leberfunktion reduziert werden. Eine reduzierte Dosis dürfte höchstens 50 Milligramm betragen; 70 Milligramm können daher nicht die vorgeschriebene reduzierte Dosis sein."
  },
  {
    category: "Verkehr",
    scenario: "Alle Schnellzüge passieren Knoten A. Züge, die Knoten A nach 18 Uhr passieren, halten zusätzlich in B. Kein Zug mit Halt in B erreicht C vor 19 Uhr. Zug V erreicht C um 18:50 Uhr und ist ein Schnellzug.",
    claim: "Zug V passiert Knoten A spätestens um 18 Uhr.",
    answer: "richtig",
    reasoning: "Als Schnellzug passiert V den Knoten A. Wäre dies nach 18 Uhr, müsste V in B halten und könnte C nicht vor 19 Uhr erreichen. Da V C um 18:50 Uhr erreicht, kann die Passage nicht nach 18 Uhr erfolgt sein."
  },
  {
    category: "Verkehr",
    scenario: "Fahrzeuge über 3,5 Tonnen dürfen die Brücke nur mit Sondergenehmigung nutzen. Elektrofahrzeuge unterliegen dort keinem Nachtfahrverbot. Lieferfahrzeuge mit Sondergenehmigung fahren entweder vor 6 Uhr oder nach 20 Uhr. Fahrzeug W nutzte die Brücke um 5:30 Uhr mit Sondergenehmigung.",
    claim: "Fahrzeug W ist ein Lieferfahrzeug über 3,5 Tonnen.",
    answer: "unbestimmt",
    reasoning: "Zeit und Genehmigung passen zu einem Lieferfahrzeug, beweisen es aber nicht. Auch leichtere oder andersartige Fahrzeuge können eine Sondergenehmigung besitzen. Das Gewicht folgt ebenfalls nicht aus dem Besitz der Genehmigung."
  },
  {
    category: "Verkehr",
    scenario: "Jeder Flug mit mehr als 200 Passagieren nutzt Terminal 3. Internationale Flüge aus Terminal 3 werden am Satellitengate abgefertigt. Kein Flug am Satellitengate startet vor 7 Uhr. Flug X ist international, befördert 230 Passagiere und startet um 7:15 Uhr.",
    claim: "Flug X wird nicht am Satellitengate abgefertigt.",
    answer: "falsch",
    reasoning: "Mit 230 Passagieren nutzt X Terminal 3. Da X außerdem international ist, folgt daraus die Abfertigung am Satellitengate. Die verneinende Aussage ist daher falsch; die Startzeit von 7:15 Uhr ist mit dem Gate vereinbar."
  },
  {
    category: "Forschung",
    scenario: "Alle Studien mit Minderjährigen benötigen Zustimmung der Eltern. Interventionsstudien benötigen zusätzlich ein Ethikvotum. Nur Studien mit Ethikvotum dürfen randomisieren. Studie Y randomisiert und untersucht Minderjährige.",
    claim: "Studie Y besitzt ein Ethikvotum und die Zustimmung der Eltern.",
    answer: "richtig",
    reasoning: "Randomisierung ist nur mit Ethikvotum zulässig. Die Teilnahme Minderjähriger setzt unabhängig davon die Zustimmung der Eltern voraus. Beide Voraussetzungen folgen direkt aus verschiedenen Regeln."
  },
  {
    category: "Forschung",
    scenario: "Datensätze mit mehr als 10.000 Fällen werden auf Server A verarbeitet. Vertrauliche Datensätze dürfen Server A nur verschlüsselt erreichen. Jeder verschlüsselte Datensatz wird protokolliert. Datensatz Z wurde protokolliert und auf Server A verarbeitet.",
    claim: "Datensatz Z ist vertraulich und enthält mehr als 10.000 Fälle.",
    answer: "unbestimmt",
    reasoning: "Verarbeitung auf Server A beweist nicht die Fallzahl, da nur die Richtung von großen Datensätzen zu Server A festgelegt ist. Protokollierung beweist ebenso wenig Verschlüsselung oder Vertraulichkeit. Beide Teile der Aussage bleiben ungesichert."
  },
  {
    category: "Forschung",
    scenario: "Jede Veröffentlichung mit drei oder mehr Instituten nennt ein Konsortium. Veröffentlichungen mit Konsortium durchlaufen eine juristische Prüfung. Keine ungeprüfte Konsortialveröffentlichung wird freigegeben. Beitrag A nennt ein Konsortium und wurde freigegeben.",
    claim: "Beitrag A wurde nicht juristisch geprüft.",
    answer: "falsch",
    reasoning: "Jede Veröffentlichung mit Konsortium durchläuft eine juristische Prüfung. Da A ein Konsortium nennt, muss die Prüfung erfolgt sein. Die Freigabe bestätigt zusätzlich, dass A nicht ungeprüft geblieben sein kann."
  },
  {
    category: "Veranstaltungen",
    scenario: "Veranstaltungen mit mehr als 300 Gästen benötigen Sicherheitsdienst und Sanitätsteam. Bei Alkoholausschank ist unabhängig von der Gästezahl ein Sicherheitsdienst nötig. Ohne Sanitätsteam endet jede Veranstaltung spätestens um 22 Uhr. Veranstaltung B hat 250 Gäste, schenkt Alkohol aus und endet um 23 Uhr.",
    claim: "Veranstaltung B hat einen Sicherheitsdienst und ein Sanitätsteam.",
    answer: "richtig",
    reasoning: "Der Alkoholausschank erzwingt den Sicherheitsdienst. Da B nach 22 Uhr endet, kann sie nach der Kontraposition der Zeitregel nicht ohne Sanitätsteam stattfinden. Somit sind beide Dienste erforderlich."
  },
  {
    category: "Veranstaltungen",
    scenario: "Jede Fachmesse belegt mindestens zwei Hallen. Nur Veranstaltungen mit Ausstellerversicherung dürfen Halle 4 nutzen. Veranstaltungen in Halle 4 oder 5 benötigen einen Brandschutzbeauftragten. Messe C belegt zwei Hallen und hat einen Brandschutzbeauftragten.",
    claim: "Messe C nutzt Halle 4 oder Halle 5.",
    answer: "unbestimmt",
    reasoning: "Die Nutzung von Halle 4 oder 5 macht einen Brandschutzbeauftragten nötig. Umgekehrt kann ein solcher Beauftragter auch bei anderen Hallen eingesetzt werden. Zwei belegte Hallen bestimmen deren Nummern nicht."
  },
  {
    category: "Veranstaltungen",
    scenario: "Alle Abendvorstellungen beginnen nach 18 Uhr. Vorstellungen nach 20 Uhr verlangen einen Nachtzuschlag. Kein Termin mit Nachtzuschlag ist für Schulklassen buchbar. Vorstellung D beginnt um 20:30 Uhr.",
    claim: "Für Vorstellung D fällt kein Nachtzuschlag an und sie ist für Schulklassen buchbar.",
    answer: "falsch",
    reasoning: "Der Beginn nach 20 Uhr erzwingt den Nachtzuschlag. Ein Termin mit diesem Zuschlag ist außerdem nicht für Schulklassen buchbar. Damit sind beide Teile der Aussage falsch."
  },
  {
    category: "Handel",
    scenario: "Alle importierten Uhren tragen eine Zollnummer. Luxusuhren werden nur mit Echtheitszertifikat verkauft. Jede Uhr mit Zollnummer und Echtheitszertifikat wird im Hochsicherheitslager verwahrt. Uhr E ist importiert und eine verkaufte Luxusuhr.",
    claim: "Uhr E wird im Hochsicherheitslager verwahrt.",
    answer: "richtig",
    reasoning: "Als Importware besitzt E eine Zollnummer. Als verkaufte Luxusuhr benötigt sie ein Echtheitszertifikat. Das Zusammentreffen beider Merkmale führt zur Verwahrung im Hochsicherheitslager."
  },
  {
    category: "Handel",
    scenario: "Produkte mit Bio-Siegel enthalten keine synthetischen Farbstoffe. Alle Produkte der Linie Natur sind vegan. Vegane Produkte können, müssen aber kein Bio-Siegel tragen. Produkt F ist vegan und enthält keine synthetischen Farbstoffe.",
    claim: "Produkt F gehört zur Linie Natur und trägt ein Bio-Siegel.",
    answer: "unbestimmt",
    reasoning: "Vegan bedeutet nicht zwingend Linie Natur, und der Verzicht auf Farbstoffe bedeutet nicht zwingend Bio-Siegel. Beide Regeln werden in der Aussage unzulässig umgekehrt; über beide Merkmale bleibt die Information offen."
  },
  {
    category: "Handel",
    scenario: "Jeder Artikel im Sonderverkauf ist von Gutscheinen ausgeschlossen. Premiumkunden erhalten auf alle nicht ausgeschlossenen Artikel zehn Prozent Rabatt. Kein bereits reduzierter Artikel erhält einen weiteren Rabatt. Artikel G ist im Sonderverkauf und bereits reduziert.",
    claim: "Artikel G ist für Gutscheine zugelassen und erhält bei einem Premiumkunden weiteren Rabatt.",
    answer: "falsch",
    reasoning: "Der Sonderverkauf schließt Gutscheine aus. Weil G außerdem bereits reduziert ist, darf kein weiterer Rabatt gewährt werden. Beide Teilbehauptungen widersprechen ausdrücklichen Regeln."
  },
  {
    category: "Energie",
    scenario: "Anlagen über 100 Kilowatt benötigen einen Netzstabilitätstest. Jede Anlage mit bestandenem Test darf einspeisen, sofern ein Zähler installiert ist. Nur Anlagen mit Genehmigung oder bestandenem Test speisen ein. Anlage H speist ein, hat keine Genehmigung, aber einen installierten Zähler.",
    claim: "Anlage H hat einen Netzstabilitätstest bestanden.",
    answer: "richtig",
    reasoning: "Eine einspeisende Anlage benötigt nach der Nur-wenn-Regel eine Genehmigung oder einen bestandenen Test. Da H keine Genehmigung hat, muss die andere Alternative gelten: Der Netzstabilitätstest wurde bestanden."
  },
  {
    category: "Energie",
    scenario: "Alle Gebäude der Effizienzklasse A haben Dreifachverglasung. Gebäude mit Wärmepumpe oder Solarthermie verbrauchen weniger als 80 Kilowattstunden je Quadratmeter. Kein unsaniertes Gebäude hat Dreifachverglasung. Gebäude J verbraucht 70 Kilowattstunden und ist saniert.",
    claim: "Gebäude J gehört zur Effizienzklasse A und besitzt eine Wärmepumpe oder Solarthermie.",
    answer: "unbestimmt",
    reasoning: "Niedriger Verbrauch beweist keine der genannten Techniken, und eine Sanierung beweist weder Dreifachverglasung noch Effizienzklasse A. Die Aussage kehrt mehrere nur einseitige Regeln um."
  },
  {
    category: "Energie",
    scenario: "Windräder im Schutzkorridor werden nachts abgeschaltet. Nur Anlagen mit Fledermaussensor dürfen bei geringer Aktivität weiterlaufen. Keine Anlage ohne Sensor läuft nachts im Schutzkorridor. Anlage K liegt im Schutzkorridor und hat keinen Sensor.",
    claim: "Anlage K durfte wegen geringer Fledermausaktivität weiterlaufen.",
    answer: "falsch",
    reasoning: "Die Ausnahme für geringe Aktivität ist nur für Anlagen mit Fledermaussensor verfügbar. K hat keinen Sensor und darf nach der ausdrücklichen Regel nachts im Schutzkorridor nicht weiterlaufen."
  },
  {
    category: "Recht und Verwaltung",
    scenario: "Anträge über 50.000 Euro werden juristisch geprüft. Bei öffentlicher Förderung ist zusätzlich eine Vergabeprüfung erforderlich. Kein Antrag mit ausstehender Pflichtprüfung wird bewilligt. Antrag L wurde bewilligt, umfasst 60.000 Euro und betrifft öffentliche Förderung.",
    claim: "Bei Antrag L sind sowohl die juristische Prüfung als auch die Vergabeprüfung abgeschlossen.",
    answer: "richtig",
    reasoning: "Die Höhe macht die juristische Prüfung, die öffentliche Förderung die Vergabeprüfung verpflichtend. Da L bewilligt wurde und kein Antrag mit ausstehender Pflichtprüfung bewilligt wird, müssen beide abgeschlossen sein."
  },
  {
    category: "Recht und Verwaltung",
    scenario: "Alle befristeten Genehmigungen werden jährlich überprüft. Genehmigungen für Gefahrstoffe werden halbjährlich überprüft. Jede halbjährliche Überprüfung umfasst auch eine Dokumentenprüfung. Genehmigung M wurde in diesem Jahr zweimal überprüft; beide Male wurden Dokumente geprüft.",
    claim: "Genehmigung M betrifft Gefahrstoffe und ist nicht befristet.",
    answer: "unbestimmt",
    reasoning: "Zwei Prüfungen mit Dokumentenkontrolle passen zu Gefahrstoffen, beweisen sie aber nicht. Ebenso schließt eine halbjährliche oder häufigere Prüfung eine Befristung nicht aus. Beide Merkmale sind offen."
  },
  {
    category: "Recht und Verwaltung",
    scenario: "Nur registrierte Vereine dürfen Förderanträge stellen. Vereine mit mehr als 500 Mitgliedern müssen einen geprüften Jahresabschluss beilegen. Kein Antrag ohne alle Pflichtanlagen wird bearbeitet. Verein N hat 700 Mitglieder und möchte einen Förderantrag stellen.",
    claim: "Für Verein N war kein geprüfter Jahresabschluss erforderlich.",
    answer: "falsch",
    reasoning: "Mit 700 Mitgliedern überschreitet N die Grenze von 500 und muss dem Antrag einen geprüften Jahresabschluss beilegen. Die behauptete Ausnahme besteht nicht."
  },
  {
    category: "Versicherung",
    scenario: "Schäden über 10.000 Euro begutachtet eine externe Person. Bei Verdacht auf Vorsatz wird die Auszahlung bis zum Abschluss der Prüfung gesperrt. Kein gesperrter Fall wird vor Prüfungsabschluss ausgezahlt. Fall P wurde vor Prüfungsabschluss ausgezahlt und betrifft 15.000 Euro.",
    claim: "Fall P wurde extern begutachtet und stand nicht unter einer Auszahlungssperre.",
    answer: "richtig",
    reasoning: "Die Schadenshöhe erzwingt das externe Gutachten. Eine Auszahlung vor Prüfungsabschluss wäre bei einer Sperre ausgeschlossen; aus der erfolgten frühen Auszahlung folgt daher, dass keine solche Sperre bestand."
  },
  {
    category: "Versicherung",
    scenario: "Jede Vollkaskopolice deckt Vandalismus. Policen mit Auslandsschutz enthalten einen Pannendienst. Kein Basistarif enthält sowohl Vandalismusdeckung als auch Pannendienst. Police Q deckt Vandalismus und enthält einen Pannendienst.",
    claim: "Police Q ist eine Vollkaskopolice mit Auslandsschutz.",
    answer: "unbestimmt",
    reasoning: "Vollkasko führt zur Vandalismusdeckung und Auslandsschutz zum Pannendienst. Die vorhandenen Leistungen erlauben aber nicht die Umkehrung dieser Regeln. Sicher ist nur, dass Q kein Basistarif ist."
  },
  {
    category: "Versicherung",
    scenario: "Alle gewerblichen Risiken werden jährlich neu bewertet. Risiken mit hoher Schadensquote erhalten entweder einen Zuschlag oder werden gekündigt. Kein gekündigter Vertrag wird im Folgejahr verlängert. Vertrag R hat eine hohe Schadensquote und erhielt keinen Zuschlag.",
    claim: "Vertrag R wurde im Folgejahr verlängert.",
    answer: "falsch",
    reasoning: "Bei hoher Schadensquote muss Zuschlag oder Kündigung folgen. Da R keinen Zuschlag erhielt, wurde er gekündigt. Ein gekündigter Vertrag wird nicht im Folgejahr verlängert, also ist die Aussage falsch."
  },
  {
    category: "Landwirtschaft",
    scenario: "Alle Felder im Wasserschutzgebiet werden ohne Pestizid P bewirtschaftet. Biobetriebe verwenden weder P noch Dünger D. Felder ohne P und D erhalten eine Umweltprämie, sofern die Bodenanalyse aktuell ist. Feld S gehört zu einem Biobetrieb und hat eine aktuelle Bodenanalyse.",
    claim: "Feld S erhält eine Umweltprämie.",
    answer: "richtig",
    reasoning: "Der Biobetrieb schließt sowohl P als auch D aus. Zusammen mit der aktuellen Bodenanalyse sind damit alle genannten Bedingungen für die Umweltprämie erfüllt."
  },
  {
    category: "Landwirtschaft",
    scenario: "Gewächshäuser mit Tropfbewässerung verbrauchen weniger als 1.000 Liter täglich. Betriebe mit Regenwasserspeicher dürfen bei Trockenheit zusätzlich bewässern. Keine Anlage mit defektem Sensor nutzt die automatische Bewässerung. Gewächshaus T verbraucht 900 Liter und bewässert automatisch.",
    claim: "Gewächshaus T hat Tropfbewässerung, einen intakten Sensor und einen Regenwasserspeicher.",
    answer: "unbestimmt",
    reasoning: "Die automatische Bewässerung schließt nur einen defekten Sensor aus; sie beweist keinen bestimmten Sensortyp. Der geringe Verbrauch beweist keine Tropfbewässerung, und über Trockenheit oder Regenwasserspeicher ist nichts gesagt."
  },
  {
    category: "Landwirtschaft",
    scenario: "Tiere mit unvollständigem Impfstatus dürfen nicht auf die Gemeinschaftsweide. Neu zugekaufte Tiere gelten bis zur Kontrolle als unvollständig geimpft. Kein Tier ohne Ohrmarke wird kontrolliert. Tier U wurde neu zugekauft und hat keine Ohrmarke.",
    claim: "Tier U hat einen vollständigen Impfstatus.",
    answer: "falsch",
    reasoning: "Als neu zugekauftes Tier gilt U bis zur Kontrolle als unvollständig geimpft. Ohne Ohrmarke kann es nicht kontrolliert worden sein. Daher gilt sein Impfstatus weiterhin als unvollständig."
  },
  {
    category: "Sicherheit",
    scenario: "Alle zugelassenen Personen im Hochsicherheitsbereich tragen Ausweis und Schutzkleidung. Externe Personen dürfen den Bereich nur begleitet betreten. Niemand ohne dokumentierte Unterweisung darf Begleitperson sein. Vera ist extern, trägt keine Schutzkleidung und hat keine dokumentierte Unterweisung.",
    claim: "Vera ist weder eine berechtigt anwesende externe Person noch regulär für den Hochsicherheitsbereich zugelassen.",
    answer: "richtig",
    reasoning: "Als externe Person ohne Schutzkleidung kann Vera nicht regelkonform als zugelassener Gast im Bereich anwesend sein. Wegen der fehlenden dokumentierten Unterweisung darf sie auch keine Begleitperson sein."
  },
  {
    category: "Organisation",
    scenario: "Jede strategische Entscheidung wird im Vorstand protokolliert. Entscheidungen mit Auswirkungen auf Personal benötigen zusätzlich die Zustimmung des Betriebsrats. Nur einstimmig protokollierte Entscheidungen werden sofort umgesetzt. Entscheidung W wurde sofort umgesetzt und hatte keine Zustimmung des Betriebsrats.",
    claim: "Entscheidung W war strategisch, wurde einstimmig protokolliert und hatte keine Auswirkungen auf Personal.",
    answer: "unbestimmt",
    reasoning: "Die sofortige Umsetzung legt nach der Nur-wenn-Regel eine einstimmige Protokollierung nahe. Fehlende Betriebsratszustimmung schließt bei regelkonformem Vorgehen Personalauswirkungen aus. Ob die Entscheidung strategisch war, folgt jedoch aus keinem Merkmal; deshalb ist die gesamte zusammengesetzte Aussage unbestimmt."
  }
];

const state = {
  order: [...questions.keys()],
  index: 0,
  duration: 90,
  remaining: 90,
  timerId: null,
  answers: Array(questions.length).fill(null)
};

const $ = (selector) => document.querySelector(selector);
const timer = $("#timer");
const answerButtons = [...document.querySelectorAll("[data-answer]")];

function currentQuestionIndex() { return state.order[state.index]; }
function currentQuestion() { return questions[currentQuestionIndex()]; }

function formatTime(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function stopTimer() {
  clearInterval(state.timerId);
  state.timerId = null;
}

function startTimer() {
  stopTimer();
  if (state.answers[currentQuestionIndex()]) return;
  state.remaining = state.duration;
  timer.style.color = "";
  if (state.duration === 0) {
    state.remaining = null;
    timer.textContent = "∞";
    return;
  }
  timer.textContent = formatTime(state.remaining);
  state.timerId = setInterval(() => {
    state.remaining -= 1;
    timer.textContent = formatTime(state.remaining);
    timer.style.color = state.remaining <= 10 ? "#b00020" : "";
    if (state.remaining <= 0) {
      stopTimer();
      recordAnswer(null, true);
    }
  }, 1000);
}

function renderQuestion() {
  stopTimer();
  $("#logicIntro").hidden = true;
  $("#shuffleButton").hidden = false;
  $("#statsButton").hidden = false;
  $("#questionView").hidden = false;
  $("#resultsView").hidden = true;
  const question = currentQuestion();
  const saved = state.answers[currentQuestionIndex()];
  $("#category").textContent = question.category;
  $("#scenario").textContent = question.scenario;
  $("#claim").textContent = question.claim;
  $("#progressText").textContent = `${state.index + 1} / ${questions.length}`;
  $("#progressBar").style.width = `${((state.index + 1) / questions.length) * 100}%`;
  $("#previousButton").disabled = state.index === 0;
  $("#nextButton").textContent = state.index === questions.length - 1 ? "Auswertung" : "Weiter";
  answerButtons.forEach(button => {
    button.disabled = Boolean(saved);
    button.className = "";
  });
  $("#feedback").hidden = !saved;
  if (saved) {
    showFeedback(saved);
    timer.textContent = saved.timeout ? "00:00" : saved.timeLeft === null ? "∞" : formatTime(saved.timeLeft);
  } else {
    startTimer();
  }
}

function recordAnswer(value, timeout = false) {
  if (state.answers[currentQuestionIndex()]) return;
  stopTimer();
  const question = currentQuestion();
  state.answers[currentQuestionIndex()] = {
    value,
    timeout,
    correct: value === question.answer,
    timeLeft: state.remaining
  };
  showFeedback(state.answers[currentQuestionIndex()]);
}

function showFeedback(saved) {
  const question = currentQuestion();
  const feedback = $("#feedback");
  feedback.hidden = false;
  feedback.className = `feedback ${saved.timeout ? "timeout" : saved.correct ? "" : "wrong"}`;
  answerButtons.forEach(button => {
    button.disabled = true;
    if (button.dataset.answer === question.answer) button.classList.add("correct");
    if (saved.value === button.dataset.answer && !saved.correct) button.classList.add("incorrect");
  });
  $("#feedbackHeading").textContent = saved.timeout
    ? `Zeit abgelaufen. Richtige Antwort: ${question.answer}`
    : saved.correct
      ? "Richtig"
      : `Nicht richtig. Richtige Antwort: ${question.answer}`;
  $("#reasoning").textContent = question.reasoning;
}

function showResults() {
  stopTimer();
  const completed = state.answers.filter(Boolean);
  const correct = completed.filter(answer => answer.correct).length;
  const wrong = completed.length - correct;
  const open = questions.length - completed.length;
  const percent = completed.length ? Math.round((correct / completed.length) * 100) : 0;
  $("#questionView").hidden = true;
  $("#resultsView").hidden = false;
  $("#scoreValue").textContent = `${percent}%`;
  $("#scoreSummary").textContent = `${correct} von ${completed.length} beantworteten Aufgaben richtig.`;
  $("#correctCount").textContent = correct;
  $("#wrongCount").textContent = wrong;
  $("#openCount").textContent = open;
  $("#scoreRing").style.borderColor = percent >= 70 ? "#16865b" : "#e32636";
}

function shuffle() {
  for (let i = state.order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.order[i], state.order[j]] = [state.order[j], state.order[i]];
  }
  state.index = 0;
  state.answers.fill(null);
  renderQuestion();
}

const speedState = {
  duration: 23,
  difficulty: "medium",
  remaining: 23,
  timerId: null,
  countdownId: null,
  round: 0,
  maxRounds: 50,
  correct: 0,
  wrong: 0,
  responseTimes: [],
  current: null,
  itemStartedAt: 0,
  running: false
};

let activeMode = "logic";

function randomInt(max) {
  return Math.floor(Math.random() * max);
}

function shuffled(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function evaluateExpression(symbols, operators, mapping) {
  const terms = [mapping[symbols[0] - 1]];
  const signs = [];
  operators.forEach((operator, index) => {
    const nextValue = mapping[symbols[index + 1] - 1];
    if (operator === "×") terms[terms.length - 1] *= nextValue;
    else {
      signs.push(operator);
      terms.push(nextValue);
    }
  });
  return terms.slice(1).reduce((result, term, index) => (
    signs[index] === "+" ? result + term : result - term
  ), terms[0]);
}

function makeExpression(mapping, count, difficulty) {
  const symbols = shuffled([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const usedSymbols = symbols.slice(0, count);
  const operators = [];
  for (let i = 0; i < count - 1; i += 1) {
    const multiplicationAllowed = count === 2 || (difficulty === "expert" && i === 0);
    const choices = multiplicationAllowed ? ["+", "+", "−", "−", "×"] : ["+", "−"];
    operators.push(choices[randomInt(choices.length)]);
  }
  const tokens = [];
  usedSymbols.forEach((symbol, index) => {
    if (index > 0) tokens.push(operators[index - 1]);
    tokens.push(symbol);
  });
  return { tokens, value: evaluateExpression(usedSymbols, operators, mapping) };
}

function createSpeedQuestion() {
  const mapping = shuffled([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const countsByDifficulty = {
    easy: [1, 1],
    medium: [2, 2],
    hard: Math.random() < 0.5 ? [2, 3] : [3, 2],
    expert: [3, 3]
  };
  const [leftCount, rightCount] = countsByDifficulty[speedState.difficulty];
  let left = makeExpression(mapping, leftCount, speedState.difficulty);
  let right = makeExpression(mapping, rightCount, speedState.difficulty);
  while (left.value === right.value) {
    right = makeExpression(mapping, rightCount, speedState.difficulty);
  }
  const target = Math.random() < 0.5 ? "größeren" : "kleineren";
  const correctSide = target === "größeren"
    ? (left.value > right.value ? "left" : "right")
    : (left.value < right.value ? "left" : "right");
  return { mapping, left, right, target, correctSide };
}

function symbolElement(symbolId) {
  const symbol = document.createElement("span");
  symbol.className = `symbol shape-${symbolId}`;
  symbol.setAttribute("aria-hidden", "true");
  return symbol;
}

function renderExpression(container, expression) {
  container.replaceChildren();
  expression.tokens.forEach(token => {
    if (typeof token === "number") {
      container.append(symbolElement(token));
      return;
    }
    const text = document.createElement("span");
    text.className = token === "(" || token === ")" ? "parenthesis" : "operator";
    text.textContent = token;
    container.append(text);
  });
}

function renderSymbolKey(mapping) {
  const key = $("#symbolKey");
  key.replaceChildren();
  mapping.forEach((number, index) => {
    const item = document.createElement("div");
    item.className = "key-item";
    item.append(symbolElement(index + 1));
    const label = document.createElement("span");
    label.textContent = number;
    item.append(label);
    key.append(item);
  });
}

function renderSpeedQuestion() {
  speedState.current = createSpeedQuestion();
  speedState.itemStartedAt = performance.now();
  $("#speedPrompt").innerHTML = `Wählen Sie bitte den <strong>${speedState.current.target}</strong> Wert.`;
  renderExpression($("#leftExpression"), speedState.current.left);
  renderExpression($("#rightExpression"), speedState.current.right);
  renderSymbolKey(speedState.current.mapping);
  $("#progressText").textContent = `${speedState.round + 1} / ${speedState.maxRounds}`;
  $("#progressBar").style.width = `${(speedState.round / speedState.maxRounds) * 100}%`;
}

function getSpeedRoundLimit(duration) {
  return duration === 23 ? 6 : 50;
}

function stopSpeedTimer() {
  clearInterval(speedState.timerId);
  speedState.timerId = null;
}

function stopSpeedCountdown() {
  clearInterval(speedState.countdownId);
  speedState.countdownId = null;
  $("#speedCountdown").hidden = true;
}

function beginSpeedTrainingRound() {
  stopSpeedTimer();
  stopSpeedCountdown();
  speedState.running = true;
  timer.style.color = "";
  if (speedState.duration === 0) {
    timer.textContent = "∞";
  } else {
    timer.textContent = formatTime(speedState.remaining);
    const startedAt = performance.now();
    speedState.timerId = setInterval(() => {
      const elapsed = (performance.now() - startedAt) / 1000;
      speedState.remaining = Math.max(0, speedState.duration - elapsed);
      timer.textContent = formatTime(Math.ceil(speedState.remaining));
      timer.style.color = speedState.remaining <= 5 ? "#b00020" : "";
      if (speedState.remaining <= 0) finishSpeedTraining();
    }, 100);
  }
  renderSpeedQuestion();
}

function startSpeedTraining() {
  stopTimer();
  stopSpeedTimer();
  stopSpeedCountdown();
  speedState.duration = Number($("#speedDurationSelect").value);
  speedState.difficulty = $("#speedDifficultySelect").value;
  speedState.maxRounds = getSpeedRoundLimit(speedState.duration);
  speedState.remaining = speedState.duration;
  speedState.round = 0;
  speedState.correct = 0;
  speedState.wrong = 0;
  speedState.responseTimes = [];
  speedState.running = false;
  speedState.current = null;
  $("#speedIntro").hidden = true;
  $("#speedResults").hidden = true;
  $("#speedGame").hidden = false;
  $("#speedCountdown").hidden = false;
  $("#speedCountdownValue").textContent = "5";
  $("#progressText").textContent = `0 / ${speedState.maxRounds}`;
  $("#progressBar").style.width = "0%";
  timer.style.color = "";
  timer.textContent = "00:05";
  $("#speedPrompt").textContent = "Bereit machen. Die Runde startet gleich.";
  $("#leftExpression").replaceChildren();
  $("#rightExpression").replaceChildren();
  $("#symbolKey").replaceChildren();
  let countdown = 5;
  speedState.countdownId = setInterval(() => {
    countdown -= 1;
    if (countdown <= 0) {
      beginSpeedTrainingRound();
      return;
    }
    $("#speedCountdownValue").textContent = String(countdown);
    timer.textContent = `00:0${countdown}`;
  }, 1000);
}

function selectSpeedSide(side) {
  if (!speedState.running || !speedState.current) return;
  speedState.responseTimes.push((performance.now() - speedState.itemStartedAt) / 1000);
  if (side === speedState.current.correctSide) speedState.correct += 1;
  else speedState.wrong += 1;
  speedState.round += 1;
  if (speedState.round >= speedState.maxRounds) {
    finishSpeedTraining();
    return;
  }
  renderSpeedQuestion();
}

function finishSpeedTraining() {
  if (!speedState.running) return;
  speedState.running = false;
  stopSpeedTimer();
  stopSpeedCountdown();
  $("#speedGame").hidden = true;
  $("#speedResults").hidden = false;
  const answered = speedState.correct + speedState.wrong;
  const percent = answered ? Math.round((speedState.correct / answered) * 100) : 0;
  const average = speedState.responseTimes.length
    ? speedState.responseTimes.reduce((sum, time) => sum + time, 0) / speedState.responseTimes.length
    : 0;
  timer.textContent = speedState.duration === 0 ? "∞" : "00:00";
  $("#progressText").textContent = `${answered} gelöst`;
  $("#progressBar").style.width = `${Math.min(100, (answered / speedState.maxRounds) * 100)}%`;
  $("#speedScoreValue").textContent = `${percent}%`;
  $("#speedScoreSummary").textContent = `${speedState.correct} von ${answered} Aufgaben richtig gelöst.`;
  $("#speedCorrectCount").textContent = speedState.correct;
  $("#speedWrongCount").textContent = speedState.wrong;
  $("#speedAverageTime").textContent = `${average.toFixed(1).replace(".", ",")} s`;
  $("#speedScoreRing").style.borderColor = percent >= 80 ? "#16865b" : "#e32636";
}

function setMode(mode) {
  activeMode = mode;
  stopTimer();
  stopSpeedTimer();
  stopSpeedCountdown();
  speedState.running = false;
  $("#logicModeButton").classList.toggle("active", mode === "logic");
  $("#speedModeButton").classList.toggle("active", mode === "speed");
  $("#logicToolbar").hidden = mode !== "logic";
  $("#logicIntro").hidden = true;
  $("#questionView").hidden = true;
  $("#resultsView").hidden = true;
  $("#speedIntro").hidden = true;
  $("#speedGame").hidden = true;
  $("#speedResults").hidden = true;
  timer.style.color = "";
  if (mode === "logic") {
    $("#shuffleButton").hidden = true;
    $("#statsButton").hidden = true;
    timer.textContent = "--:--";
    $("#progressText").textContent = `0 / ${questions.length}`;
    $("#progressBar").style.width = "0%";
    $("#logicIntro").hidden = false;
    return;
  }
  timer.textContent = "--:--";
  $("#progressText").textContent = `0 / ${speedState.maxRounds}`;
  $("#progressBar").style.width = "0%";
  $("#speedIntro").hidden = false;
}

answerButtons.forEach(button => button.addEventListener("click", () => recordAnswer(button.dataset.answer)));
$("#durationSelect").addEventListener("change", event => {
  state.duration = Number(event.target.value);
  if (activeMode === "logic" && !$("#questionView").hidden && !state.answers[currentQuestionIndex()]) startTimer();
});
$("#shuffleButton").addEventListener("click", shuffle);
$("#statsButton").addEventListener("click", showResults);
$("#previousButton").addEventListener("click", () => { if (state.index > 0) { state.index -= 1; renderQuestion(); } });
$("#nextButton").addEventListener("click", () => {
  if (state.index < questions.length - 1) { state.index += 1; renderQuestion(); }
  else showResults();
});
$("#continueButton").addEventListener("click", renderQuestion);
$("#restartButton").addEventListener("click", () => setMode("logic"));
$("#startLogicButton").addEventListener("click", () => {
  state.index = 0;
  state.answers.fill(null);
  renderQuestion();
});
$("#logicModeButton").addEventListener("click", () => setMode("logic"));
$("#speedModeButton").addEventListener("click", () => setMode("speed"));
$("#speedDurationSelect").addEventListener("change", event => {
  speedState.maxRounds = getSpeedRoundLimit(Number(event.target.value));
  if (activeMode === "speed" && !$("#speedIntro").hidden) {
    $("#progressText").textContent = `0 / ${speedState.maxRounds}`;
    $("#progressBar").style.width = "0%";
  }
});
$("#startSpeedButton").addEventListener("click", startSpeedTraining);
$("#restartSpeedButton").addEventListener("click", startSpeedTraining);
$("#speedIntroButton").addEventListener("click", () => setMode("speed"));
$("#leftExpression").addEventListener("click", () => selectSpeedSide("left"));
$("#rightExpression").addEventListener("click", () => selectSpeedSide("right"));
$("#touchLeftButton").addEventListener("click", () => selectSpeedSide("left"));
$("#touchRightButton").addEventListener("click", () => selectSpeedSide("right"));
document.addEventListener("keydown", event => {
  if (activeMode !== "speed" || !speedState.running) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    selectSpeedSide("left");
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    selectSpeedSide("right");
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}

setMode("logic");
