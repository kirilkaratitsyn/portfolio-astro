---
publishedAt: 2026-12-03
title: "Shopify Mitarbeiterkonten und Berechtigungen: Team, Rollen und Zugang für Entwickler"
seoTitle: "Shopify Mitarbeiter hinzufügen: Rollen und Rechte"
date: 3. Dezember 2026
readingTime: 7 Min
excerpt: "Shopify Mitarbeiter hinzufügen: wie viele Benutzer Ihr Tarif erlaubt, welche Rollen es gibt, wie Entwickler per Collaborator-Konto Zugang bekommen und was Sie beim Ausscheiden eines Mitarbeiters tun. Mit Checkliste."
image: /og/projects/orska-rituals.jpg
topic: support
tags:
  - Shopify
  - Mitarbeiter
  - Berechtigungen
  - Sicherheit
---

Mitarbeiter fügen Sie in Shopify unter **Settings > Users** hinzu: Sie laden die Person per E-Mail ein und geben ihr eine Rolle, die festlegt, was sie im Admin sehen und tun darf. Entwickler und Agenturen bekommen keinen normalen Benutzer, sondern ein Collaborator-Konto. Dieser Artikel erklärt, wie viele Benutzer Ihr Tarif erlaubt, welche Rollen es gibt, wie Sie Zugang sicher vergeben und wieder entziehen. Quelle ist die Shopify-Hilfe, Stand Dezember 2026. Menüpunkte heißen dort englisch, ich nenne sie so.

## Warum jede Person ein eigenes Konto braucht

Die Shopify-Hilfe ist hier deutlich: Der Inhaber soll seine Zugangsdaten mit niemandem teilen, auch nicht mit dem eigenen Team. Jede Person, die im Shop arbeitet, soll ein eigenes Konto mit passenden Rechten haben. Das hat drei praktische Gründe:

- **Rechte nach Aufgabe.** Wer nur Bestellungen bearbeitet, braucht keinen Zugriff auf Auszahlungen oder Rechnungsdaten.
- **Nachvollziehbarkeit.** Änderungen erscheinen im Protokoll unter dem Namen der Person, die sie gemacht hat.
- **Sauberes Ende.** Verlässt jemand das Team, sperren Sie genau dieses Konto. Ein geteiltes Passwort müssten Sie überall ändern.

## Wie viele Benutzer Ihr Tarif erlaubt

Die Zahl der Benutzerkonten hängt vom Tarif ab. Laut Hilfe:

- **Basic und Starter:** keine zusätzlichen Benutzer. Wer Mitarbeiter im Admin braucht, muss mindestens auf **Grow** wechseln.
- **Grow:** bis zu 5 Benutzer.
- **Advanced:** bis zu 15 Benutzer.
- **Shopify Plus:** unbegrenzt.

Nicht mitgezählt werden der Inhaber, **Collaborator-Konten** von Partnern und Freelancern sowie reine Kassenkräfte für Shopify POS (dafür braucht es mindestens einen Standort mit POS Pro). Wechseln Sie in einen Tarif mit weniger Plätzen, sperrt Shopify die überzähligen Konten: zuerst offene Einladungen, dann die Konten, die am längsten nicht eingeloggt waren.

## Mitarbeiter einladen: so geht's

1. Im Admin **Settings > Users** öffnen und **Add users** klicken.
2. **Admin user** auswählen und die E-Mail-Adresse eintragen. An diese Adresse gehen die Einladung und künftige Benachrichtigungen zum Shop.
3. Unter **Secure sign-in method** bleibt die sichere Anmeldung (Passkey oder Zwei-Faktor) standardmäßig verlangt. Lassen Sie das so.
4. Unter **Roles** eine oder mehrere Rollen zuweisen oder eine neue Rolle anlegen.
5. In der **Permission summary** prüfen, welche Rechte am Ende zusammenkommen, und speichern.

Die Einladung gilt 7 Tage. Wird sie nicht angenommen, entfernen Sie den Benutzer und laden ihn neu ein. Bis dahin steht er in der Liste als **Pending**.

## Rollen und Rechte verstehen

Eine Rolle bündelt die Rechte für eine Aufgabe. Hat ein Benutzer mehrere Rollen, bekommt er die Summe aller Rechte. Rollen verwalten Sie unter **Settings > Users > Roles**. Shopify bringt einige vordefinierte Rollen mit, die Sie anpassen oder löschen können:

- **Online store editor:** Startseite, Onlineshop, Inhalte und Dateien (ohne Löschen).
- **Customer support:** Bestellungen und Entwürfe von Bestellungen.
- **Merchandiser:** Produkte, Kataloge, Inhalte und Dateien (ohne Löschen).
- **Marketer:** Marketing und Kunden.

Daneben gibt es Rollen, die Shopify selbst verwaltet und die sich nicht ändern lassen: **Store owner** (vollständiger Zugriff, genau einer pro Shop) und **Administrator** (fast alles, für mehrere Personen vergebbar). Nur der Inhaber und Administratoren dürfen in einem einzelnen Shop ohne Plus Benutzer und Rollen verwalten.

### Sensible Rechte

Einige Rechte öffnen private Daten, etwa **Customers > Request data**, **Finance > Edit billing payment methods and pay invoices** oder **Finance > Manage other payment settings**. Shopify rät, sie nur den vertrauenswürdigsten Personen zu geben und sensible Aufgaben auf mehrere Rollen und Personen zu verteilen, damit nicht ein einziges Konto alles kann.

Meine Faustregel, keine Vorgabe der Hilfe: mit der kleinsten passenden Rolle anfangen und Rechte ergänzen, wenn jemand an eine Grenze stößt. Umgekehrt merkt man zu viele Rechte selten.

## Zugang für Entwickler und Agenturen: Collaborator-Konten

Freelancer und Agenturen, die als Shopify-Partner arbeiten, bekommen Zugang über ein **Collaborator-Konto**, nicht über Ihr Passwort und nicht über einen normalen Benutzerplatz. Laut Hilfe:

- Der Partner schickt eine **Zugriffsanfrage** aus seinem Dev Dashboard. Sie bekommen eine E-Mail und sehen die Anfrage unter **Settings > Users** mit dem Status **Requests**.
- Zur Anfrage gehört eine automatisch erzeugte Rolle mit den angefragten Rechten. Sie können sie vor dem Annehmen kürzen, umbenennen oder durch eigene Rollen ersetzen.
- Unter **Users > Security** finden Sie einen **vierstelligen Code**. Nur wer diesen Code hat, kann eine Anfrage senden. Mit **Generate new code** machen Sie alte Codes ungültig.
- Zur Anfrage zeigt Shopify teilweise Angaben zum Partner: seit wann es das Partnerkonto gibt, aus welchem Land die Anfrage kam, gegebenenfalls mit dem Hinweis **(possible VPN)**. Shopify betont, dass diese Angaben weder Identität noch Qualität garantieren.
- Collaborators brauchen eine sichere Anmeldung, haben keinen Zugriff auf Shopify POS, können nicht Inhaber werden und im einzelnen Shop nicht die Rolle **Administrator** bekommen.
- Loggt sich ein Collaborator 90 Tage nicht ein, läuft der Zugang automatisch ab. Sie können ihn über **Actions > Reactivate user** wieder freigeben.

Rechnen Sie nicht mit einer Anfrage, oder kennen Sie den Absender nicht, nehmen Sie sie laut Hilfe nicht an. Fragt ein Partner nach Rechten, die Ihnen zu weit gehen, fragen Sie nach dem Grund. Wie Sie einen Auftrag an einen Entwickler insgesamt sicher vergeben, steht in [Shopify-Theme anpassen lassen](/de/blog/shopify-theme-customization). Wie die Zusammenarbeit mit mir abläuft, lesen Sie unter [Shopify Freelancer](/de/services/shopify-freelancer).

## Wenn jemand das Team verlässt

Für Mitarbeiter gibt es zwei Wege:

- **Suspend (sperren):** Die Person kann sich nicht mehr anmelden, das Konto lässt sich später über **Actions > Reactivate** wieder aktivieren. Shopify empfiehlt, ungenutzte Konten aus Sicherheitsgründen zu sperren.
- **Remove (entfernen):** Das Konto ist dauerhaft weg, das lässt sich nicht rückgängig machen. Teilen sich mehrere Personen ein Konto, legen Sie vorher für die verbleibende Person ein eigenes an.

Hat jemand ein Gerät verloren, auf dem er angemeldet war, können Sie auf seiner Benutzerseite neben dem Gerät **Revoke Access** wählen. Er muss sich dann neu anmelden.

Collaborators entfernen Sie ebenfalls in der Benutzerliste. Ihr Name und ihre Aktionen bleiben im Aktivitätsprotokoll und in den Bestell-Timelines sichtbar. Für einen neuen Zugang muss der Partner eine neue Anfrage senden. Wie ein geordneter Wechsel des Entwicklers abläuft, beschreibe ich in [Shopify-Entwickler wechseln](/de/blog/shopify-entwickler-wechseln).

## Zwei-Faktor-Anmeldung und Kontrolle

- **Sichere Anmeldung verlangen.** Bei neuen Benutzern ist sie standardmäßig verlangt. Sie gilt pro Person, nicht pro Rolle. Stellen Sie sie bei einem bestehenden Benutzer von „nicht verlangt“ auf „verlangt“, wird er abgemeldet. Klären Sie das vorher.
- **Zwei-Faktor hängt am Shopify-Konto der Person.** Telefonnummer oder Authenticator-App sehen und ändern Sie nicht. Verliert jemand seinen zweiten Faktor, läuft die Wiederherstellung über sein eigenes Konto. Nur auf Plus mit verifizierter Domain können Sie Zwei-Faktor für Mitarbeiter selbst zurücksetzen.
- **Für den Inhaber Pflicht bei Shopify Payments.** Ohne Zwei-Faktor auf dem Konto können Auszahlungen laut Hilfe angehalten werden.
- **Protokolle lesen.** Unter **Settings > Users > Security** zeigt das **User management activity log**, wann Benutzer und Rollen angelegt, geändert oder gelöscht wurden. Auf der Seite eines Benutzers sehen Sie die letzten fünf Anmeldungen mit Datum, IP-Adresse, Anbieter, Ort und Browser. Shopify rät, das regelmäßig auf unbekannte Orte oder Anbieter zu prüfen.

## Inhaberschaft übertragen

Der Inhaber hat vollen Zugriff, und es gibt genau einen. Unter **Settings > Users** kann er die Inhaberschaft an einen bestehenden Benutzer übergeben. Soll der Shop an jemanden außerhalb gehen, etwa beim Verkauf, läuft das über **Settings > General**. Dann muss laut Hilfe vorher Shopify Payments deaktiviert werden, und eine eigene Domain wechselt separat den Besitzer. Einem Collaborator lässt sich die Inhaberschaft nicht übertragen.

## Typische Fehler

- Das Inhaber-Login wird im Team oder mit einem Freelancer geteilt.
- Alle Mitarbeiter bekommen die Rolle **Administrator**, weil es schneller geht.
- Ehemalige Mitarbeiter und Agenturen haben nach Projektende noch Zugang.
- Eine Collaborator-Anfrage wird angenommen, ohne die angefragten Rechte zu lesen.
- Der Tarif wird verkleinert, ohne vorher zu prüfen, welche Konten dadurch gesperrt werden.
- Kundenkonten und Mitarbeiterkonten werden verwechselt: Kundenkonten sind für Käufer im Shop, siehe [Shopify Kundenkonten einrichten](/de/blog/shopify-kundenkonten-einrichten).

## Checkliste

- Jede Person im Admin hat ein eigenes Konto, niemand nutzt das Inhaber-Login.
- Rollen passen zur Aufgabe, sensible Rechte haben nur wenige.
- Sichere Anmeldung ist für alle verlangt, der Inhaber hat Zwei-Faktor aktiv.
- Entwickler arbeiten über Collaborator-Konten, der vierstellige Code wird nur gezielt weitergegeben.
- Nach Projektende oder Ausscheiden: Konto sperren oder entfernen, Collaborator entfernen.
- Aktivitätsprotokoll und Anmeldeverlauf werden ab und zu angesehen.

## Wie ich es handhabe

Im Admin arbeite ich über ein Collaborator-Konto mit begrenzten Rechten, nicht mit Ihrem Inhaber-Login. Welche Rechte ich anfrage, hängt vom Auftrag ab, und ich sage vorher, wofür ich sie brauche. Der [kostenlose Shop-Check](#contact) läuft ohne jeden Zugang, nur über öffentlich sichtbare Daten. Wenn Sie Rollen und Zugänge im Rahmen einer laufenden Betreuung ordnen möchten, ist das ein Fall für die [Shopify-Betreuung](/de/services/shopify-betreuung).

## Häufige Fragen

**Wie füge ich in Shopify einen Mitarbeiter hinzu?** Unter **Settings > Users > Add users** die E-Mail-Adresse eintragen, eine Rolle zuweisen und speichern. Die Person bekommt eine Einladung, die 7 Tage gilt.

**Warum kann ich keine Mitarbeiter hinzufügen?** Auf den Tarifen Basic und Starter sind keine zusätzlichen Benutzer vorgesehen. Dafür brauchen Sie mindestens Grow. Collaborator-Konten für Entwickler funktionieren auch auf Basic.

**Zählen Entwickler zu meinen Benutzerplätzen?** Nein. Collaborator-Konten von Shopify-Partnern werden laut Hilfe nicht auf das Limit angerechnet.

**Was ist der Unterschied zwischen Administrator und Inhaber?** Der Inhaber hat vollständigen Zugriff, und es gibt nur einen. Administrator ist eine Rolle mit fast allen Rechten, die mehrere Personen haben können. Einem Collaborator geben Sie sie im einzelnen Shop nicht.

**Was passiert mit dem Zugang eines Entwicklers nach dem Projekt?** Entfernen Sie das Collaborator-Konto. Tun Sie das nicht, läuft der Zugang ab, wenn sich der Entwickler 90 Tage nicht eingeloggt hat.

## Zugänge in Ordnung bringen

Schicken Sie mir die Adresse Ihres Shops für den [kostenlosen Shop-Check](#contact): Ich sehe mir an, was von außen auffällt, und sage Ihnen, was ich angehen würde. Laufende Pflege, Zugänge und Updates gehören zur [Shopify-Betreuung](/de/services/shopify-betreuung).

**Weiterlesen:** [Shopify Wartung und Betreuung](/de/blog/shopify-wartung-betreuung) · [Shopify-Entwickler wechseln](/de/blog/shopify-entwickler-wechseln) · [Shopify Kundenkonten einrichten](/de/blog/shopify-kundenkonten-einrichten)

*[Kiril Karatitsyn](/de/about), Shopify-Entwickler in Deutschland*
