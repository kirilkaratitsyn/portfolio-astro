---
publishedAt: 2026-11-30
title: "Shopify Analytics und Berichte verstehen: Dashboard, Sitzungen, Conversion Rate und warum Zahlen abweichen"
seoTitle: "Shopify Analytics und Berichte: Zahlen richtig lesen"
date: 30. November 2026
readingTime: 7 Min
excerpt: "Shopify Analytics verstehen: was das Dashboard zeigt, wie Sitzungen, Besucher und Conversion Rate gezählt werden, welche Berichte sich im Alltag lohnen und warum die Zahlen von Google Analytics abweichen."
image: /og/projects/marinepatches.jpg
topic: build
tags:
  - Shopify
  - Analytics
  - Berichte
  - Conversion Rate
---

Shopify Analytics finden Sie im Admin unter **Analytics**: Das Dashboard zeigt Umsatz, Sitzungen und Bestellungen auf einen Blick, unter **Analytics > Reports** liegen die Berichte mit den Details. Die Hauptfunktionen gibt es laut Shopify-Hilfe in jedem Tarif. Welche Berichte Sie darüber hinaus sehen, hängt vom Tarif ab. Dieser Artikel erklärt, wie Shopify die wichtigsten Zahlen zählt, welche Berichte sich im Alltag lohnen und warum die Werte selten zu Google Analytics passen. Quelle ist die Shopify-Hilfe, Stand November 2026. Menüs und Berichte heißen dort englisch, ich nenne sie so.

## Das Dashboard: was Sie dort sehen

Die Seite **Analytics** besteht aus Karten, je eine pro Kennzahl, zum Beispiel **Net sales by channel** oder **Sessions by device type**. Laut Hilfe sind die Daten beim Öffnen etwa eine Minute alt. Ein Klick auf den Titel einer Karte öffnet den passenden Bericht.

Oben stehen drei Menüs:

- **Zeitraum.** Beim Öffnen zeigt das Dashboard die letzten 90 Tage. Sie wählen feste Zeiträume (etwa einen Monat) oder rollierende (etwa **Last 7 days**).
- **Vergleich.** Zum Beispiel mit dem Zeitraum davor oder mit dem Vorjahr. Ohne Vergleich sagt eine einzelne Zahl wenig.
- **Währung.** Die Karten lassen sich in einer anderen Währung anzeigen. Umgerechnet wird laut Hilfe mit dem Kurs vom Tag der Transaktion.

Die Karten können Sie hinzufügen, entfernen, verschieben und in Abschnitte gliedern. Das Dashboard zeigt nur, was zu Ihren Vertriebskanälen passt: Ohne Online-Shop-Kanal gibt es keine Sitzungsdaten, ohne Point of Sale keine Kassenzahlen.

Zwei Zusätze:

- **Insights.** Automatische Hinweise auf Trends bei Umsatz, Sitzungen und Versand, oben auf dem Dashboard. Laut Hilfe gibt es sie nur für Shops, die über die letzten sechs Monate im Schnitt mindestens zehn Bestellungen pro Woche hatten. Es sind höchstens fünf am Tag, und sie verfallen nach 24 Stunden.
- **Targets.** Sie setzen ein Ziel für eine Kennzahl und einen Zeitraum, zum Beispiel eine Zahl an Bestellungen für ein Quartal. Eine Anzeige zeigt den Fortschritt. Möglich sind laut Hilfe nur feste Werte, keine Wachstumsraten.

## Sitzungen, Besucher und Conversion Rate: wie Shopify zählt

Diese drei Begriffe werden am häufigsten verwechselt.

- **Sitzung (Session):** ein Besuch in Ihrem Online-Shop. Eine Sitzung endet laut Hilfe nach 30 Minuten ohne Aktivität.
- **Besucher (Visitor):** ein Gerät, erkannt über ein Cookie. Derselbe Besucher kann mehrere Sitzungen haben. Deshalb ist die Zahl der Sitzungen meist höher als die der Besucher.
- **Conversion Rate:** der Anteil der Sitzungen, die mit einem Kauf enden.

Das Beispiel aus der Hilfe: Jemand sieht sich 20 Minuten Produkte an und kommt zwei Stunden später für zehn Minuten wieder. Das sind zwei Sitzungen und ein Besucher.

Der Bericht **Conversion rate breakdown** zeigt den Weg als Trichter mit vier Stufen: alle Sitzungen, Sitzungen mit Produkt im Warenkorb, Sitzungen, die den Checkout erreicht haben, und Sitzungen mit abgeschlossenem Kauf. Jede Stufe wird laut Hilfe durch die Gesamtzahl der Sitzungen geteilt. So sehen Sie, an welcher Stelle die meisten Besucher aussteigen. Was Sie gegen Abbrüche im Checkout tun können, steht in [Shopify abgebrochene Checkouts](/de/blog/shopify-abgebrochene-checkouts).

Ihre eigenen Besuche zählen mit. Wenn Sie den Shop ansehen wollen, ohne eine Sitzung zu erzeugen, öffnen Sie ihn laut Hilfe am Desktop über **View store** im Admin. Jeder andere Weg am Desktop und jeder Aufruf aus der Shopify-App zählt als Sitzung.

## Umsatz: Gross sales, Net sales, Total sales

In den Verkaufsberichten stehen drei Umsatzzahlen. Die Hilfe definiert sie so:

- **Gross sales:** Produktpreis mal Menge, vor Steuern, Versand, Rabatten und Rücknahmen. Offene, stornierte und unbezahlte Bestellungen sind enthalten, Testbestellungen nicht.
- **Net sales:** Gross sales minus Rabatte minus Rücknahmen.
- **Total sales:** Net sales plus Steuern, Zölle, Versandkosten und Gebühren.

Total sales ist am Tag der Bestellung positiv und am Tag einer Rücknahme negativ. Liegen Bestellung und Retoure in verschiedenen Zeiträumen, kann ein Zeitraum deshalb eine negative Zeile zeigen. Laut Hilfe sind außerdem Retouren und Erstattungen zwei getrennte Dinge: Verkaufsberichte enthalten Retouren, der Finanzbericht **Payments** die Erstattungen. Wie Sie Retouren sauber anlegen, steht in [Shopify Retouren einrichten](/de/blog/shopify-retouren-ruecksendungen).

Wichtig für die Buchhaltung: Ein Bestellexport und der Bericht **Sales** zeigen nicht dasselbe. Der Export zeigt den aktuellen Stand jeder Bestellung und enthält Testbestellungen, der Bericht nicht. Welche Zahl in Ihre Buchhaltung gehört, klären Sie mit Ihrem Steuerberater.

## Diese Berichte lohnen sich im Alltag

Unter **Analytics > Reports** filtern Sie die Liste nach Kategorie, zum Beispiel Acquisition, Behavior, Sales oder Inventory. Fünf Berichte, mit denen ich anfangen würde. Die Auswahl ist meine Empfehlung, die Beschreibungen stammen aus der Hilfe:

1. **Sessions by referrer.** Woher die Besucher kommen. Gruppieren Sie nach **Traffic type** (direct, organic, paid) oder nach **Referring channel** (etwa Google oder Instagram). Der Bericht zeigt nur Besuche, keine Umsätze.
2. **Sessions by landing page.** Auf welcher Seite die Sitzungen beginnen. Sie sehen, welche Seiten tatsächlich der Einstieg in den Shop sind.
3. **Conversion rate over time.** Sitzungen, Warenkorb, Checkout und Käufe im Zeitverlauf. Nützlich nach einer Änderung am Theme oder am Checkout.
4. **Searches with no results.** Suchbegriffe, zu denen Ihr Shop nichts gefunden hat. Laut Hilfe hat der Bericht bis zu 72 Stunden Verzögerung. Die Begriffe zeigen, welche Wörter Kunden benutzen. Was Sie in der Suche einstellen können, steht in [Shopify Kollektionen und Filter](/de/blog/shopify-kollektionen-filter).
5. **Sales by sales channel.** Umsatz nach Kanal, wenn Sie neben dem Online-Shop weitere Kanäle nutzen.

Berichte lassen sich anpassen und als eigene Berichte speichern. Zwei Grenzen aus der Hilfe: Ein Bericht zeigt höchstens 1.000 Zeilen, die Summen gelten aber für alle Zeilen. Für die vollständigen Daten exportieren Sie den Bericht, in der Regel als CSV. Für ein PDF drucken Sie ihn.

**Live View** unter **Analytics > Live View** zeigt, was gerade im Shop passiert: Besucher der letzten fünf Minuten und die Zahlen von heute. Für Vergleiche über längere Zeiträume ist Live View laut Hilfe nicht gedacht, dafür gibt es die Berichte.

## Warum Shopify und Google Analytics unterschiedliche Zahlen zeigen

Die Hilfe nennt mehrere Gründe, und keiner davon ist ein Fehler:

- Die Dienste definieren Sitzungen unterschiedlich und zählen neu geladene Seiten unterschiedlich.
- Google zählt nur Besucher, bei denen JavaScript und Cookies aktiv sind. Browser-Erweiterungen können Google Analytics blockieren.
- Die Zeitzonen der Berichte können verschieden sein.
- Die Zuordnung ist anders: Shopify schreibt einen Kauf laut Hilfe dem letzten Klick zu. Kommt jemand über eine Anzeige, geht und kauft später über einen direkten Aufruf, steht der Kauf bei Shopify unter **Direct**.

Dazu kommt das Cookie-Banner. Ist es für Besucher aus der EU aktiv, werden Daten laut Hilfe erst nach der Einwilligung erfasst. Wer ablehnt, fehlt in den Sitzungen. Weniger Sitzungen nach dem Einschalten des Banners heißen also nicht, dass weniger Menschen im Shop waren. Mehr dazu in [Shopify Cookie-Banner und Datenschutz](/de/blog/shopify-cookie-banner-datenschutz).

Auch innerhalb von Shopify passt nicht alles zusammen: Die Zahl der Sitzungen mit Kauf kann niedriger sein als die Zahl der Bestellungen, wenn ein Kunde in einer Sitzung mehrmals bestellt. Und der Bericht **Customers over time** zählt nur Kunden mit Bestellung, die Kundenliste auch Newsletter-Abonnenten ohne Kauf.

Meine Empfehlung: Legen Sie fest, welche Quelle für welche Frage gilt. Bestellungen und Umsatz aus Shopify, weil dort die Bestellungen selbst liegen. Für Sitzungen einen Dienst wählen und dabei bleiben. Trends innerhalb eines Dienstes sind aussagekräftiger als der Vergleich zwischen zwei Diensten.

## Seit September 2026 zählt Shopify Sitzungen anders

Zwischen dem 21. und 23. September 2026 hat Shopify laut Hilfe die Messung der Sitzungen umgestellt:

- Eine Sitzung endet nicht mehr um Mitternacht (UTC), sondern läuft mit der Aktivität des Besuchers weiter.
- Manche Sitzungen ohne Seitenaufruf zählen jetzt mit, etwa wenn jemand über einen Warenkorb-Link direkt im Checkout landet.
- Erkannte Bot-Sitzungen werden in den Sitzungsberichten standardmäßig herausgefiltert. In manchen Berichten können Sie das über den Filter **Human or bot session** ändern.

Die Folge: Sitzungen und Conversion Rate können sich seit diesem Datum verändert haben, ohne dass sich im Shop etwas geändert hat. Fallen Bot-Sitzungen weg, steigt die Conversion Rate rechnerisch. Bestellungen, Umsatz und Kundenzahlen sind laut Hilfe nicht betroffen.

Für den Vergleich heißt das: Stellen Sie Zeiträume vor und nach der Umstellung nicht direkt nebeneinander. Die Hilfe empfiehlt, die Daten nach der Umstellung als neue Ausgangsbasis zu nehmen und Bestellungen und Umsatz immer mit anzusehen. Die meisten Händler müssen laut Hilfe nichts tun. Haben Sie eine Nachricht zu Ihrem Shop bekommen, etwa bei einem Headless-Shop, gehört das zu Ihrem Entwickler.

## Typische Fehler beim Lesen der Zahlen

- **Zu kurze Zeiträume.** Wenige Tage schwanken stark. Die Hilfe rät zu etwa 30 bis 90 Tagen und zum Vergleich mit einem Zeitraum mit ähnlicher Werbeaktivität.
- **Impressionen mit Sitzungen verwechseln.** Ein Pop-up oder ein soziales Netzwerk zählt Einblendungen, Shopify zählt Besuche. Ein Besucher kann in einer Sitzung viele Impressionen erzeugen.
- **Conversion Rate ohne Umsatz ansehen.** Die Rate hängt an der Zahl der Sitzungen. Prüfen Sie immer Bestellungen und Umsatz daneben.
- **Warnsymbole übersehen.** Sind Daten verzögert oder unvollständig, zeigt Shopify laut Hilfe ein Symbol an der Karte oder am Bericht. Entscheiden Sie dann nicht anhand dieser Zahl.
- **Gelöschte Daten.** Löschen Sie eine Bestellung, einen Kunden oder ein Produkt, verschwinden die Daten laut Hilfe auch aus den Berichten.

## Checkliste

1. Zeitraum und Vergleich im Dashboard bewusst gewählt?
2. Karten auf die Kennzahlen reduziert, die Sie wirklich ansehen?
3. Klar, welche Quelle für Umsatz gilt und welche für Sitzungen?
4. Cookie-Banner aktiv und sein Einfluss auf die Sitzungen bekannt?
5. Vergleiche über den 21. bis 23. September 2026 hinweg markiert?
6. **Sessions by referrer** und **Sessions by landing page** einmal im Monat angesehen?
7. **Searches with no results** geprüft und Produkttitel angepasst?
8. Mitarbeiter haben die Berechtigung **Analytics**, wenn sie Berichte sehen sollen?

## Wie ich es handhabe

Der Shop-Check läuft nur über öffentlich sichtbare Daten. Ihre Analytics sehe ich dabei nicht. Wenn die Zahlen eine Frage aufwerfen, etwa ein Einbruch bei den Sitzungen oder eine Landingpage, die Besucher verliert, sehe ich mir die Seite von außen an: Ladezeit, Aufbau, Weg zum Warenkorb. Für Messwerte zur Geschwindigkeit gibt es eigene Berichte in Shopify, mehr dazu in [Shopify-Shop optimieren lassen](/de/blog/shopify-shop-optimieren-lassen).

## Häufige Fragen

**Wo finde ich die Berichte in Shopify?** Im Admin unter **Analytics > Reports**. Die Übersicht mit den Karten liegt direkt unter **Analytics**, die Echtzeit-Ansicht unter **Analytics > Live View**.

**Was ist der Unterschied zwischen Sitzungen und Besuchern in Shopify?** Eine Sitzung ist ein Besuch und endet nach 30 Minuten ohne Aktivität. Ein Besucher ist ein Gerät. Derselbe Besucher kann mehrere Sitzungen haben, deshalb ist die Zahl der Sitzungen meist höher.

**Warum zeigt Shopify andere Zahlen als Google Analytics?** Die Dienste definieren Sitzungen unterschiedlich, Google zählt nur mit aktivem JavaScript und Cookies, und die Zuordnung der Käufe ist anders. Dazu kommen Zeitzonen und das Cookie-Banner. Die Shopify-Hilfe nennt diese Abweichungen normal.

**Warum hat sich meine Conversion Rate im September 2026 verändert?** Shopify hat vom 21. bis 23. September 2026 die Messung der Sitzungen umgestellt und filtert erkannte Bots heraus. Die Conversion Rate wird aus den Sitzungen berechnet und kann sich dadurch ändern, obwohl Bestellungen und Umsatz gleich geblieben sind.

**Kann ich Shopify-Berichte exportieren?** Ja. Im Bericht über das Menü und **Export**, in der Regel als CSV. Ein Bericht zeigt höchstens 1.000 Zeilen, der Export enthält alle. Für ein PDF drucken Sie den Bericht.

## Zahlen, die zu Entscheidungen führen

Schicken Sie mir die Adresse Ihres Shops für den [kostenlosen Shop-Check](#contact): Ich sehe mir die Seiten an, auf denen Besucher einsteigen, und sage Ihnen, wo der Weg zum Kauf hakt. Regelmäßige Pflege und Änderungen am Shop passen zur [Shopify Betreuung](/de/services/shopify-betreuung).

**Weiterlesen:** [Shopify abgebrochene Checkouts](/de/blog/shopify-abgebrochene-checkouts) · [Shopify Cookie-Banner und Datenschutz](/de/blog/shopify-cookie-banner-datenschutz) · [Shopify-Shop langsam?](/de/blog/slow-shopify-store) · [Shopify Menü und Navigation](/de/blog/shopify-menue-navigation) · [Shopify Mitarbeiterkonten und Berechtigungen](/de/blog/shopify-mitarbeiterkonten-berechtigungen) · [Besucher, aber kaum Verkäufe](/de/blog/shopify-besucher-kaum-verkaeufe)

*[Kiril Karatitsyn](/de/about), Shopify-Entwickler in Deutschland*
