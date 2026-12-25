---
publishedAt: 2026-12-03
title: "Shopify staff accounts and permissions: your team, roles and access for developers"
seoTitle: "Shopify staff accounts: add users, roles, permissions"
date: 3 December 2026
readingTime: 7 min
excerpt: "How to add staff in Shopify: how many users your plan allows, which roles exist, how developers get access through a collaborator account and what to do when someone leaves. With a checklist."
image: /og/projects/orska-rituals.jpg
topic: support
tags:
  - Shopify
  - Staff
  - Permissions
  - Security
---

You add staff in Shopify under **Settings > Users**: you invite the person by email and give them a role that decides what they can see and do in the admin. Developers and agencies don't get a regular user but a collaborator account. This article explains how many users your plan allows, which roles exist, and how to grant and remove access safely. The source is the Shopify Help Center, as of December 2026.

## Why every person needs their own account

The Shopify Help Center is clear: the store owner should not share their login with anyone, including their own staff. Everyone who works in the store should have their own account with suitable permissions. There are three practical reasons:

- **Permissions by task.** Someone who only handles orders doesn't need access to payouts or billing details.
- **Traceability.** Changes show up in the log under the name of the person who made them.
- **A clean exit.** When someone leaves, you suspend exactly that account. A shared password would have to be changed everywhere.

## How many users your plan allows

The number of user accounts depends on your plan. According to the Help Center:

- **Basic and Starter:** no additional users. If you need staff in the admin, you have to move to at least **Grow**.
- **Grow:** up to 5 users.
- **Advanced:** up to 15 users.
- **Shopify Plus:** unlimited.

Not counted: the store owner, **collaborator accounts** of partners and freelancers, and POS-only staff for Shopify POS (this needs at least one location on POS Pro). If you move to a plan with fewer seats, Shopify suspends the accounts over the limit: pending invitations first, then the accounts that have been inactive the longest.

## Inviting staff: step by step

1. In the admin, open **Settings > Users** and click **Add users**.
2. Select **Admin user** and enter the email address. The invitation and future store notifications go to this address.
3. Under **Secure sign-in method**, a secure sign-in (passkey or two-step authentication) is required by default. Leave it on.
4. Under **Roles**, assign one or more roles or create a new role.
5. Check the **Permission summary** to see which permissions add up in the end, then save.

The invitation is valid for 7 days. If it isn't accepted, remove the user and invite them again. Until then the user is listed as **Pending**.

## Understanding roles and permissions

A role bundles the permissions for a job. A user with several roles gets the sum of all permissions. You manage roles under **Settings > Users > Roles**. Shopify ships some predefined roles that you can edit or delete:

- **Online store editor:** Home, Online store, Content and Files (without delete).
- **Customer support:** Orders and Draft orders.
- **Merchandiser:** Products, Catalogs, Content and Files (without delete).
- **Marketer:** Marketing and Customers.

There are also roles managed by Shopify that can't be changed: **Store owner** (complete access, exactly one per store) and **Administrator** (almost everything, can be given to several people). In a single store not on Plus, only the owner and administrators can manage users and roles.

### Sensitive permissions

Some permissions open private data, such as **Customers > Request data**, **Finance > Edit billing payment methods and pay invoices** or **Finance > Manage other payment settings**. Shopify advises giving them only to your most trusted people and spreading sensitive tasks across several roles and people, so that no single account can do everything.

My rule of thumb, not a Help Center requirement: start with the smallest role that fits and add permissions when someone hits a limit. The opposite, too many permissions, is rarely noticed.

## Access for developers and agencies: collaborator accounts

Freelancers and agencies working as Shopify Partners get access through a **collaborator account**, not through your password and not through a regular user seat. According to the Help Center:

- The partner sends an **access request** from their Dev Dashboard. You get an email and see the request under **Settings > Users** with the **Requests** status.
- The request comes with an auto-generated role holding the requested permissions. Before you accept, you can cut it down, rename it or replace it with your own roles.
- Under **Users > Security** you find a **4-digit code**. Only someone with this code can send a request. **Generate new code** makes old codes invalid.
- For some requests Shopify shows details about the partner: since when the partner account exists, which country the request came from, sometimes marked **(possible VPN)**. Shopify stresses that these details don't guarantee identity or quality.
- Collaborators need a secure sign-in, have no access to Shopify POS, can't become the owner and, in a single store, can't get the **Administrator** role.
- If a collaborator doesn't log in for 90 days, their access expires automatically. You can restore it with **Actions > Reactivate user**.

If you don't expect a request or don't recognise the sender, the Help Center says not to accept it. If a partner asks for permissions that feel too broad, ask why they need them. How to hand a job to a developer safely overall is covered in [Shopify theme customisation](/blog/shopify-theme-customization). How working with me runs is described under [Shopify freelancer](/services/shopify-freelancer).

## When someone leaves the team

For staff there are two options:

- **Suspend:** the person can no longer log in, and you can reactivate the account later via **Actions > Reactivate**. Shopify recommends suspending unused accounts for security.
- **Remove:** the account is gone permanently, and this can't be undone. If several people share one account, create a separate account for the remaining person first.

If someone lost a device they were logged in on, you can choose **Revoke Access** next to the device on their user page. They then have to log in again.

You remove collaborators from the user list as well. Their name and actions stay visible in the activity log and order timelines. For new access, the partner has to send a new request. How an orderly change of developer works is described in [Switching your Shopify developer](/blog/shopify-entwickler-wechseln).

## Two-step authentication and oversight

- **Require secure sign-in.** It's required by default for new users. It applies per person, not per role. If you switch an existing user from "not required" to "required", they are logged out. Agree on the timing first.
- **Two-step authentication belongs to the person's Shopify account.** You can't see or change their phone number or authenticator app. If someone loses their second factor, recovery goes through their own account. Only on Plus with a verified domain can you reset two-step authentication for staff yourself.
- **Required for the owner with Shopify Payments.** Without two-step authentication on the account, payouts can be put on hold, according to the Help Center.
- **Read the logs.** Under **Settings > Users > Security**, the **User management activity log** shows when users and roles were created, changed or deleted. On a user's page you see their five most recent logins with date, IP address, provider, location and browser. Shopify advises checking this regularly for unknown locations or providers.

## Transferring ownership

The owner has complete access, and there is exactly one. Under **Settings > Users** the owner can hand ownership to an existing user. If the store goes to someone outside, for example when it's sold, this runs through **Settings > General**. According to the Help Center, Shopify Payments has to be deactivated first, and a custom domain changes hands separately. Ownership can't be transferred to a collaborator.

## Common mistakes

- The owner login is shared with the team or a freelancer.
- Every staff member gets the **Administrator** role because it's faster.
- Former staff and agencies still have access after the project ends.
- A collaborator request is accepted without reading the requested permissions.
- The plan is downgraded without checking which accounts will be suspended.
- Customer accounts and staff accounts are confused: customer accounts are for buyers in the store, see [Set up Shopify customer accounts](/blog/shopify-kundenkonten-einrichten).

## Checklist

- Everyone in the admin has their own account, nobody uses the owner login.
- Roles match the task, and only a few people have sensitive permissions.
- Secure sign-in is required for everyone, and the owner has two-step authentication on.
- Developers work through collaborator accounts, and the 4-digit code is only shared on purpose.
- When a project ends or someone leaves: suspend or remove the account, remove the collaborator.
- The activity log and login history get a look now and then.

## How I handle it

In the admin I work through a collaborator account with limited permissions, not with your owner login. Which permissions I request depends on the job, and I say beforehand what I need them for. The [free Shop-Check](#contact) needs no access at all and only uses publicly visible data. If you'd like roles and access sorted out as part of ongoing support, that's a case for [Shopify support and maintenance](/services/shopify-betreuung).

## Frequently asked questions

**How do I add a staff member in Shopify?** Under **Settings > Users > Add users**, enter the email address, assign a role and save. The person gets an invitation that is valid for 7 days.

**Why can't I add staff accounts?** The Basic and Starter plans don't include additional users. You need at least Grow. Collaborator accounts for developers also work on Basic.

**Do developers count toward my user seats?** No. According to the Help Center, collaborator accounts of Shopify Partners don't count toward the limit.

**What's the difference between administrator and owner?** The owner has complete access, and there is only one. Administrator is a role with almost all permissions that several people can hold. In a single store you can't give it to a collaborator.

**What happens to a developer's access after the project?** Remove the collaborator account. If you don't, access expires once the developer hasn't logged in for 90 days.

## Put your store access in order

Send me your store address for the [free Shop-Check](#contact): I look at what stands out from the outside and tell you what I would tackle. Ongoing care, access and updates belong to [Shopify support and maintenance](/services/shopify-betreuung).

**Read next:** [Shopify maintenance and support](/blog/shopify-wartung-betreuung) · [Switching your Shopify developer](/blog/shopify-entwickler-wechseln) · [Set up Shopify customer accounts](/blog/shopify-kundenkonten-einrichten)

*[Kiril Karatitsyn](/about), Shopify developer in Germany*
