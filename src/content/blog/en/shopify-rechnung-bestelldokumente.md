---
publishedAt: 2026-10-23
updatedAt: 2026-12-27
title: "Creating invoices in Shopify: templates, printing and sending to customers"
seoTitle: "Shopify invoices: create, print and save as PDF"
date: 23 October 2026
readingTime: 6 min
excerpt: "Shopify invoices without an app: set up a template in the admin, print it or save it as a PDF. What Shopify invoicing does automatically and what it does not."
image: /og/projects/orska-rituals.jpg
topic: build
tags:
  - Shopify
  - Invoices
  - Packing slips
  - Orders
---

You create Shopify invoices directly in the admin, without an app: you set up an invoice template under **Settings** > **Shipping and delivery**, then print each invoice from its order or save it as a PDF. The Shopify Help Center does not describe sending that invoice to the customer automatically.

## A note on scope

Everything here comes from the Shopify Help Center, as of December 2026. Menus and features change, so check your admin. This is **not tax or legal advice**. Which details an invoice has to contain, how invoice numbers are assigned and how long you keep records is a question for your tax adviser.

## Creating an invoice in Shopify: the steps

According to the help, your order documents come from document templates that you manage in the admin. You do not need an app for this.

1. **Create the template.** **Settings** > **Shipping and delivery**, section **Documents**, then **Create document** > **Invoice**. The new template starts with Shopify's default invoice.
2. **Customise the template.** In the code editor you change HTML, CSS and Liquid, for example the logo or the wording.
3. **Check the preview.** **Preview** shows the template with one of your orders. Then **Save**.
4. **Print the invoice.** Open the order, **More actions**, in the **Print** section click **Print multiple documents**, select the invoice, choose a paper size, **Continue to print**.
5. **Print or save.** In the print window you print the document or save it.

Draft orders cannot be printed. They have to be completed and become regular orders first.

## Several invoices at once

On the **Orders** page you select several orders and click **Print** > **Print multiple documents**. The help lists these points:

- **Volume:** up to 1,500 documents per print.
- **Paper size:** A4, Letter or 4 × 6 for label printers.
- **Two per sheet:** on A4 and Letter two documents can go on one sheet.
- **Collate:** keeps each order's documents together, for example the packing slip followed by the invoice.
- **Pop-ups:** the documents open in a new browser tab. If the browser blocks pop-ups, nothing is printed.
- **Permissions:** staff need the **Manage order information** permission. More in [staff accounts and permissions](/blog/shopify-mitarbeiterkonten-berechtigungen).

If a template should already be selected when you print, turn on **Preselect when printing multiple documents** in the template.

## Sending an invoice to the customer: what Shopify says

The help pages on order documents describe printing and saving. They do not describe sending the printed invoice by email automatically.

Separately, the admin has a **Send invoice** function. It belongs to draft orders: the customer receives an email with a link to the checkout, enters payment details there and pays. According to the help you can also send such an invoice for orders with the **Payment pending** status. That is a way to collect a payment. The document from your invoice template is something else.

After a regular order the customer receives the order confirmation by email. How to adapt it is covered in [customizing email notifications](/blog/shopify-email-benachrichtigungen). Whether the order confirmation is enough as an invoice is a question for your tax adviser.

## Packing slip, pick list and order page

Besides the invoice, the help knows three more template types and one simple printout:

- **Packing slip:** goes in the package and lists the items in the shipment. Each shipment of an order gets its own packing slip. **Print packing slips** prints only your default packing slip template.
- **Pick list:** condenses the items you collect from your location for your orders. You set it up with options, not code.
- **Blank template:** for document types of your own.
- **Order page:** **More actions** > **Print order page** prints the order including the comments from its timeline. The help describes this as a copy for your own records.

Several templates per type are possible, for example one packing slip for wholesale orders and one for retail.

## The Order Printer apps: no new installations

According to the help, the **Shopify Order Printer** app and the older **Order Printer** (legacy) app can no longer be newly installed. If one of them is already installed on your store, you can keep using it. If you uninstall it, you cannot reinstall it.

Invoice and blank templates in the admin use the same Liquid variables and filters as the Shopify Order Printer app, according to the help.

## Customising a template: the limits the help names

- A template can be up to 135,000 characters.
- Only images and fonts stored in Shopify are printed, such as product images and files from **Files**. Images and fonts from other websites, for example Google Fonts, do not appear in print.
- Scripts do not run when you print. A barcode from a script library is then missing from the document.
- The preview can still show outside images and fonts. The help therefore recommends a test print.
- For complex customisations the help points to outside designers and developers.

## What Shopify does not explain here

The help pages on printing say **nothing** about

- whether a document produced this way meets the tax requirements for an invoice in Germany,
- whether there is an automatic, consecutive invoice number,
- whether the invoice is created and sent automatically after every order.

Clarify these points with your tax adviser beforehand. If the standard ways are not enough, a dedicated invoicing program or an app may be an option.

## Before you start: a checklist

1. Who issues the invoice: a Shopify template, an app or an external program? Agreed with your tax adviser?
2. Are company name, address, email and tax details stored in the shop? (See [Shopify store policies and legal texts](/blog/shopify-rechtstexte-richtlinien).)
3. Preview checked with a real order, including a discount, shipping costs and several items?
4. Test print done? Logo and font stored in Shopify?
5. Multilingual store: are the documents readable in your customers' language?
6. Who prints? Staff permissions checked?
7. Packing slip in the parcel and shipping process matched? (See [setting up shipping](/blog/shopify-versand-einrichten).)
8. Old templates copied before a change?

## When a developer helps

For the first printout and small text changes you do not need one. Help is worthwhile for more complex templates:

- your own fields from the order,
- variants for wholesale and retail (see [Shopify B2B](/blog/shopify-b2b-wholesale)),
- a layout for multi-page invoices,
- moving templates from an Order Printer app into the admin.

If you want one person to take this on, that is part of my work as a [Shopify freelancer](/services/shopify-freelancer).

How customisations stay maintainable is in [Customizing a Shopify theme](/blog/shopify-theme-customization). Templates then belong in the ongoing upkeep, see [Shopify maintenance](/blog/shopify-wartung-betreuung).

## Frequently asked questions

**How do I create an invoice in Shopify?** Create a template under **Settings** > **Shipping and delivery** > **Documents**, then open the order and print or save the invoice through **More actions** > **Print multiple documents**.

**Does Shopify create invoices automatically?** The help describes printing invoices from your orders, one at a time or for several orders together. It does not describe automatic creation after every order on these pages.

**Can Shopify send an invoice to the customer automatically?** The help pages on printing say nothing about it. The order confirmation is sent automatically. **Send invoice** on draft orders sends a link to pay.

**How do I get an invoice from Shopify for my own plan and fees?** That is your Shopify bill, not a customer invoice. According to the help you find it under **Settings** > **Billing**, section **Past bills**: click a bill to see the details and export it. Shopify also emails each bill to the store owner.

**Do I need an app to create invoices?** Not according to the help: templates and printing are part of the admin. The Order Printer apps can no longer be newly installed.

**Can I save invoices as PDF?** According to the help you print or save the documents in the print window. The "Save as PDF" choice comes from your browser's print dialog.

**Is the printed order page enough as an invoice?** According to the help it is a copy for your own records. For invoices there is the invoice template.

**How many invoices can I print at once?** Up to 1,500 documents per print.

**What does a custom invoice template cost?** That depends on the requirements. I do not name amounts here.

## What about your store?

Send me your store's address for the [free store check](#contact). I only check publicly visible data, without access to your account, and tell you what stands out. It does not check anything for tax purposes. For templates and ongoing changes there is [Shopify support and maintenance](/services/shopify-betreuung).

**Further reading:** [Setting up taxes and VAT in Shopify](/blog/shopify-steuern-mwst-einrichten) · [Customizing Shopify email notifications](/blog/shopify-email-benachrichtigungen) · [Shopify Flow: workflow automation without code](/blog/shopify-flow-automatisierung)

*[Kiril Karatitsyn](/about), Shopify developer in Germany*
