// Source: December Calendar, rows 6 through 36 of the UENI campaign spreadsheet.
const GIFTS = [
  {
    "day": 1,
    "title": "Pick one December sales goal",
    "tool": "Google Sheets",
    "instructions": "Choose bookings, quote requests, or orders. Write down a target, your current count, and the one offer you’ll promote first.",
    "benefit": "A single goal tells you where to spend your limited marketing time.",
    "url": "https://sheets.google.com/",
    "access": "Free with a Google account",
    "action": "Open Google Sheets"
  },
  {
    "day": 2,
    "title": "Find an offer people search for",
    "tool": "Google Trends",
    "instructions": "Compare two seasonal phrases in your market, such as “gift baskets” and “corporate gifts.” Use a relevant phrase in your offer title if it fits what you sell.",
    "benefit": "Seeing when interest rises helps you time a promotion.",
    "url": "https://trends.google.com/trends/explore",
    "access": "Free",
    "action": "Explore Google Trends"
  },
  {
    "day": 3,
    "title": "Get found on Apple Maps",
    "tool": "Apple Maps via Apple Business",
    "instructions": "Search for your business in Apple Maps. In Apple Business, claim the existing place or add an eligible location. Verify your hours, phone number, and website.",
    "benefit": "Customers can find your business and get accurate directions or contact details from Apple Maps.",
    "url": "https://business.apple.com/",
    "access": "Free. Verification may be required.",
    "action": "Open Apple Business"
  },
  {
    "day": 4,
    "title": "Find one fix for your website",
    "tool": "UENI Website Audit",
    "instructions": "Enter your website address. Open the results, choose one issue affecting customers, and tackle it first. For example, check a slow page or clarify a service description.",
    "benefit": "A quick audit helps you prioritize a fix that can make the site easier to use or find.",
    "url": "https://tools.ueni.com/website-audit/",
    "access": "Free audit. Some extra insights ask for email.",
    "action": "Run a website audit"
  },
  {
    "day": 5,
    "title": "Make one clear December offer",
    "tool": "Canva",
    "instructions": "Choose a free template. Add one offer, one deadline, and one action. Try a January booking bonus, a gift bundle, or a local pickup special.",
    "benefit": "One clear offer is easy to recognize across your website, email, and social posts.",
    "url": "https://www.canva.com/",
    "access": "Free templates available",
    "action": "Open Canva"
  },
  {
    "day": 6,
    "title": "Create a branded social post in Pomelli",
    "tool": "Google Labs Pomelli",
    "instructions": "Enter your business website to create a brand profile. Choose a campaign idea or describe your December offer, generate a social graphic and caption, then review and download them to share.",
    "benefit": "Start with your own colors and style so you can create a post without staring at a blank page.",
    "url": "https://labs.google.com/pomelli/about/",
    "access": "Free Google Labs experiment, ages 18+, availability varies by country.",
    "action": "Try Pomelli"
  },
  {
    "day": 7,
    "title": "Bring back past customers",
    "tool": "MailerLite",
    "instructions": "Send one email to customers who agreed to receive marketing. Remind them what they bought or booked, then give them one relevant reason to return and one link.",
    "benefit": "Past customers already know your business and may have a reason to buy again.",
    "url": "https://www.mailerlite.com/",
    "access": "Free plan available, limits apply",
    "action": "Open MailerLite"
  },
  {
    "day": 8,
    "title": "Find questions your customers are asking",
    "tool": "FindQuestions",
    "instructions": "Enter a specific service or product, such as roof repair, and request the ideas by email. Pick one real customer question and answer it in a post, video, or website FAQ.",
    "benefit": "Start with a question people already ask so your content speaks to a real customer need.",
    "url": "https://findquestions.com/",
    "access": "Free. The form asks for your name and email and includes a marketing consent checkbox.",
    "action": "Try FindQuestions"
  },
  {
    "day": 9,
    "title": "Claim your Bing listing",
    "tool": "Bing for Business",
    "instructions": "Search for your business, claim the existing listing or add it if missing, then check the website, phone, hours, and service area.",
    "benefit": "Accurate information helps people who search on Bing reach the right business.",
    "url": "https://www.bing.com/forbusiness/help/createYourListing?setlang=en-US",
    "access": "Free for eligible listings",
    "action": "Open Bing for Business"
  },
  {
    "day": 10,
    "title": "Show your work in 20 seconds",
    "tool": "Instagram Edits",
    "instructions": "Import three phone clips of a finished job or product demo. Trim them into a 20 second video, add captions, and end with how to order or book. Share it as a Reel or export it.",
    "benefit": "A short demo shows what customers can expect and gives them a clear next step.",
    "url": "https://about.fb.com/news/2025/04/introducing-edits-streamlined-video-creation-app/",
    "access": "Free mobile app. Instagram account needed.",
    "action": "Explore Instagram Edits"
  },
  {
    "day": 11,
    "title": "Answer a question on Reddit",
    "tool": "Reddit",
    "instructions": "Find a recent question in a relevant subreddit. Give a useful answer first. If the rules allow and your business is relevant, mention it naturally and make your connection clear.",
    "benefit": "A specific, honest answer shows your expertise where people are already asking for help.",
    "url": "https://www.reddit.com/search/",
    "access": "Free. Subreddit rules apply.",
    "action": "Search Reddit"
  },
  {
    "day": 12,
    "title": "Add a QR code where people already look",
    "tool": "Adobe Express QR Code Generator",
    "instructions": "Make a QR code for a booking, order, or review page. Scan it on your phone before adding it to a receipt, counter sign, or package insert.",
    "benefit": "People can reach the page without typing a web address.",
    "url": "https://www.adobe.com/express/feature/image/qr-code-generator",
    "access": "Free generator",
    "action": "Create a QR code"
  },
  {
    "day": 13,
    "title": "Ask three customers for a Google review",
    "tool": "Google review link",
    "instructions": "Open the Google Business Profile UENI set up for you. Select Read reviews, then Get more reviews. Share the link privately with three recent customers and ask for honest feedback without incentives.",
    "benefit": "Recent reviews help people decide whether to call, visit, or request a quote.",
    "url": "https://support.google.com/business/answer/3474122?hl=en",
    "access": "Free using your existing profile.",
    "action": "Get your review link"
  },
  {
    "day": 14,
    "title": "Show one product on Google",
    "tool": "Google Merchant Center",
    "instructions": "If you sell eligible products online, add one bestseller and check its price, availability, and shipping details for free listings. If you sell services, feature your most requested service on your website instead.",
    "benefit": "A detailed listing or service page gives buyers somewhere to go when they’re ready to act.",
    "url": "https://support.google.com/merchants/answer/13889434?hl=en",
    "access": "Eligible product listings are free",
    "action": "Explore free listings"
  },
  {
    "day": 15,
    "title": "Help someone in a Facebook group",
    "tool": "Facebook Groups",
    "instructions": "Search a local or niche group for someone asking for advice or a recommendation. Share a useful answer. If group rules allow, briefly mention what your business does and why it fits.",
    "benefit": "A helpful reply can introduce your business to people who already need what you offer.",
    "url": "https://www.facebook.com/groups/",
    "access": "Free. Facebook account and group access needed.",
    "action": "Open Facebook Groups"
  },
  {
    "day": 16,
    "title": "Update the Yelp listing people already find",
    "tool": "Yelp for Business",
    "instructions": "Claim your page if appropriate. Verify holiday hours, services or menu, photos, and website. For online only shops, use today to check an existing marketplace profile.",
    "benefit": "Accurate listings save customers from calling the wrong number or showing up when you’re closed.",
    "url": "https://biz.yelp.com/",
    "access": "Free listing, paid upgrades optional",
    "action": "Open Yelp for Business"
  },
  {
    "day": 17,
    "title": "Follow up on three open quotes",
    "tool": "HubSpot CRM",
    "instructions": "Log three open quotes or inquiries in HubSpot or your existing tracker. Send each person a short reply with a concrete next step and set a reminder.",
    "benefit": "A timely reply can recover a sale that stalled after the first conversation.",
    "url": "https://www.hubspot.com/products/crm",
    "access": "Free tools available",
    "action": "Explore HubSpot CRM"
  },
  {
    "day": 18,
    "title": "Get listed with your local chamber",
    "tool": "Local Chamber of Commerce directory",
    "instructions": "Use the chamber finder to locate your local chamber. If you’re a member, request a directory entry with your website and category. If you’re considering joining, ask whether a listing is included and what dues apply.",
    "benefit": "A chamber listing can put your business in front of people looking for local providers and partners.",
    "url": "https://www.uschamber.com/co/chambers",
    "access": "Directory access is free. Listing and dues vary by chamber.",
    "action": "Find your local chamber"
  },
  {
    "day": 19,
    "title": "Share a real photo on your Google Business Profile",
    "tool": "Google Business Profile Posts",
    "instructions": "Open your existing profile, choose Posts, then Add post, and select Update. Add a photo of past work or a customer with permission, plus a short caption. Aim for at least one new post each month.",
    "benefit": "A real photo shows prospective customers what your work looks like and gives them a recent update.",
    "url": "https://support.google.com/business/answer/7342169?hl=en",
    "access": "Free using your existing profile.",
    "action": "Learn how to add a post"
  },
  {
    "day": 20,
    "title": "Claim your BBB Business Profile",
    "tool": "Better Business Bureau directory",
    "instructions": "Search the BBB directory for your business. Claim the existing profile or request a new one if eligible. Confirm your name, website, contact details, and business category.",
    "benefit": "People who check BBB before buying can find your business and see how to contact you.",
    "url": "https://www.bbb.org/get-listed",
    "access": "Free business profile. Accreditation is optional and separate.",
    "action": "Open the BBB directory"
  },
  {
    "day": 21,
    "title": "Track which promotion gets clicks",
    "tool": "Google Campaign URL Builder",
    "instructions": "Paste your offer page URL. Add a source such as newsletter, a medium such as email, and a campaign such as december_offer. Use the tagged link and check results in Google Analytics if it’s installed.",
    "benefit": "You can tell which promotion sent people to your website.",
    "url": "https://ga-dev-tools.google/campaign-url-builder/",
    "access": "Free builder, analytics setup needed for reporting",
    "action": "Build a campaign URL"
  },
  {
    "day": 22,
    "title": "Answer the question you hear every week",
    "tool": "Google Search Console",
    "instructions": "Open Performance and look at Queries for a product or service page. Add a short answer to a relevant question. If you have little data, use a question customers ask you directly.",
    "benefit": "A clear answer gives people the information they need to buy or book.",
    "url": "https://search.google.com/search-console/about",
    "access": "Free, verified website needed for reports",
    "action": "Open Search Console"
  },
  {
    "day": 23,
    "title": "Make your biggest holiday photo lighter",
    "tool": "TinyPNG",
    "instructions": "Upload a copy of a large photo from your offer or product page. Download the compressed copy, check it still looks sharp, then replace the original on your website.",
    "benefit": "Smaller image files can help pages load faster for customers on their phones.",
    "url": "https://tinypng.com/",
    "access": "Free compression available, limits apply.",
    "action": "Open TinyPNG"
  },
  {
    "day": 24,
    "title": "Schedule your holiday availability update",
    "tool": "Meta Business Suite",
    "instructions": "Open Planner and schedule a Facebook or Instagram post. Include holiday hours, when you’ll answer messages, and your next available pickup or booking date.",
    "benefit": "A scheduled post helps customers know when to expect a reply while you take time off.",
    "url": "https://www.facebook.com/business/learn/lessons/introduction-meta-business-suite",
    "access": "Free with connected business accounts.",
    "action": "Explore Meta Business Suite"
  },
  {
    "day": 25,
    "title": "Christmas gift, 5 free social posts",
    "tool": "UENI Social",
    "instructions": "Enter your website or business profile, pick photos and topics, and download five branded posts with captions. Share one this week or save the set for January.",
    "benefit": "Five posts are ready to share when you need them. A paid plan is available for ongoing creation and publishing.",
    "url": "https://get.ueni.com/us/social-media/",
    "access": "Five downloadable posts free, no card needed. Ongoing publishing is paid.",
    "action": "Get 5 free posts"
  },
  {
    "day": 26,
    "title": "Give December shoppers a reason to come back",
    "tool": "Shopify Discounts",
    "instructions": "If you use Shopify, create a January discount code with a clear end date and eligible items. Use a discount you can afford and share it in your order confirmation or receipt. On another platform, use its equivalent.",
    "benefit": "A clear return offer gives customers a reason to shop again after the holidays.",
    "url": "https://help.shopify.com/en/manual/discounts",
    "access": "Requires an existing store with discount tools.",
    "action": "Set up a discount"
  },
  {
    "day": 27,
    "title": "Ask after a purchase how they found you",
    "tool": "Tally",
    "instructions": "Create a one question form asking “How did you hear about us?” Share it with your next five customers or jot down their answers when they tell you in person.",
    "benefit": "Customer answers help you spot referrals and offline sources that link tracking can miss.",
    "url": "https://tally.so/",
    "access": "Free plan available",
    "action": "Try Tally"
  },
  {
    "day": 28,
    "title": "See which channel brought customers to your site",
    "tool": "Google Analytics",
    "instructions": "If Analytics was already installed, open Traffic acquisition for December. Compare where visitors came from and check tracked orders or inquiries if available. Pick one channel to repeat in January.",
    "benefit": "It helps you see which channel is worth your time, especially when you can tie visits to real customer actions.",
    "url": "https://support.google.com/analytics/answer/12923437?hl=en",
    "access": "Free standard Analytics. Requires prior setup.",
    "action": "View the Analytics guide"
  },
  {
    "day": 29,
    "title": "Turn three FAQs into January post drafts",
    "tool": "Google Gemini",
    "instructions": "Paste three common questions and your own answers without customer details. Ask Gemini to turn each into a short post with one next step. Check every claim and edit it into your own voice.",
    "benefit": "Starting with real customer questions gives you specific content ideas you can use on quiet days.",
    "url": "https://gemini.google.com/",
    "access": "Free access available, limits may apply.",
    "action": "Try Gemini"
  },
  {
    "day": 30,
    "title": "Get a second opinion on your January plan",
    "tool": "SCORE",
    "instructions": "If you’re in the US, request a free mentor and bring one offer, one number from December, and one question. Elsewhere, ask a local business adviser or trusted peer.",
    "benefit": "A second perspective can help you decide what to try with the time and budget you have.",
    "url": "https://www.score.org/mentors/",
    "access": "Free US mentoring",
    "action": "Find a SCORE mentor"
  },
  {
    "day": 31,
    "title": "Schedule your first January promotion",
    "tool": "Google Calendar",
    "instructions": "Block time to announce one January offer, reply to inquiries, and check the results. Write the offer and the action you want customers to take in the calendar entry.",
    "benefit": "Putting the work on your calendar makes it easier to carry December’s progress into January.",
    "url": "https://calendar.google.com/",
    "access": "Free with a Google account",
    "action": "Open Google Calendar"
  }
];
