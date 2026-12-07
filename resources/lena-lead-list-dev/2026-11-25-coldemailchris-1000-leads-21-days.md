# How We Speedran Cold Email From 0 to 1,000 Leads In 21 Days

By Christian (@coldemailchris), Wed Nov 25 03:38:06 +0000 2026
Source: https://x.com/coldemailchris/status/2125433821935935578


1,100 positive replies in 21 days, for 1 of our clients.

84,000 cold emails.

66,000 people contacted.

1 positive reply for every 60 people we emailed.

On the best day, 137 positive replies came in.

For most companies, getting to 1,000 leads with cold email takes somewhere between 500,000 and 1 million emails.

The industry average sits around 500 to 1,000 people contacted for every lead, and 500 is what a well run campaign gets.

We did it off 84,000.

That's close to 10X the industry average.

Probably the best campaign I've ever seen in terms of efficiency at scale.

And the list was completely cold, scraped straight off Google Maps.

It almost felt like warm outreach.

The client is a custom foodservice disposables manufacturer we work with at Pipeline.tech.

They make branded cups, bowls, plates and other disposables for restaurants and local businesses.

And the offer itself is really simple.

That's the part I want you to pay attention to.

What made it work is 6 decisions, each 1 made well, stacked on top of each other.

So in this article, I'm breaking down every single 1 of them.

By the end, you'll have:

- The exact market we picked, and why it's the easiest market in B2B right now

- Where the data came from (it's not Apollo, ZoomInfo or Clay)

- The inboxes very few senders know how to reach

- The offer and the free lead magnet that did the selling

- The full email, line by line

- The AI agent that answers every positive reply in 30 seconds

- What it turned into in revenue

- How to copy all of it for your own market

Let's get into it.

## What you need to run this:

[embed: {"data": {"mediaItems": [{"mediaCategory": "DraftTweetImage", "mediaId": "2125432879626743808"}]}, "mutability": "Immutable", "type": "MEDIA"}]

(We run campaigns like this for B2B companies end to end. DM me "1000" if you want us to build yours.)

Here's everything in the stack for this campaign:

- A local market: a product or service sold to businesses that are listed on Google Maps

- A Google Maps scraper: we pulled the businesses with Serper through Clay, and now mostly through Claude Code

- A website email scraper: to pull the info@ and personal emails off each business's site

- EmailBison: for sending and sequencing

- A second EmailBison account: for the personal emails (Gmail, Yahoo and so on), kept separate from the main sending

- An AI image tool: to make the free mockup

- n8n: to score and route replies

- An AI reply agent: trained on proven templates

- HubSpot: with every lead and full conversation synced in

That's it.

## Step 1: Pick a market that isn't getting hammered:

The first decision was the market.

And it's the biggest reason this campaign worked.

B2B SaaS and ecom companies get buried in cold email every single day.

Ecom brands alone get somewhere between 20 and 100 cold emails a day.

Restaurants and local businesses get a fraction of that.

So your email has far less competition in the inbox.

Why local businesses:

- They're a huge market (pretty much the entire restaurant market is a customer for this client)

- They get far fewer cold emails than SaaS and ecom

- The owner is usually the person reading the inbox

This market can take 500,000 to 1 million emails a month for this offer.

So we're only getting started.

The segment you'd never guess:

When we mapped the market for this client, it turned up segments nobody would ever guess.

Megachurches, for example, which go through a huge number of cups.

That's what happens when you map the whole market instead of guessing who the buyer is.

You find buyers your competitors don't even know exist.

How to pick your market:

- Look for a market that buys what you sell, and gets far fewer cold emails than SaaS or ecom

- Check how many of them are listed on Google Maps

- Map every type of business that could buy, and not just the obvious ones

If you sell anything to restaurants, local shops or trades, you're sitting on the easiest cold email market in B2B right now.

## Step 2: Pull the data from Google Maps:

[embed: {"data": {"mediaItems": [{"mediaCategory": "DraftTweetImage", "mediaId": "2125433198347771905"}]}, "mutability": "Immutable", "type": "MEDIA"}]

This data comes from Google Maps, and you won't find it in Apollo, ZoomInfo or Clay's databases.

That's exactly why it works.

The usual B2B databases build their data from LinkedIn.

A lot of restaurant owners and local business owners aren't on LinkedIn.

They're on Google Maps.

So that's where we pulled every business from.

How we built the list:

- Scraped restaurants and local businesses straight off Google Maps

- Started with Serper through Clay

- Now we run most of it through Claude Code

- Pulled each business's website along with the listing

Every business on Google Maps has a name, a category, a location and usually a website.

That's all you need to start.

The general flow:

- List every business category that could buy (restaurants, bakeries, caterers, churches, event venues and so on)

- List every city and town you want to cover

- Search every category in every town, so nothing gets missed

- Pull the name, category, address, phone and website for each business

- Remove duplicates (chains and businesses listed under 2 categories show up more than once)

- Send every website to the email scraper in the next step

The reason you search category by town is coverage.

1 big search for "restaurants" in a state only returns a slice of what's there.

Searching town by town is how you get the whole market.

Why this matters more than the copy:

When your list comes from the same database as everyone else's, you're emailing the same people as everyone else.

When your list comes from Google Maps, you're emailing people the database crowd never reaches.

You can write a great email, and if it goes to the wrong people, it doesn't matter.

The targeting does most of the work before you write a word.

## Step 3: Email the inbox nobody else can reach:

[embed: {"data": {"mediaItems": [{"mediaCategory": "DraftTweetImage", "mediaId": "2125433274088439808"}]}, "mutability": "Immutable", "type": "MEDIA"}]

Here's the part I'd copy first.

When we couldn't find the owner's personal email, we didn't skip the business.

We scraped their website and pulled the info@ email, the help@ email, or any personal email we could find (the Gmail and Yahoo addresses).

And we emailed those.

Why the info@ inbox works at a local business:

At a restaurant or a local business, info@ is usually the owner or the founder.

And they check it every single day.

It's where customer questions land.

It's where catering requests come in.

It's where deals come through.

It's the lifeline of the business.

So it's a really active inbox.

Why nobody else is emailing it:

Very few senders know how to scrape these email addresses off websites at scale.

So the market isn't getting hammered with cold email, and on top of that, the inbox we're reaching is 1 most senders can't get to.

That's 2 layers of untapped.

The first name problem (and why it didn't matter):

With an info@ email, you can't reliably know who's reading it.

Maybe it's the founder.

Maybe it's a manager or a director.

So we dropped the first name completely.

No "Hey John" or "Hey Ali", we just get straight into the email.

And nobody cares.

They just want you to get to the point.

We skipped the variables, and it made no difference.

The personal emails:

We also ran a separate instance sending to the personal addresses we found (Gmail, Yahoo and so on).

That 1 has been doing pretty well too.

It's another half of the market we can tap into.

And the leads from it aren't even counted in the 1,100.

We send those from a separate EmailBison account, so they never touch the main campaign's sending reputation.

## Step 4: Make an offer that's easy to say yes to:

The offer is really simple.

Honestly, there isn't a whole lot that goes into it.

But this market eats it up.

The 2 reasons to switch:

- Smaller minimum orders: a lot of manufacturers in this space make you order 20,000 cups or 20,000 plates, which can run $10K to $20K. This client's minimum order is $5K.

- Faster delivery: the way they've set up their business lets them deliver faster than most.

That's it.

They position themselves as the better manufacturer to go to.

It's cheaper to start, and it gets to you faster.

It makes economic sense, and a restaurant owner gets it in 2 seconds.

The free mockup:

On top of the offer, we added a lead magnet.

A free mockup.

We have AI that makes an image of a cup with the business's logo on it, using the logo from their website.

We'll also ask the prospect to send over the logo they want on it, so we can show them exactly what it would look like.

So the restaurant owner gets to see their own cup, with their own logo, before they've spent a dollar.

Saying yes costs them nothing.

It's basically "might as well, why not?"

The rule:

The email stays short.

The mockup does the selling.

And by "selling", I mean getting that first yes from the prospect.

How to build an offer like this for your market:

- Find the 2 reasons someone in your market would switch to you (price to start, speed, quality, flexibility)

- Say both in 1 line

- Find something you can make for free, with their name or logo on it, before they buy

- Use AI to make it at scale

If what you sell can be shown visually, a free mockup with their logo on it is 1 of the easiest yeses in cold email.

## Step 5: Keep the email stupid simple:

[embed: {"data": {"mediaItems": [{"mediaCategory": "DraftTweetImage", "mediaId": "2125433338198401024"}]}, "mutability": "Immutable", "type": "MEDIA"}]

Here's how the email is built, line by line:

- Subject: "branded cups"

- No first name: because we can't reliably know who reads an info@ inbox

- Line 1: what they make, and that it's for businesses like theirs

- Line 2: the 2 reasons to switch, smaller minimums and faster delivery

- Line 3: the free mockup with their logo on it

Here's the structure as a template you can copy:

"{What you make} for {type of business}.

Smaller minimums than most manufacturers, and faster delivery.

Want me to send over a free mockup with your logo on it?"

That's the whole email.

Why it works:

- A 2 word subject line that says exactly what it's about

- No greeting to slow them down

- The offer in 1 line

- A free thing they can say yes to in 2 seconds

Compare it with the usual manufacturer email:

Weak: "Hi {first name}, we're a leading manufacturer of custom disposables. Can we set up a call to discuss your packaging needs?"

Strong: "Want me to send over a free mockup with your logo on it?"

The weak version asks for a call with a stranger.

The strong version offers them something with their own logo on it.

The rules we run it on:

- Under 65 words

- A 1 to 4 word lowercase subject line

- Plain text, no images, no links in the first email

- A soft ask

- 1 follow up, then new contacts

## The sending setup behind 4,000 emails a day:

A campaign like this lives or dies on whether the emails land in the inbox.

Here are the sending rules we run every campaign on:

- Google inboxes only: we tested Azure for about a year, and it underperformed

- 2 inboxes per domain

- 15 emails a day per inbox, max

- A 14 day warm up, then a ramp from 5 a day up to 15

- A 20% reserve: spare inboxes warmed and ready, so a burnt inbox never stops the campaign

- Inboxes last 3 to 6 months, then they get rotated out

What 4,000 a day takes:

At 15 a day per inbox, 4,000 emails a day takes about 267 inboxes sending at once.

At 2 inboxes per domain, that's about 134 domains.

Add the 20% reserve on top.

That's why volume like this needs a system, and can't be run from a few inboxes on your main domain.

Never send from your main domain:

Your main domain is where your real customer emails, invoices and team emails come from.

If cold email burns it, everything else goes to spam too.

So every cold email goes from separate domains, and the personal emails go from a separate EmailBison account on top of that.

Turn open tracking off:

That's why the dashboard shows 0 opens.

We keep open tracking off, and judge every campaign on replies and interested leads instead.

## Step 6: Let AI answer every reply in 30 seconds:

[embed: {"data": {"mediaItems": [{"mediaCategory": "DraftTweetImage", "mediaId": "2125433396851523584"}]}, "mutability": "Immutable", "type": "MEDIA"}]

Here's where volume breaks a campaign.

When we started, humans were managing the replies.

But the reply volume got so high that it stopped working.

On the day we got 137 positive replies, 1 person managing all of that, especially as we scale, is going to miss leads.

So we switched to the AI reply engine we built at Pipeline.tech.

How it works:

- A reply lands

- An AI agent tags it as positive or negative intent

- If it's positive, the AI reply agent drafts a response

- The response gets sent automatically

- The lead syncs to HubSpot with the full conversation attached

It responds within 30 seconds, consistently.

And it's around 95% accurate.

It makes the odd hiccup, but it's built off proven templates and it's been trained a lot to say the right things.

Why there's no sales call:

For this client, the whole sales process runs over email.

They're not even booking calls.

Local business owners don't really care for Zoom meetings.

They'd rather handle it all over email, and the client's sales reps sometimes call their cell.

So the AI handles the first response, and the conversation moves straight toward an order.

Autonomous vs a button:

For some clients, the AI drafts the reply and the client presses a button to send it, so they can QA it first.

For this client, we let it run on its own.

The volume is high, and we've trained it enough to run freely.

When to use which:

- Fully autonomous: when the sales process is simple and most replies look the same

- A human presses send: when deals are big, buyers are senior, or replies need judgment

Either way, the draft is ready in seconds.

What the agent needs before you switch it on:

- Your reply templates, written and tested by hand first

- The client's offer, case studies and sales assets

- Clear rules for what it should never answer on its own

- A Slack channel where every reply it sends gets logged

Read that log closely for the first few days.

Fix any reply you wouldn't have sent yourself, and add the fix to the template.

The agent is only as good as the templates it's trained on.

When a prospect replies, then goes quiet:

Some prospects reply "interested", then disappear.

We follow up on day 2 and day 4, by email, phone and LinkedIn.

Our bump pattern alternates an asset with a short check in:

- Send a Loom video

- Follow with "did you check out the Loom?"

- Send a Gamma doc

- Follow with "what'd you think of the Gamma?"

When a prospect opens the thread, they see the 2 most recent emails, so both stay easy to answer.

How the replies were handled before the AI:

In the earlier phase of this campaign, every positive reply was scored automatically in n8n, pushed to Slack, synced into HubSpot through OutboundSync and routed round robin to a 5 person sales team the minute it landed.

That phase got 1,061 interested leads in 70 days, at 100K+ emails a month.

86% of those leads qualified in HubSpot.

8 deals closed inside that window.

So these were real buyers.

Lead quality and speed were on par with inbound.

## The numbers, all of them:

[embed: {"data": {"mediaItems": [{"mediaCategory": "DraftTweetImage", "mediaId": "2125433488585179136"}]}, "mutability": "Immutable", "type": "MEDIA"}]

Here's what the dashboard showed for the last 30 days of the campaign:

- Emails sent: 86,570

- People contacted: 67,624

- Replies: 3,060 (4.53%)

- Interested: 1,126

- Bounced: 1,428 (2.11%)

- Unsubscribed: 104 (0.15%)

- Opens: 0

The opens show 0 because we turn open tracking off.

How to read those numbers:

- 4.53% reply rate: 3,060 replies out of 67,624 people

- 1,126 interested out of 3,060 replies: that's 36.8% of everyone who replied saying yes

- 2.11% bounced: worth watching on any scraped list, and the reason to verify addresses before you send

- 0.15% unsubscribed: 104 people out of 67,624, a good sign the email wasn't bothering people

- People contacted per interested lead: 67,624 divided by 1,126 is about 60

That last number is the 1 we judge every campaign on.

Reply rate can go up while leads stay flat.

Contacts per lead tells you what the campaign actually produces.

And here's the 21 day run I filmed the breakdown on:

- Positive replies: 1,100 (almost 1,200 by the end of that day)

- Emails sent: 84,000

- People contacted: 66,000

- People contacted per positive reply: 60

- Daily volume: 4,000 emails a day

- Best day: 137 positive replies

What it turned into:

Before this month, the client was getting around 300 positive replies a month.

At that level, they were closing around 8 deals a month on average.

That was about $40K a month in new revenue.

Because restaurants reorder, each month of deals is worth around $120K over a few years.

They've closed almost $500K this year from cold email.

And this month, they're on pace to almost 5X their positive replies.

Their sales cycle runs 30 to 45 days, so the deals from this run are still coming through.

The honest part:

I can't promise anyone these exact results.

A lot of this is on the client.

They have a great company, and the offer is incredible.

What we built is the system around it: the market, the data, the inboxes, the email and the replies.

## Where this goes next:

At 4,000 emails a day, this campaign sends around 120,000 emails a month.

This market can take 500,000 to 1 million a month for this offer.

So there's room for 4 to 8 times the current volume, without running out of businesses to email.

How we scale it:

- More towns and more categories on Google Maps

- The personal email instance, which is a whole second half of the market

- More inboxes, following the same sending rules

- The AI reply agent, so the extra replies never pile up

Every piece of the system already exists.

Scaling it is mostly adding inboxes and data.

## Why manufacturing offers work so well with cold email:

Manufacturing offers do really well with cold email, and this campaign is the best example we have.

Here's what this 1 had going for it:

- A product the buyer already uses every day: almost every restaurant already buys cups, bowls and plates, so there's nothing new to explain

- A clear reason to switch: a lower minimum and faster delivery are easy to compare against what they have now

- Repeat orders: a restaurant that switches keeps reordering, so 1 yes is worth a lot more than 1 order

- A free sample that sells itself: a mockup of their own cup does more than any paragraph of copy

If your offer has those 4 things, it's built for cold email.

## The 6 decisions, side by side:

[embed: {"data": {"mediaItems": [{"mediaCategory": "DraftTweetImage", "mediaId": "2125433547972345858"}]}, "mutability": "Immutable", "type": "MEDIA"}]

Here's every decision we made:

- Market: local businesses that rarely get cold email, over SaaS or ecom

- Data: Google Maps, over Apollo or ZoomInfo

- Inbox: the info@ inbox the owner checks every day, plus personal emails

- Offer: smaller minimums, faster delivery and a free mockup, over "a quick call"

- Email: 3 lines with no first name

- Replies: answered by AI in 30 seconds

Each 1 is simple on its own.

Stacked together, they did 1 positive reply per 60 people.

## How to copy this for your own market:

This works for anything you sell to businesses that live on Google Maps.

Restaurants, local shops, trades, clinics, gyms, salons, dealerships.

Run it in this order:

- Week 1: pick the market and map it on Google Maps, every type of business that could buy

- Week 1: scrape the websites for info@ and personal emails

- Week 2: write the 2 reasons to switch in 1 line, and build your free visual lead magnet with AI

- Week 2: write the 3 line email, with no first name

- Week 3: launch, with personal emails on a separate sending account

- From day 1: answer every positive reply inside a minute, and bring in an AI reply agent once the volume gets too high for a person

What to watch:

Contacts per lead.

Under 500 is a good range.

If you're at 2,000 to 3,000, keep tweaking the offer or the segment.

This campaign ran at 60.

## The mistakes that would have killed this campaign:

- Pulling the list from LinkedIn databases: the owners aren't there, so you'd be emailing the wrong people

- Skipping businesses with no named owner: that's a big part of the market, and the info@ inbox is often the owner anyway

- Forcing a first name: on an info@ inbox, any name you add is a guess

- Leading with a call: a local owner doesn't want a Zoom meeting with a stranger

- Writing a long email: the mockup does the selling, so the email can be 3 lines

- Answering replies by hand at this volume: on a 137 lead day, leads get missed

- Mixing personal emails into the main sending: keep them on a separate account

## FAQs:

Does this only work for manufacturers?

No.

Manufacturing offers do really well with cold email, but the system works for any offer sold to local businesses.

The 3 things that matter are a market that isn't getting hammered, data from Google Maps, and an offer they can say yes to in 2 seconds.

Why no first names?

Because on an info@ inbox, you can't reliably know who's reading it.

We dropped them completely, and it made no difference.

Is AI writing the emails?

No.

The cold email is a short template.

In this campaign, AI makes the mockups and answers the replies.

How much volume can a market like this take?

For this offer, 500,000 to 1 million emails a month.

We were running 4,000 a day.

What if what I sell can't be shown as a mockup?

Find the free version of your result.

A free audit, a free plan, a free sample, a short demo built on their business.

It just has to be specific to them and easy to say yes to.

The short version:

Pick a market that isn't getting emailed, pull the data from Google Maps, email the inbox the owner actually checks, offer something free with their logo on it, keep the email to 3 lines, and answer every reply in 30 seconds.

That's how you get 1 lead for every 60 people.

Simple as.

[embed: {"data": {}, "mutability": "Immutable", "type": "DIVIDER"}]

- Christian

If you want an in-house GTM team building campaigns like this in a full outbound service that contacts your entire market every 90 days,

DM me "1000" or book a call @ cal.link/chris-article

30,000+ leads and $100M+ in pipeline generated across 100+ B2B companies.

OR, If you're running GTM/outbound yourself, we teach a ton of stuff about GTM and outbound in our community. (Like this article but better)

50+ modules, 3 live calls a week, and direct access to the operators running this at scale.

All going over exactly how to make money/scale with GTM and outbound

Join up @ gtmu.io