---
publishedAt: 2026-10-23
updatedAt: 2026-12-06
title: "Shopify Rechnung erstellen: Vorlage anlegen, drucken und an Kunden senden"
seoTitle: "Shopify Rechnung erstellen: Vorlage, PDF, Versand an Kunden"
date: 23. Oktober 2026
readingTime: 6 Min
excerpt: "Shopify Rechnung erstellen: Vorlage im Admin anlegen, Rechnung drucken oder als PDF speichern, an Kunden senden. Was automatisch geht und was der Steuerberater klärt."
image: /og/projects/orska-rituals.jpg
topic: build
tags:
  - Shopify
  - Rechnung
  - Lieferschein
  - Bestellungen
---

Eine Shopify Rechnung erstellen Sie direkt im Admin, ohne App: Sie legen unter **Settings** > **Shipping and delivery** eine Rechnungsvorlage an und drucken die Rechnung danach aus der Bestellung oder speichern sie als PDF. Einen automatischen Versand dieser Rechnung an den Kunden beschreibt die Shopify-Hilfe nicht.

## Vorab eine Einordnung

Alle Angaben stammen aus der Shopify-Hilfe, Stand Dezember 2026. Menüs und Funktionen ändern sich, prüfen Sie deshalb Ihren Admin. Dieser Text ist **keine Steuer- oder Rechtsberatung**. Welche Angaben eine Rechnung enthalten muss, wie Rechnungsnummern vergeben werden und wie lange Sie Belege aufbewahren, klären Sie mit Ihrem Steuerberater.

## Shopify Rechnung erstellen: die Schritte

Laut Hilfe kommen Ihre Bestelldokumente aus Dokumentvorlagen, die Sie im Admin verwalten. Eine App brauchen Sie dafür nicht.

1. **Vorlage anlegen.** **Settings** > **Shipping and delivery**, Abschnitt **Documents**, dann **Create document** > **Invoice**. Die neue Vorlage startet mit der Standardrechnung von Shopify.
2. **Vorlage anpassen.** Im Code-Editor ändern Sie HTML, CSS und Liquid, zum Beispiel Logo oder Formulierungen.
3. **Vorschau prüfen.** **Preview** zeigt die Vorlage an einer Ihrer Bestellungen. Danach **Save**.
4. **Rechnung drucken.** Bestellung öffnen, **More actions**, im Bereich **Print** auf **Print multiple documents**, Rechnung auswählen, Papierformat wählen, **Continue to print**.
5. **Drucken oder speichern.** Im Druckfenster drucken Sie das Dokument oder speichern es.

Entwurfsbestellungen lassen sich nicht drucken. Sie müssen erst abgeschlossen und zu einer normalen Bestellung werden.

## Mehrere Rechnungen auf einmal

Auf der Seite **Orders** wählen Sie mehrere Bestellungen aus und klicken auf **Print** > **Print multiple documents**. Die Hilfe nennt dazu diese Punkte:

- **Menge:** bis zu 1.500 Dokumente pro Druckvorgang.
- **Papierformat:** A4, Letter oder 4 × 6 für Etikettendrucker.
- **Zwei pro Blatt:** auf A4 und Letter lassen sich zwei Dokumente auf ein Blatt drucken.
- **Collate:** hält die Dokumente einer Bestellung zusammen, etwa Lieferschein und Rechnung hintereinander.
- **Pop-ups:** Die Dokumente öffnen sich in einem neuen Browser-Tab. Blockiert der Browser Pop-ups, wird nichts gedruckt.
- **Rechte:** Mitarbeiter brauchen die Berechtigung **Manage order information**. Mehr dazu unter [Mitarbeiterkonten und Berechtigungen](/de/blog/shopify-mitarbeiterkonten-berechtigungen).

Soll eine Vorlage beim Drucken schon ausgewählt sein, aktivieren Sie in der Vorlage **Preselect when printing multiple documents**.

## Rechnung an Kunden senden: was Shopify dazu sagt

Die Hilfeseiten zu Bestelldokumenten beschreiben das Drucken und Speichern. Einen automatischen Versand der gedruckten Rechnung per E-Mail beschreiben sie nicht.

Daneben gibt es im Admin die Funktion **Send invoice**. Sie gehört zu Entwurfsbestellungen: Der Kunde erhält eine E-Mail mit einem Link zum Checkout, gibt dort seine Zahlungsdaten ein und bezahlt. Laut Hilfe lässt sich eine solche Rechnung auch für Bestellungen mit dem Status **Payment pending** senden. Das ist ein Weg, eine Zahlung einzuholen. Das Dokument aus Ihrer Rechnungsvorlage ist etwas anderes.

Nach einer normalen Bestellung erhält der Kunde die Bestellbestätigung per E-Mail. Wie Sie diese anpassen, steht unter [E-Mail-Benachrichtigungen anpassen](/de/blog/shopify-email-benachrichtigungen). Ob die Bestellbestätigung als Rechnung genügt, ist eine Frage für Ihren Steuerberater.

## Lieferschein, Pick-Liste und Bestellseite

Neben der Rechnung kennt die Hilfe drei weitere Vorlagentypen und einen einfachen Ausdruck:

- **Lieferschein (Packing slip):** liegt im Paket und listet die Artikel der Lieferung. Jede Lieferung einer Bestellung bekommt einen eigenen Lieferschein. **Print packing slips** druckt nur Ihre Standardvorlage für Lieferscheine.
- **Pick-Liste:** fasst die Artikel zusammen, die Sie für Ihre Bestellungen aus dem Lager holen. Sie stellen sie über Optionen ein, nicht über Code.
- **Leere Vorlage (Blank template):** für eigene Dokumenttypen.
- **Bestellseite:** **More actions** > **Print order page** druckt die Bestellung samt Kommentaren aus dem Verlauf (Timeline). Die Hilfe beschreibt das als Kopie für Ihre eigenen Unterlagen.

Mehrere Vorlagen je Typ sind möglich, zum Beispiel ein Lieferschein für Großhandelsbestellungen und einer für Endkunden.

## Die Order-Printer-Apps: keine neue Installation mehr

Die Apps **Shopify Order Printer** und die ältere **Order Printer** (legacy) lassen sich laut Hilfe nicht mehr neu installieren. Ist eine der Apps in Ihrem Shop schon installiert, können Sie sie weiter nutzen. Wer sie deinstalliert, kann sie nicht wieder installieren.

Rechnungsvorlagen und leere Vorlagen im Admin verwenden laut Hilfe dieselben Liquid-Variablen und Filter wie die App Shopify Order Printer.

## Vorlage anpassen: was die Hilfe einschränkt

- Jede Vorlage darf bis zu 135.000 Zeichen lang sein.
- Gedruckt werden nur Bilder und Schriften, die in Shopify liegen, etwa Produktbilder und Dateien aus **Files**. Bilder und Schriften von anderen Websites, zum Beispiel Google Fonts, erscheinen im Druck nicht.
- Skripte laufen beim Drucken nicht. Ein Barcode aus einer Skript-Bibliothek fehlt dann im Dokument.
- Die Vorschau kann fremde Bilder und Schriften noch anzeigen. Die Hilfe rät deshalb zu einem Testdruck.
- Für aufwendige Anpassungen verweist die Hilfe auf externe Designer und Entwickler.

## Was Shopify hier nicht erklärt

Die Hilfeseiten zum Drucken sagen **nichts** dazu,

- ob ein so erzeugtes Dokument den steuerlichen Anforderungen an eine Rechnung in Deutschland genügt,
- ob es eine automatische, fortlaufende Rechnungsnummer gibt,
- ob die Rechnung nach jeder Bestellung automatisch erstellt und versendet wird.

Klären Sie diese Punkte vorher mit Ihrem Steuerberater. Reichen die Standardwege nicht aus, kommen ein spezialisiertes Rechnungsprogramm oder eine App in Frage.

## Vor dem Einsatz: eine Checkliste

1. Wer stellt die Rechnung aus: Shopify-Vorlage, App oder externes Programm? Mit dem Steuerberater abgestimmt?
2. Sind Firmenname, Anschrift, E-Mail und Steuerangaben im Shop hinterlegt? (Siehe [Shopify-Richtlinien und Rechtstexte](/de/blog/shopify-rechtstexte-richtlinien).)
3. Vorschau an einer echten Bestellung geprüft, auch mit Rabatt, Versandkosten und mehreren Artikeln?
4. Testdruck gemacht? Logo und Schrift liegen in Shopify?
5. Mehrsprachiger Shop: Sind die Dokumente in der Sprache Ihrer Kunden lesbar?
6. Wer druckt? Berechtigungen der Mitarbeiter geprüft?
7. Lieferschein im Paket und Versandprozess abgestimmt? (Siehe [Versand einrichten](/de/blog/shopify-versand-einrichten).)
8. Alte Vorlagen vor einer Änderung kopiert?

## Wann ein Entwickler hilft

Für den ersten Ausdruck und kleine Textänderungen brauchen Sie keinen. Hilfe lohnt sich bei komplexeren Vorlagen:

- eigene Felder aus der Bestellung,
- Varianten für Großhandel und Endkunden (siehe [Shopify B2B](/de/blog/shopify-b2b-wholesale)),
- Layout für mehrseitige Rechnungen,
- Umzug der Vorlagen aus einer Order-Printer-App in den Admin.

Solche Vorlagen können Sie auch einzeln vergeben, zum Beispiel an mich als [Shopify-Freelancer](/de/services/shopify-freelancer).

Wie Anpassungen wartbar bleiben, steht in [Shopify-Theme anpassen lassen](/de/blog/shopify-theme-customization). Vorlagen gehören danach in die laufende Pflege, siehe [Shopify Wartung](/de/blog/shopify-wartung-betreuung).

## Häufige Fragen

**Wie erstelle ich eine Rechnung in Shopify?** Vorlage unter **Settings** > **Shipping and delivery** > **Documents** anlegen, dann die Bestellung öffnen und über **More actions** > **Print multiple documents** die Rechnung drucken oder speichern.

**Erstellt Shopify Rechnungen automatisch?** Die Hilfe beschreibt, dass Sie Rechnungen aus Ihren Bestellungen drucken, einzeln oder für mehrere Bestellungen zusammen. Eine automatische Erstellung nach jeder Bestellung beschreibt sie auf diesen Seiten nicht.

**Kann Shopify eine Rechnung automatisch an den Kunden versenden?** Die Hilfeseiten zum Drucken sagen dazu nichts. Automatisch kommt die Bestellbestätigung. **Send invoice** bei Entwurfsbestellungen schickt einen Link zum Bezahlen.

**Brauche ich eine App, um Rechnungen zu erstellen?** Laut Hilfe nicht: Vorlagen und Druck sind im Admin enthalten. Die Order-Printer-Apps lassen sich nicht mehr neu installieren.

**Kann ich Rechnungen als PDF speichern?** Laut Hilfe drucken oder speichern Sie die Dokumente im Druckfenster. Die Auswahl „Als PDF speichern“ kommt vom Druckdialog Ihres Browsers.

**Reicht die gedruckte Bestellseite als Rechnung?** Laut Hilfe ist sie eine Kopie für Ihre eigenen Unterlagen. Für Rechnungen gibt es die Rechnungsvorlage.

**Wie viele Rechnungen kann ich auf einmal drucken?** Bis zu 1.500 Dokumente pro Druckvorgang.

**Was kostet eine individuelle Rechnungsvorlage?** Das hängt von den Anforderungen ab. Beträge nenne ich hier nicht.

## Wie steht es um Ihren Shop?

Schicken Sie mir die Adresse Ihres Shops für den [kostenlosen Shop-Check](#contact). Ich prüfe nur öffentlich sichtbare Daten, ohne Zugang zu Ihrem Konto, und sage Ihnen, was auffällt. Steuerlich prüft das nichts. Für Vorlagen und laufende Änderungen gibt es die [Shopify-Betreuung](/de/services/shopify-betreuung).

**Weiterlesen:** [Shopify Steuern und MwSt. einrichten](/de/blog/shopify-steuern-mwst-einrichten) · [Shopify E-Mail-Benachrichtigungen anpassen](/de/blog/shopify-email-benachrichtigungen)

*[Kiril Karatitsyn](/de/about), Shopify-Entwickler in Deutschland*
