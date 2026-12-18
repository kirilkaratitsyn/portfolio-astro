---
publishedAt: 2026-10-15
title: Von WooCommerce zu Shopify umziehen, ohne Rankings zu verlieren
seoTitle: "Von WooCommerce zu Shopify: Umzug ohne SEO-Verlust"
date: 15. Oktober 2026
readingTime: 4 Min
excerpt: "WooCommerce zu Shopify migrieren: Daten, Redirect-Map, Theme und Launch-Checkliste aus einem echten Umzug, damit beim Wechsel zu Shopify die Rankings bleiben."
image: /og/projects/jula-bloom.jpg
updatedAt: 2026-12-17
topic: migration
tags:
  - Shopify
  - WooCommerce
  - Migration
---

Ein Umzug von WooCommerce zu Shopify scheitert selten an der Technik. Er scheitert an alten Links, die ins Leere führen, an Kundenkonten und am Design. Diese Checkliste stammt aus dem Umzug von [Jula Bloom](/de/projects/jula-bloom) aus Seattle, live auf Shopify seit September 2026.

Kurz: Produkte und Kunden ziehen per CSV um, die Bestellhistorie per App oder API, und jede alte URL bekommt eine Weiterleitung. Dann bleiben die Rankings.

## Wann sich der Umzug lohnt und wann nicht

Er lohnt sich, wenn Updates, Plugin-Konflikte und Hosting mehr Zeit kosten als Ihr Sortiment. Und wenn Sie Checkout, Zahlungen, Märkte und Sprachen eingebaut haben wollen. Weniger lohnt er sich, wenn Ihr Shop auf speziellen WordPress-Erweiterungen aufbaut, für die es in Shopify keinen Ersatz gibt. Klären Sie das vor dem Umzug, Plugin für Plugin. Wenn Sie das nicht allein klären möchten: [Beratung vor dem Wechsel zu Shopify](/de/services/shopify-beratung).

## Was umzieht und in welcher Reihenfolge

Shopify übernimmt Produkte, Kunden, Bestellhistorie, Geschenkgutscheine, Blogartikel und Seiten.

- **Produkte und Kunden:** per CSV im Shopify-Admin. So lief es bei Jula Bloom.
- **Bestellhistorie und Inhalte:** per Migrations-App oder API.

Die Reihenfolge: erst Produkte, dann Kunden, dann Bestellungen. So wird jede Bestellung mit dem richtigen Produkt und Kunden verknüpft. Sicherung, Überschreiben und Kodierung beim CSV-Import beschreibt [Shopify Produkte per CSV importieren](/de/blog/shopify-produkte-importieren-csv).

Zwei Dinge ziehen nicht mit:

- **Passwörter.** Sie lassen sich nicht übertragen. Kundinnen und Kunden bekommen nach dem Import eine Einladung und legen ihr Konto neu an.
- **Plugin-Funktionen.** Wunschlisten, Bewertungen und Filter laufen in Shopify über das Theme oder über Apps. Bei Jula Bloom wurde daraus eine Wunschlisten-App statt zwei.

## Die Redirect-Map: alte URLs sammeln, solange die alte Seite noch läuft

An diesem Schritt hängen die Rankings. WooCommerce und Shopify bauen URLs unterschiedlich auf: Aus `/product/rosen-strauss/` wird `/products/rosen-strauss`, aus Kategorien werden `/collections/...`. Jede alte Adresse, die Google kennt, braucht eine Weiterleitung auf die passende neue Seite.

1. Alle alten URLs sammeln, **solange die alte Seite noch erreichbar ist**: aus der Sitemap, aus der Search Console (Seiten mit Klicks und Impressionen) und aus einem Crawl.
2. Jeder alten URL in einer Tabelle die neue Seite zuordnen: Produkte, Kategorien, Blogartikel, Seiten.
3. Die Tabelle als CSV in Shopify importieren: *Inhalte → Menüs → URL-Weiterleitungen → Importieren*.
4. Nach dem Go-live jede wichtige alte URL aufrufen und prüfen, ob sie richtig ankommt.

So haben wir es bei Jula Bloom gemacht. Alte Links führen heute auf ihre neuen Seiten. Wie man Weiterleitungen aus Search-Console-Daten ableitet, zeigt der Umbau von [Pedchem](/de/projects/pedchem). Die Grenzen von Shopify und die Kontrolle nach dem Start beschreibt [Shopify-Umzug und SEO: Weiterleitungen einrichten](/de/blog/shopify-migration-weiterleitungen).

## Theme: neu aufbauen statt 1:1 kopieren

Nutzen Sie den Umzug, um das Design aufzuräumen. Bei Jula Bloom haben wir ein Typografie-System mit acht Rollen aufgebaut (Überschriften, Fließtext, Lead, Tagline und mehr), dazu Button-Farben, die sich nach dem Hintergrund richten. Neue Seiten bleiben so markentreu, ohne Nacharbeit.

Bauen Sie das neue Theme als unveröffentlichtes Theme auf. Der alte Shop verkauft weiter, bis alles geprüft ist.

## Launch-Checkliste

- Domain auf Shopify umstellen und SSL prüfen.
- Weiterleitungen testen, mindestens die 20 wichtigsten alten URLs.
- Neue Sitemap in der Google Search Console einreichen.
- Geschenkgutscheine übernommen und einlösbar?
- E-Mail-Anmeldung und Pop-ups mit sinnvollen Verzögerungen.
- Rechtstexte, Impressum, Kontaktseite.
- Meta-Descriptions für die wichtigsten Seiten.
- Kundinnen und Kunden zum neuen Konto einladen.

## Nach dem Go-live: 404-Fehler beobachten

In den ersten Wochen zeigt die Search Console Seiten, die Google nicht mehr findet („Nicht gefunden (404)“). Jede davon ist eine fehlende Weiterleitung. Tragen Sie sie nach, und der Fehler verschwindet beim nächsten Crawl. Planen Sie dafür in den ersten vier Wochen jede Woche ein paar Minuten ein.

## Häufige Fragen

**Was zieht von WooCommerce zu Shopify um?** Produkte, Kunden, Bestellhistorie, Geschenkgutscheine, Blogartikel und Seiten. Kundenpasswörter nicht.

**Gibt es einen Umzugsservice von WooCommerce zu Shopify?** Ja. Ein Umzugsservice übernimmt Datenimport, Redirect-Map, Theme und Launch. Wie das bei mir läuft, steht auf [WooCommerce zu Shopify migrieren lassen](/de/services/woocommerce-to-shopify).

**Wie migriere ich von WooCommerce zu Shopify ohne SEO-Verluste?** Alle alten URLs sammeln, solange die alte Seite läuft, jeder eine neue Seite zuordnen, die Tabelle als Weiterleitungen in Shopify importieren und nach dem Go-live die 404-Meldungen in der Search Console nachtragen.

**Was kostet ein Umzug von WooCommerce zu Shopify?** Das hängt von Datenmenge, Theme und Zahl der Weiterleitungen ab. Wovon der Preis abhängt, steht in [Shopify-Shop erstellen lassen: Kosten](/de/blog/shopify-shop-erstellen-lassen-kosten).

**Wie lange dauert der Umzug?** Je nach Umfang 2 bis 4 Wochen.

**Verliere ich meine Rankings?** Nicht, wenn jede alte URL sauber weiterleitet. Ein paar Wochen Schwankung sind normal.

**Können Kunden ihr altes Passwort behalten?** Nein, sie legen ihr Konto nach einer Einladung neu an.

**Bleibt mein Design?** Ja, auf einem Shopify-Theme nachgebaut und dabei aufgeräumt.

## Umzug geplant?

Sie können [WooCommerce zu Shopify migrieren lassen](/de/services/woocommerce-to-shopify): mit Redirect-Map und Launch-Begleitung, zum Festpreis nach dem Briefing. Schicken Sie mir die Adresse Ihres Shops für den [kostenlosen Shop-Check](#contact) oder buchen Sie ein Erstgespräch.

Weiterlesen:

- Pflegen oder wechseln: [WooCommerce Sicherheit und Plugin-Updates](/de/blog/woocommerce-sicherheit-plugin-updates)
- Von Wix: [Von Wix zu Shopify wechseln](/de/blog/wix-zu-shopify-umzug)
- Von Shopware oder Magento: [Von Shopware oder Magento zu Shopify](/de/blog/shopware-magento-zu-shopify)
- Zahlungen: [Shopify Zahlungsarten in Deutschland](/de/blog/shopify-zahlungsarten-deutschland)

*[Kiril Karatitsyn](/de/about), Shopify-Entwickler in Deutschland*
