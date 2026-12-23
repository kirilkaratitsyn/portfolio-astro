---
publishedAt: 2026-12-02
title: "Shopify Menü und Navigation einrichten: Hauptmenü, Footer, Dropdown und typische Fehler"
seoTitle: "Shopify Menü einrichten: Navigation und Dropdown"
date: 2. Dezember 2026
readingTime: 6 Min
excerpt: "Shopify Menü einrichten: welche Menüs es gibt, wie Sie Einträge hinzufügen, Dropdown-Menüs bauen und warum Änderungen manchmal nicht im Shop erscheinen. Mit Checkliste und häufigen Fragen."
image: /og/projects/reserve-kava.jpg
topic: build
tags:
  - Shopify
  - Navigation
  - Menü
  - Theme
---

Das Menü Ihres Shopify-Shops bearbeiten Sie im Admin unter **Content > Menus**. Dort legen Sie fest, welche Links im Header, im Footer und im Kundenkonto stehen. Welches Menü an welcher Stelle erscheint, stellen Sie im Theme ein. Dieser Artikel erklärt, wie die Menüs zusammenhängen, wie Sie Einträge und Dropdowns anlegen und woran es liegt, wenn eine Änderung im Shop nicht auftaucht. Quelle ist die Shopify-Hilfe, Stand Dezember 2026. Menüpunkte heißen dort englisch, ich nenne sie so.

## Welche Menüs ein Shop hat

Ein neuer Shop hat laut Hilfe zwei Standardmenüs, die auf jeder Seite erscheinen:

- **Main menu (Hauptmenü).** Meist als Leiste im Header oder als Liste in einer Seitenleiste. Standardeinträge: **Home**, **Catalog** (alle Produkte) und **Contact**.
- **Footer menu.** Meist im Fußbereich. Standardeintrag: **Search**.

Haben Sie [Kundenkonten](/de/blog/shopify-kundenkonten-einrichten) aktiv, gibt es zusätzlich ein **Customer account main menu**. Es erscheint im Shop und überall, wo der Kundenkonto-Header verwendet wird.

Weitere Menüs, etwa eines für eine Zusatzleiste, lassen sich je nach Theme über die Einstellungen der **Header**-Sektion anlegen. Bietet das Theme das nicht, braucht es Code im Theme. Wie ein Menü aussieht, entscheidet das Theme: Dieselben Einträge können in einem anderen Theme anders dargestellt werden.

## Einträge hinzufügen, ändern und sortieren

Unter **Content > Menus** öffnen Sie ein Menü und klicken **Add menu item**. Sie vergeben ein **Label**, also den Text, den Besucher sehen, und wählen ein Ziel im Feld **Link**. Laut Hilfe sind diese Ziele möglich: Startseite, Suche, Kollektionen, Produkte, Seiten, Blogs und Blogbeiträge, Richtlinien, Kundenkonto-Seiten (Bestellungen, Profil, Einstellungen, Apps), externe Seiten und E-Mail-Links im Format `mailto:`.

Worauf Sie achten sollten:

- **Ziel zuerst anlegen.** In den meisten Fällen muss die Seite oder Kollektion existieren, bevor Sie darauf verlinken können. Eine Kollektion legen Sie zuerst an, wie in [Shopify Kollektionen und Filter](/de/blog/shopify-kollektionen-filter) beschrieben.
- **Ziel auswählen, nicht einfügen.** Die Hilfe warnt: Wer die URL ändert oder statt einer Auswahl eine URL einfügt, kann die Verbindung zum Eintrag lösen, und es entsteht ein 404. Bei externen Adressen warten Sie, bis das Dropdown das Ziel anzeigt, und wählen es aus. Nur Enter drücken oder direkt speichern fügt den Link nicht ein.
- **Gelöschtes Ziel, gelöschter Eintrag.** Löschen Sie eine Kollektion, Seite oder ein Produkt, das im Menü steht, verschwindet der Menüeintrag mit. Das ist die häufigste Erklärung dafür, dass ein Link plötzlich fehlt.
- **Reihenfolge.** Die Einträge erscheinen im Shop in der Reihenfolge der Liste. Sie ziehen sie am Griff (⠿) an die neue Position.
- **Speichern nicht vergessen.** Jede Aktion zählt als Änderung. Nach 200 Änderungen sind weitere Aktionen gesperrt, bis Sie speichern. Speichern setzt den Zähler zurück.
- **Externe Links.** Links auf Webseiten, die Shopify als betrügerisch erkannt hat, blockiert der Linkschutz. Für einige andere Seiten fragt Shopify die Besucher vor dem Verlassen. Vertrauenswürdige Domains tragen Sie unter **Online Store > Preferences** bei **Trusted domains** ein.

Hängen im Menü Rechtstexte, finden Sie den Eintragstyp **Policies**. Wie die Texte entstehen, steht in [Shopify Richtlinien und Rechtstexte](/de/blog/shopify-rechtstexte-richtlinien).

## Dropdown-Menüs bauen

Ein Dropdown entsteht durch Verschachteln: Sie ziehen Einträge unter einen Kopfeintrag. Der Kopfeintrag steht im Hauptmenü, die untergeordneten Einträge klappen darunter auf. Laut Hilfe sind bis zu zwei Ebenen unter dem Kopfeintrag möglich, insgesamt also drei Ebenen. Alle Themes zeigen verschachtelte Einträge als Dropdown im Hauptmenü, einige auch an anderen Stellen.

Praktisch:

1. Wählen Sie im Hauptmenü einen Eintrag als Kopf oder legen Sie einen neuen an. Soll er auf keine Seite führen, tragen Sie im Feld **Link** ein `#` ein.
2. Fügen Sie die Einträge hinzu, die aufklappen sollen, und ziehen Sie sie am Griff unter den Kopfeintrag.
3. Speichern Sie das Menü und testen Sie es am Desktop und am Handy.

Die Hilfe nennt außerdem Regeln, die sich im Alltag lohnen:

- **Dropdowns im Footer: erst testen.** Die Hilfe sagt an einer Stelle, Footer-Menüs zeigten nur Einträge der obersten Ebene, an anderer Stelle beschreibt sie Dropdowns im Footer über Kopfeinträge mit `#`. Prüfen Sie das in Ihrem Theme, statt sich auf eine der beiden Aussagen zu verlassen.
- **Sieben oder weniger Einträge in der obersten Ebene**, damit das Menü nicht überladen wirkt.
- **Sprechende Beschriftungen**, etwa „Shop nach Kategorie“ für einen Kopfeintrag mit `#` und „Sommerkleider“ für einen Eintrag darunter.
- **Kopfeinträge sind oft Schaltflächen.** In den meisten Themes öffnet ein Kopfeintrag mit Untermenü das Dropdown, statt eine Seite zu laden. Das ist laut Hilfe Absicht, weil Screenreader so die Struktur erkennen. Soll es eine Übersichtsseite wie „Alle Produkte“ geben, setzen Sie sie als ersten Eintrag in das Dropdown.
- **Grenzen.** Ein Menü kann bis zu 10.000 Einträge haben, ein Shop bis zu 1.000 Menüs. Einträge mit Unterpunkten zählen jeweils extra.

## Wenn das Menü nicht stimmt

Die Hilfe listet typische Ursachen. Meine Reihenfolge zum Prüfen, die Gründe stammen aus der Hilfe:

1. **Änderung erscheint nicht im Shop.** Prüfen Sie, ob das Theme in den Sektionen **Header** und **Footer** das Menü verwendet, das Sie bearbeiten. Dann, ob eine **Menü-App** (zum Beispiel eine „Mega Menu“-App) installiert ist: Solche Apps legen ihr eigenes Menü an und ignorieren das Menü im Admin.
2. **Dropdown wird nicht angezeigt.** Sind die Einträge ganz unter den Kopfeintrag gezogen und eingerückt? Unterstützt das Theme so viele Ebenen? Alle Online-Store-2.0-Themes unterstützen laut Hilfe mehrere Ebenen, ältere Themes teils nicht.
3. **Fehler „Menu cannot contain nested menus“.** Das betrifft laut Hilfe meist Shops, die vor 2018 angelegt wurden. Hier hilft der Shopify-Support.
4. **Falsches Untermenü.** Verlinken mehrere Navigationspunkte auf dieselbe Seite, etwa die Startseite, kann das Theme das falsche Untermenü zeigen. Jeder Bereich sollte ein eigenes Ziel haben.
5. **Mobil führt der Kopfeintrag auf eine Seite.** Dann steht im Feld **Link** nicht `#`.
6. **Eigener Code im Theme.** Ein Rollback des Theme-Codes zeigt, ob eigener Code den Konflikt verursacht. Wie Sie Änderungen sicher testen, steht in [Shopify Theme anpassen lassen](/de/blog/shopify-theme-customization).

## Eine Struktur, die Kunden finden

Wie viele Einträge sinnvoll sind, hängt vom Sortiment ab. Die Hilfe gibt als Beispiel, dass bei vielen Produkten Kollektionen als Dropdown unter einem Kopfeintrag gebündelt werden. Aus der Praxis, als meine Empfehlung und nicht aus der Hilfe:

- Bilden Sie im Hauptmenü die Fragen ab, mit denen Kunden kommen: Was gibt es, wo ist die Hilfe, wer sind Sie. Interne Begriffe aus Ihrem Lager helfen Kunden nicht.
- Legen Sie zuerst die Kollektionen an, dann das Menü. Das Menü spiegelt die Kollektionen, nicht umgekehrt.
- Das Hauptmenü ist kein Archiv. Seltene Seiten gehören in den Footer.
- Prüfen Sie nach jedem Umbau das Menü am Handy. Dort entscheidet sich, ob ein Dropdown benutzbar ist.
- Das Menü hilft auch Suchmaschinen, Ihre wichtigen Seiten zu finden. Ob Ihr Shop dort gefunden wird, behandelt [Shopify-Shop wird bei Google nicht gefunden](/de/blog/shopify-shop-bei-google-nicht-gefunden).

## Checkliste

1. Welches Menü verwendet das Theme im **Header** und im **Footer**?
2. Gibt es eine Menü-App, die das Menü aus dem Admin ersetzt?
3. Stehen höchstens sieben Einträge in der obersten Ebene?
4. Haben Kopfeinträge mit Untermenü im Feld **Link** ein `#`?
5. Gibt es für Übersichtsseiten einen ersten Eintrag im Dropdown?
6. Sind alle Ziele per Auswahl eingetragen, nicht als eingefügte URL?
7. Menü am Desktop und am Handy getestet?
8. Nach dem Löschen von Seiten oder Kollektionen geprüft, ob Einträge fehlen?

## Wie ich es handhabe

Der [kostenlose Shop-Check](#contact) läuft nur über öffentlich sichtbare Daten. Menüs sehe ich dabei so, wie Besucher sie sehen: Header und Footer am Desktop und am Handy, Dropdowns, Links, die ins Leere führen. Das Menü im Admin sehe ich dabei nicht. Wenn ein Menü Umbau am Theme braucht, etwa eine zusätzliche Menüleiste oder ein Dropdown, das mobil nicht funktioniert, ist das ein Fall für die [Shopify Theme-Anpassung und das Redesign](/de/services/shopify-redesign). Geht es nur um eine einzelne Korrektur am Menü, können Sie mich als [Shopify-Freelancer](/de/services/shopify-freelancer) beauftragen.

## Häufige Fragen

**Wo ändere ich das Menü in Shopify?** Im Admin unter **Content > Menus**. Welches Menü im Header und Footer angezeigt wird, stellen Sie in den Theme-Einstellungen ein.

**Wie baue ich ein Dropdown-Menü in Shopify?** Ziehen Sie Einträge im Menü unter einen Kopfeintrag und speichern Sie. Soll der Kopfeintrag keine Seite öffnen, tragen Sie im Feld **Link** ein `#` ein. Bis zu zwei Ebenen unter dem Kopfeintrag sind laut Hilfe möglich.

**Warum erscheint meine Menüänderung nicht im Shop?** Häufige Gründe: Das Theme verwendet ein anderes Menü als das, das Sie bearbeiten, eine Menü-App ersetzt das Menü, oder Sie haben nicht gespeichert. Prüfen Sie die Sektionen **Header** und **Footer** im Theme.

**Wie viele Menüpunkte sind sinnvoll?** Die Shopify-Hilfe empfiehlt höchstens sieben Einträge in der obersten Ebene. Ein Menü kann technisch bis zu 10.000 Einträge haben.

**Ein Menüeintrag ist verschwunden. Was ist passiert?** Wahrscheinlich wurde das verlinkte Produkt, die Kollektion oder die Seite gelöscht. Mit dem Ziel löscht Shopify auch den Menüeintrag.

## Ein Menü, das Besucher zum Ziel führt

Schicken Sie mir die Adresse Ihres Shops für den [kostenlosen Shop-Check](#contact): Ich sehe mir an, wie Besucher in Ihrem Shop navigieren, und sage Ihnen, was ich ändern würde. Größere Umbauten am Theme gehören zur [Shopify Theme-Anpassung und zum Redesign](/de/services/shopify-redesign).

**Weiterlesen:** [Shopify Kollektionen und Filter](/de/blog/shopify-kollektionen-filter) · [Shopify Kundenkonten einrichten](/de/blog/shopify-kundenkonten-einrichten) · [Shopify Theme anpassen lassen](/de/blog/shopify-theme-customization)

*[Kiril Karatitsyn](/de/about), Shopify-Entwickler in Deutschland*
