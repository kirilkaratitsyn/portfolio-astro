---
publishedAt: 2026-12-02
title: "Set up Shopify menus and navigation: main menu, footer, drop-downs and common mistakes"
seoTitle: "Shopify menu setup: navigation and drop-downs"
date: 2 December 2026
readingTime: 6 min
excerpt: "How to set up a Shopify menu: which menus exist, how to add items, build drop-down menus and why changes sometimes don't show in the store. With a checklist and frequent questions."
image: /og/projects/reserve-kava.jpg
topic: build
tags:
  - Shopify
  - Navigation
  - Menu
  - Theme
---

You edit your Shopify store's menus in the admin under **Content > Menus**. That is where you decide which links appear in the header, the footer and the customer account. Which menu shows in which place is set in the theme. This article explains how the menus fit together, how to create items and drop-downs and what to check when a change doesn't show up in the store. The source is the Shopify Help Center, as of December 2026.

## Which menus a store has

According to the Help Center, a new store has two default menus that appear on every page:

- **Main menu.** Usually a row across the header or a list in a sidebar. Default items: **Home**, **Catalog** (all products) and **Contact**.
- **Footer menu.** Usually across the footer. Default item: **Search**.

If you use [customer accounts](/blog/shopify-kundenkonten-einrichten), there is also a **customer account main menu**. It appears in the store and anywhere the customer account header is used.

Further menus, for example for an extra bar, can be added through the theme's **Header** section settings, depending on the theme. If the theme doesn't offer that, it needs code in the theme. How a menu looks is up to the theme: the same items can display differently in another theme.

## Add, edit and reorder items

Under **Content > Menus** you open a menu and click **Add menu item**. You enter a **Label**, the text visitors see, and pick a destination in the **Link** field. According to the Help Center, these destinations are possible: home page, search, collections, products, pages, blogs and blog posts, policies, customer account pages (orders, profile, settings, apps), external websites and email links in the format `mailto:`.

What to watch out for:

- **Create the destination first.** In most cases the page or collection has to exist before you can link to it. Create a collection first, as described in [Shopify collections and filters](/blog/shopify-kollektionen-filter).
- **Select the destination, don't paste it.** The Help Center warns that changing the URL, or pasting a URL instead of selecting a destination, can break the connection to the item and lead to a 404. For external addresses, wait until the dropdown shows the destination and select it. Pressing Enter or saving straight after pasting doesn't add the link.
- **Deleted destination, deleted item.** If you delete a collection, page or product that is in a menu, the menu item disappears with it. That is the most common reason a link suddenly goes missing.
- **Order.** Items display in the store in the order they're listed. You drag them by the handle (⠿) to a new position.
- **Don't forget to save.** Every action counts as a change. After 200 changes further actions are restricted until you save. Saving resets the counter.
- **External links.** Link protection blocks links to websites that Shopify has identified as fraudulent. For some other websites Shopify asks visitors to confirm before they leave. You add trusted domains under **Online Store > Preferences** in **Trusted domains**.

If your menu contains legal texts, use the link type **Policies**. How those texts come about is covered in [Shopify store policies](/blog/shopify-rechtstexte-richtlinien).

## Building drop-down menus

A drop-down is created by nesting: you drag items below a header item. The header item shows in the main menu, the nested items open below it. According to the Help Center, the top-level item can have up to two levels of nested drop-down menus, so three levels in total. All themes display nested items as drop-downs from the main menu, some also in other places.

In practice:

1. In the main menu, choose an item as the header or add a new one. If it shouldn't link to anything, enter `#` in the **Link** field.
2. Add the items that should open up and drag them by the handle below the header item.
3. Save the menu and test it on desktop and phone.

The Help Center also gives rules that help in daily use:

- **Drop-downs in the footer: test first.** In one place the Help Center says footer menus display only top-level items, in another it describes footer drop-downs with header items using `#`. Check it in your theme instead of relying on either statement.
- **Seven or fewer top-level items** so the menu doesn't get crowded.
- **Descriptive labels**, such as "Shop by Category" for a header item with `#` and "Summer dresses" for an item below it.
- **Header items are often buttons.** In most themes a header item with a submenu opens the drop-down instead of loading a page. According to the Help Center that is intentional, because screen readers can then recognise the structure. If you want an overview page such as "All products", make it the first item in the drop-down.
- **Limits.** A menu can have up to 10,000 items, a store up to 1,000 menus. Items with sub-items count separately.

## When the menu isn't right

The Help Center lists typical causes. This is my order for checking them, the causes come from the Help Center:

1. **Change doesn't appear in the store.** Check whether the theme's **Header** and **Footer** sections use the menu you're editing. Then check whether a **menu app** (for example a "Mega Menu" app) is installed: such apps create their own menu and ignore the one in the admin.
2. **Drop-down isn't shown.** Are the items dragged fully below the header item and indented? Does the theme support that many levels? According to the Help Center all Online Store 2.0 themes support several levels, some older themes don't.
3. **Error "Menu cannot contain nested menus".** According to the Help Center this mostly affects stores created before 2018. Shopify Support can help.
4. **Wrong submenu.** If several navigation points link to the same page, such as the home page, the theme may show the wrong submenu. Each section should have its own destination.
5. **On mobile the header item opens a page.** Then the **Link** field doesn't contain `#`.
6. **Custom code in the theme.** Rolling back the theme code shows whether custom code causes the conflict. How to test changes safely is covered in [Shopify theme customisation](/blog/shopify-theme-customization).

## A structure customers can find

How many items make sense depends on the range. The Help Center's example is that with many products, collections are bundled in a drop-down under a header item. From practice, as my recommendation and not from the Help Center:

- Build the main menu around the questions customers arrive with: what is there, where is help, who are you. Internal terms from your warehouse don't help customers.
- Create the collections first, then the menu. The menu reflects the collections, not the other way round.
- The main menu is not an archive. Rarely used pages belong in the footer.
- After every rebuild, check the menu on a phone. That's where it's decided whether a drop-down is usable.
- The menu also helps search engines find your important pages. Whether your store is found there is covered in [Shopify store not found on Google](/blog/shopify-shop-bei-google-nicht-gefunden). If more than the menu needs work, read [what store optimization covers](/blog/shopify-shop-optimieren-lassen) first.

## Checklist

1. Which menu does the theme use in the **Header** and the **Footer**?
2. Is there a menu app replacing the menu from the admin?
3. Are there at most seven items on the top level?
4. Do header items with a submenu have `#` in the **Link** field?
5. Is there a first item in the drop-down for overview pages?
6. Are all destinations selected, not pasted as URLs?
7. Tested on desktop and phone?
8. After deleting pages or collections, did you check for missing items?

## How I handle it

The [free Shop-Check](#contact) uses publicly visible data only. I see menus the way visitors see them: header and footer on desktop and phone, drop-downs, links that lead nowhere. I don't see the menu in your admin. If a menu needs changes to the theme, such as an extra menu bar or a drop-down that doesn't work on mobile, that is a job for [Shopify theme customisation and redesign](/services/shopify-redesign).

## Frequently asked questions

**Where do I change the menu in Shopify?** In the admin under **Content > Menus**. Which menu shows in the header and footer is set in the theme settings.

**How do I build a drop-down menu in Shopify?** Drag items in the menu below a header item and save. If the header item shouldn't open a page, enter `#` in the **Link** field. According to the Help Center, up to two levels below the header item are possible.

**Why doesn't my menu change show up in the store?** Common reasons: the theme uses a different menu than the one you're editing, a menu app replaces the menu, or you didn't save. Check the **Header** and **Footer** sections in the theme.

**How many menu items make sense?** The Shopify Help Center recommends at most seven items on the top level. Technically a menu can have up to 10,000 items.

**A menu item has disappeared. What happened?** Most likely the linked product, collection or page was deleted. With the destination, Shopify also deletes the menu item.

## A menu that leads visitors to their goal

Send me your store address for the [free Shop-Check](#contact): I look at how visitors navigate your store and tell you what I would change. Bigger changes to the theme belong to [Shopify theme customisation and redesign](/services/shopify-redesign).

**Read next:** [Shopify collections and filters](/blog/shopify-kollektionen-filter) · [Set up Shopify customer accounts](/blog/shopify-kundenkonten-einrichten) · [Shopify theme customisation](/blog/shopify-theme-customization)

*[Kiril Karatitsyn](/about), Shopify developer in Germany*
