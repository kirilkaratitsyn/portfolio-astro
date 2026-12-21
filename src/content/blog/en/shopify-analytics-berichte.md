---
publishedAt: 2026-11-30
title: "Understanding Shopify Analytics and reports: dashboard, sessions, conversion rate and why numbers differ"
seoTitle: "Shopify Analytics and reports: how to read the numbers"
date: 30 November 2026
readingTime: 7 min
excerpt: "Shopify Analytics explained: what the dashboard shows, how sessions, visitors and conversion rate are counted, which reports are worth opening regularly and why the numbers differ from Google Analytics."
image: /og/projects/marinepatches.jpg
topic: build
tags:
  - Shopify
  - Analytics
  - Reports
  - Conversion rate
---

You find Shopify Analytics in the admin under **Analytics**: the dashboard shows sales, sessions and orders at a glance, and the detailed reports sit under **Analytics > Reports**. According to the Shopify Help Center, the main features are available on every plan. Which additional reports you see depends on your plan. This article explains how Shopify counts the most important numbers, which reports are worth opening regularly and why the values rarely match Google Analytics. The source is the Shopify Help Center, as of November 2026.

## The dashboard: what you see there

The **Analytics** page is made of cards, one per metric, for example **Net sales by channel** or **Sessions by device type**. According to the Help Center, the data is about one minute old when you open the page. Clicking the title of a card opens the matching report.

There are three menus at the top:

- **Date range.** When you open it, the dashboard shows the last 90 days. You pick fixed ranges (such as one month) or rolling ones (such as **Last 7 days**).
- **Comparison.** For example with the previous period or the previous year. A single number says little without a comparison.
- **Currency.** The cards can be shown in another currency. The Help Center says the conversion uses the rate on the day of the transaction.

You can add, remove and rearrange cards and group them into sections. The dashboard only shows what matches your sales channels: without the Online Store channel there is no session data, without Point of Sale there are no retail numbers.

Two extras:

- **Insights.** Automatic notes on trends in sales, sessions and fulfilment, at the top of the dashboard. According to the Help Center, they are only generated for stores that averaged at least ten orders per week over the last six months. You get at most five per day, and they expire after 24 hours.
- **Targets.** You set a goal for a metric and a time period, for example a number of orders for a quarter. A gauge shows the progress. The Help Center says only fixed amounts are supported, not growth rates.

## Sessions, visitors and conversion rate: how Shopify counts

These three terms are mixed up most often.

- **Session:** one visit to your online store. According to the Help Center, a session ends after 30 minutes of inactivity.
- **Visitor:** one device, identified by a cookie. The same visitor can have several sessions. That is why the number of sessions is usually higher than the number of visitors.
- **Conversion rate:** the share of sessions that end in a purchase.

The example from the Help Center: someone looks at products for 20 minutes and comes back two hours later for ten minutes. That is two sessions and one visitor.

The **Conversion rate breakdown** report shows the path as a funnel with four steps: all sessions, sessions with cart additions, sessions that reached checkout and sessions that completed checkout. According to the Help Center, each step is divided by the total number of sessions. This shows you where most visitors drop off. What you can do about drop-offs in the checkout is covered in [Shopify abandoned checkouts](/blog/shopify-abgebrochene-checkouts).

Your own visits count too. If you want to look at the store without creating a session, the Help Center says to open it on desktop through **View store** in the admin. Any other way on desktop and every visit from the Shopify app counts as a session.

## Sales: gross sales, net sales, total sales

Sales reports contain three sales figures. The Help Center defines them like this:

- **Gross sales:** product price times quantity, before taxes, shipping, discounts and sales reversals. Pending, cancelled and unpaid orders are included, test orders are not.
- **Net sales:** gross sales minus discounts minus sales reversals.
- **Total sales:** net sales plus taxes, duties, shipping charges and fees.

Total sales is positive on the day of the order and negative on the day of a reversal. If the order and the return fall into different periods, one period can therefore show a negative row. According to the Help Center, returns and refunds are also two separate items: sales reports include returns, the **Payments** finance report includes refunds. How to record returns properly is covered in [Shopify returns](/blog/shopify-retouren-ruecksendungen).

Important for bookkeeping: an order export and the **Sales** report do not show the same thing. The export shows the current state of each order and includes test orders, the report does not. Which figure belongs in your books is a question for your accountant.

## Reports worth opening regularly

Under **Analytics > Reports** you filter the list by category, for example Acquisition, Behavior, Sales or Inventory. Five reports I would start with. The selection is my recommendation, the descriptions come from the Help Center:

1. **Sessions by referrer.** Where visitors come from. Group by **Traffic type** (direct, organic, paid) or by **Referring channel** (such as Google or Instagram). The report shows visits only, not sales.
2. **Sessions by landing page.** The page a session starts on. You see which pages really are the entry into the store.
3. **Conversion rate over time.** Sessions, cart additions, checkout and purchases over time. Useful after a change to the theme or the checkout.
4. **Searches with no results.** Search terms for which your store found nothing. According to the Help Center, the report has a delay of up to 72 hours. The terms show which words customers use. What you can set up in search is covered in [Shopify collections and filters](/blog/shopify-kollektionen-filter).
5. **Sales by sales channel.** Sales per channel, if you use other channels besides the online store.

Reports can be customised and saved as your own reports. Two limits from the Help Center: a report displays at most 1,000 rows, but the totals cover all rows. For the full data you export the report, usually as CSV. For a PDF you print it.

**Live View** under **Analytics > Live View** shows what is happening in the store right now: visitors in the past five minutes and today's totals. According to the Help Center, Live View is not meant for comparing longer periods. Use the reports for that.

## Why Shopify and Google Analytics show different numbers

The Help Center lists several reasons, and none of them is an error:

- The services define sessions differently and count page reloads differently.
- Google only counts visitors with JavaScript and cookies enabled. Browser extensions can block Google Analytics.
- The reporting time zones can differ.
- Attribution is different: according to the Help Center, Shopify credits a purchase to the last click. If someone arrives through an ad, leaves and buys later through a direct visit, the purchase appears in Shopify as **Direct**.

Then there is the cookie banner. If it is active for visitors from the EU, the Help Center says data is only collected after consent. Whoever declines is missing from the sessions. Fewer sessions after you switch the banner on do not mean fewer people were in the store. More in [Shopify cookie banner and privacy](/blog/shopify-cookie-banner-datenschutz).

Not everything matches inside Shopify either: the number of converted sessions can be lower than the number of orders when a customer orders several times in one session. And the **Customers over time** report only counts customers with an order, while the customer list also includes newsletter subscribers who never bought.

My recommendation: decide which source answers which question. Orders and sales from Shopify, because the orders themselves live there. For sessions, pick one service and stick with it. Trends inside one service tell you more than a comparison between two services.

## Since September 2026 Shopify counts sessions differently

Between 21 and 23 September 2026, Shopify changed how sessions are measured, according to the Help Center:

- A session no longer ends at midnight (UTC). It continues with the visitor's activity.
- Some sessions without a pageview are now counted, for example when someone lands directly in the checkout from a cart link.
- Identified bot sessions are filtered out of session reports by default. In some reports you can change that with the **Human or bot session** filter.

The result: sessions and conversion rate may have changed since that date without anything changing in the store. When bot sessions drop out, the conversion rate goes up arithmetically. Orders, sales and customer counts are not affected, according to the Help Center.

For comparisons this means: do not put periods before and after the update directly side by side. The Help Center recommends using the data after the update as a new baseline and always reviewing orders and sales alongside. Most merchants do not need to do anything, the Help Center says. If you received a message about your storefront, for example with a headless store, pass it to your developer.

## Common mistakes when reading the numbers

- **Windows that are too short.** A few days fluctuate strongly. The Help Center suggests about 30 to 90 days and a comparison with a period that had similar marketing activity.
- **Confusing impressions with sessions.** A pop-up or a social network counts displays, Shopify counts visits. One visitor can generate many impressions in one session.
- **Looking at conversion rate without sales.** The rate depends on the number of sessions. Always check orders and sales next to it.
- **Missing the warning icons.** When data is delayed or incomplete, Shopify shows an icon on the card or the report, according to the Help Center. Do not base a decision on that number then.
- **Deleted data.** If you delete an order, a customer or a product, the Help Center says its data disappears from the reports too.

## Checklist

1. Date range and comparison on the dashboard chosen on purpose?
2. Cards reduced to the metrics you really look at?
3. Clear which source counts for sales and which for sessions?
4. Cookie banner active and its effect on sessions understood?
5. Comparisons across 21 to 23 September 2026 marked?
6. **Sessions by referrer** and **Sessions by landing page** reviewed once a month?
7. **Searches with no results** checked and product titles adjusted?
8. Staff have the **Analytics** permission if they should see reports?

## How I handle it

The Shop-Check only uses publicly visible data. I do not see your analytics in it. When the numbers raise a question, such as a drop in sessions or a landing page that loses visitors, I look at the page from the outside: load time, structure, path to the cart. Shopify has its own reports for speed measurements, more in [Shopify store optimisation](/blog/shopify-shop-optimieren-lassen).

## Frequently asked questions

**Where do I find reports in Shopify?** In the admin under **Analytics > Reports**. The overview with the cards sits directly under **Analytics**, the real-time view under **Analytics > Live View**.

**What is the difference between sessions and visitors in Shopify?** A session is one visit and ends after 30 minutes of inactivity. A visitor is one device. The same visitor can have several sessions, so the number of sessions is usually higher.

**Why does Shopify show different numbers than Google Analytics?** The services define sessions differently, Google only counts with JavaScript and cookies enabled, and purchases are attributed differently. Time zones and the cookie banner add to that. The Shopify Help Center describes these differences as expected.

**Why did my conversion rate change in September 2026?** Shopify changed session measurement between 21 and 23 September 2026 and filters out identified bots. Conversion rate is calculated from sessions and can change even though orders and sales stayed the same.

**Can I export Shopify reports?** Yes. In the report through the menu and **Export**, usually as CSV. A report displays at most 1,000 rows, the export contains all of them. For a PDF you print the report.

## Numbers that lead to decisions

Send me your store address for the [free Shop-Check](#contact): I look at the pages where visitors enter and tell you where the path to purchase gets stuck. Regular care and changes to the store fit [Shopify support and maintenance](/services/shopify-betreuung).

**Read next:** [Shopify abandoned checkouts](/blog/shopify-abgebrochene-checkouts) · [Shopify cookie banner and privacy](/blog/shopify-cookie-banner-datenschutz) · [Slow Shopify store?](/blog/slow-shopify-store) · [Shopify menus and navigation](/blog/shopify-menue-navigation) · [Shopify staff accounts and permissions](/blog/shopify-mitarbeiterkonten-berechtigungen) · [Visitors but hardly any sales](/blog/shopify-besucher-kaum-verkaeufe)

*[Kiril Karatitsyn](/about), Shopify developer in Germany*
