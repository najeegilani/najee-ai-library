# Claude Code Cold Email Masterclass: Build the Full System for Your Agency
Author: Michel Lieben (@MichLieben), ColdIQ
Source: https://x.com/MichLieben/status/2125591051050303703
Article: https://x.com/i/article/2125579530660454400
Saved: 2026-11-25 (note: code/prompt blocks were images in the article and are not captured)

This is literally it, the simplest way to run cold email for your agency in Claude Code.You tell it who to find and what to say, and you get a campaign you can review and launch.

Claude Code can give your agency a cold email campaign from 1 prompt, with the leads, their emails and the copy waiting in Instantly. Start with the people who engage with your posts, add companies that look like your best client, and test each list with 20 to 25 leads.

We grew ColdIQ to $7M ARR running GTM for 275+ B2B companies, and by the end almost all of it ran from Claude Code. An advanced campaign used to take our GTM engineers 2 days. It came down to 1 prompt and 20 minutes of agents working.

It saves that time because the ColdIQ MCP brings the data into Claude Code, so the list, the emails and the copy are done in 1 place. Your job is the angle and the final say.

You'll leave with 2 campaigns to review and launch, the prompts behind them and a cheat sheet for all 9 steps.

 

 

Cold email in Claude Code, in plain English

Claude Code is an AI agent. An MCP is a connector, and ours lets that agent use many data tools and their APIs from 1 place. Here's who does what:

 

The most complex part is the angle and the copy, so Steps 1 and 2 come before any tool.

 

Step 1. Pick 1 small offer and 1 ongoing offer

The goal: know what each campaign sells before you open Claude Code.

A small offer is a one-time job with a clear end. An ongoing offer is paid every month. The agency in my example sells LinkedIn profile makeovers and monthly infographics. A makeover is a good way to start, and sometimes those clients keep working with the agency afterwards. I think the monthly work has made their clients more money than the makeovers.

Give each offer its own campaign:

Small offer → Campaign 1. These people engaged with posts about that offer, which makes it relevant to them.

Ongoing offer → Campaign 2. Open with your best client's numbers, because the list is made of companies like that client.

The agency owner only goes after people who already believe the service matters, and who have something to improve.

Fill in this card in any notes app. It becomes offers.md in Step 4:

 

 

 

Step 2. Write down what already works by hand

The goal: save the messages that get you replies, so the agent can repeat what works.

Here's how the agency owner does it:

Start with warm people. They've interacted with a post, or you talked once when you connected.

Read their profile. See what their business does and how the profile looks.

Name 1 thing you'd improve. For a makeover: no clear call to action, no featured section, or nothing that says what you do at a glance.

Be friendly and direct. Skip the random questions that lead up to a pitch.

Give them an easy way out. "Happy to help whenever it's the right time."

I think people reply because they've most likely seen a few of your posts. You've also made a good observation about their profile, which makes it feel personal.

Write your version. It becomes what-works.md in Step 4:

 

 

 

Step 3. Split LinkedIn and email

The goal: protect the account that already brings you clients.

LinkedIn outreach converts very well, and there are tools that automate it. LinkedIn's rules forbid that kind of software, and accounts using it can be restricted or shut down. I have around 84,000 followers and I can't risk that on my own account.

Let AI research your best potential clients, then message them on LinkedIn yourself. Email the rest through Instantly.

Set up the sending side today, because new mailboxes need at least 2 weeks of warm-up. During warm-up, Instantly helps build the new address's reputation before your campaigns start.

Create your Instantly and ColdIQ accounts.

Buy secondary domains that redirect to your main one. Keep your main domain out of cold email.

Put 2 mailboxes on each domain. In the ColdIQ marketplace you choose Google, type a keyword like your agency's name, pick from the suggested domains, then choose the sender names.

Connect the mailboxes to Instantly and turn on warm-up.

Plan for 25 to 30 emails a day from each one.

 

 

 

Step 4. Connect the tools

The goal: let Claude Code use the ColdIQ data and your Instantly account.

Open the Terminal app (PowerShell on Windows) and install Claude Code. You need a paid Claude plan or a Console account.

 

On Windows the line is irm <https://claude.ai/install.ps1> | iex.

Close that window and open a new one. In Instantly, create an API key under Settings > Integrations > API Keys, with access to accounts, campaigns and leads. Put it in place of YOUR_API_KEY and run these lines 1 by 1:

 

Log in when it asks. Inside Claude Code, type /mcp , choose plugin:coldiq:coldiq and select Authenticate. Then paste your 2 cards and test everything:

 

You should see your mailboxes and a short list of tools. From here you describe the task and ColdIQ routes it. For example:

 

 

 

Step 5. Plan Campaign 1: people who engaged with your posts

The goal: a list of up to 25 people who engaged and could buy.

Choose 3 posts about your small offer. The agency owner also had a post about their dog with plenty of likes, and some of those people might just like dogs. We used a profile makeover, a personal brand checklist and a post about banners, because all 3 are relevant to a makeover offer.

Keep the likely buyers. Some people who engage might not have the budget, and others don't post. I'd keep 2 groups, and our test used the first one:

C-level executives, and directors or higher in revenue roles like sales, marketing and growth.

People with more than 5,000 followers who post.

While it worked, the agent pointed out that a lot of the people on 1 post were LinkedIn designers and ghostwriters, so this prompt leaves competitors out. Fill in the brackets and keep it for Step 7:

 

 

 

Step 6. Plan Campaign 2: companies like your best client

The goal: show your best client's results to companies like them.

This is one of my favorite campaigns to run. Take the client with the best results, ideally a big name, and find very similar companies. Here the best client was ColdIQ, back when it was a cold email agency, so we looked for cold email and lead generation agencies. Most of them probably know the name.

The email has 4 parts:

The proof: what you did for a company like theirs, and the results.

The link: why it's relevant to them.

The activity line: a true detail about how often they post, in 2 versions.

The ask: a quick chat on 1 of 2 days. Giving exact days was the agency owner's idea, and it saves people from thinking about when.

 

Fill in the client, the work and the results yourself. The agent adds the rest for each person, and Instantly keeps the activity line as a variable, so each person sees 1 version.

Posts are easy to count for a LinkedIn service. For another service, count something people can see online, put it in lines 4 and 5 of the prompt, and rewrite the 2 activity lines to match:

 

Here's the prompt, also for Step 7:

 

 

 

Step 7. Run both agents side by side

The goal: get both campaigns into Instantly as drafts.

Keep the Step 4 terminal open. Open a second window and go to the same folder:

 

Then:

Paste the Campaign 1 prompt in the first window and the Campaign 2 prompt in the second.

Stay for the first few minutes. Read the credit estimates and approve the tools it asks for. Say no to anything that launches a campaign.

Go for a walk. The time depends on how complex the workflow is.

Come back and correct whatever you don't like.

Campaign 2 finished first for us, so we reviewed it while the other agent kept working.

 

 

Step 8. Check the facts and fix the copy

The goal: correct every line you wouldn't send yourself.

Open a few leads in Instantly and compare each line with the real profile. The agent wrote that 1 person had posted 6 times in a month, and we counted 6 or 7 by hand. It said another person posts a lot, and their profile showed the same.

The Campaign 2 copy was pretty good from the first draft. Campaign 1 needed 3 fixes:

Free work. The first email and the follow-up both offered something for free. The agency has plenty of proof, so a call where they show the direction they'd take is enough.

Too precise. It named the post they'd engaged with, which my prompt had asked for, and their own latest post too. We made it vaguer and more relaxed.

Long sentences. Each one carried too much information.

 

Paste this in the Campaign 1 terminal:

 

Reload the page in Instantly and read it again, subject line included. 1 line in our new version still sounded a bit too AI, and you can change a line like that by hand. Then paste this in both terminals, 1 at a time:

 

 

 

Step 9. Scale it and launch

The goal: extend both lists with the copy you approved, then launch.

You've approved both tests and can ask for the full lists now. Close 1 terminal and paste this in the other. A bigger list can take 15 to 20 minutes or longer.

 

Check these before you press Launch in Instantly:

Your warmed mailboxes are selected, with at least 2 weeks of warm-up and a health score above 90%.

Each mailbox sends 25 to 30 emails a day across both campaigns.

The schedule and the time zone are yours.

Your Instantly plan has room for the list.

You've read a sample of the new leads, the subject lines and the follow-ups.

Our build stopped at the drafts, so I have no reply numbers to share from it yet.

 

 

Your system on 1 page

 

You can ask for almost every change in the chat. Reload the draft in Instantly afterwards and read it again.

To build it, fill in the offer card today and connect the ColdIQ MCP to Claude Code.

P.S. New ColdIQ accounts get up to 1,450 free credits at coldiq.com.

