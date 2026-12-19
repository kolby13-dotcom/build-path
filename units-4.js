/* Build Path curriculum, Year 2 part 2: niche and offer, RAG, legal and money, getting clients, client projects and training. */
window.UNITS.push(
{id:"u14",year:"Year 2",t:"Niche and offer",d:"Pick who you help and exactly what you sell them.",color:"#0d9488",lessons:[
{id:"u14l1",t:"Why pick a niche",k:"learn",cards:[
{h:"Riches in niches",b:"A **niche** is a specific group of customers. 'I help businesses with AI' is forgettable. 'I set up AI chatbots for dental offices' is memorable, and dentists will believe you understand them.\n\nA niche makes everything easier: you know who to contact, what to say, and you can reuse your work."},
{h:"Good niches for you",b:"Look for businesses that:\n\n- Answer the same questions all day (restaurants, dentists, gyms, salons, auto shops, property managers)\n- Are small enough that the owner makes decisions\n- Have a website already\n- Are nearby, so a parent can come to meetings",tip:"Businesses your family already knows are the easiest start. Who does your family buy from?"}],
q:[["Which pitch is stronger?",["I do AI for everyone","I set up booking and FAQ chatbots for hair salons","I know Python","I'm cheap"],1,"Specific beats general."],
["What makes a business a good first client?",["It answers the same questions all day and the owner decides","It has 10,000 employees","It has no website","It's in another country"],0,"Small, repetitive, reachable."]]},
{id:"u14l2",t:"Choose your niche",k:"do",cards:[
{h:"Research",b:"",steps:["List 10 types of local businesses.","For each, write the 3 questions their staff probably answer most.","Visit 3 real websites from your top 2 types. Does any have a chatbot? Is their FAQ page clear?","Pick ONE niche to start with. Write why in your notes."]},
{h:"You can change later",b:"Your niche isn't forever. Start with one, learn, and adjust after 3 to 5 clients."}],
q:[["How many niches should you start with?",["One","Ten","All of them","None"],0,"Focus wins."]]},
{id:"u14l3",t:"Build your offer",k:"learn",cards:[
{h:"An offer is a package",b:"An **offer** says exactly what the client gets, for what price, by when. Example:\n\n**Salon Assistant Starter, $600**\n- AI chatbot on your website that answers your top 25 questions\n- Sends booking questions to your booking page\n- 1-hour training for your staff\n- 30 days of free tweaks\n- Then optional care plan, $99/month"},
{h:"The ladder",b:"Offer a few levels:\n\n1. **Starter**: an AI training workshop for staff (easy yes, builds trust)\n2. **Core**: chatbot or automation setup\n3. **Ongoing**: monthly care plan\n\nMany clients start small and move up."},
{h:"Write yours",b:"",steps:["Write your Starter, Core and Ongoing offers for your niche, with prices.","Have a parent read it and ask: 'Would you understand what you're buying?'"]}],
q:[["What must an offer include?",["What they get, price, and timing","Your life story","Code samples","Nothing specific"],0,"Clarity sells."],
["Why have a starter offer like a workshop?",["It's an easy first yes that builds trust","It's the most profitable","It's required","It replaces everything"],0,"Low risk for the client."]]},
{id:"u14w",t:"Unit 14 quiz wall",wall:true,cards:[{h:"Quiz wall: Niche and offer",b:"Score 80% or more to unlock Unit 15."}],
q:[["What's a niche?",["A specific customer group","A coding language","A price","A website"],0,"Who you serve."],
["Best first niche trait?",["Repetitive questions and a reachable owner","Huge company","No website","Far away"],0,"Easy to help and reach."],
["An offer includes...",["Deliverables, price, timing","Only price","Only a logo","Nothing"],0,"Be exact."],
["The offer ladder is...",["Starter, Core, Ongoing","Free, free, free","One giant package","Random"],0,"Easy entry, then grow."],
["When can you change niche?",["After learning from a few clients","Never","Every day","Before starting"],0,"Adjust with evidence."]]}
]},

{id:"u15",year:"Year 2",t:"RAG: AI that knows the business",d:"Teach a chatbot a client's documents with embeddings and retrieval.",color:"#9333ea",lessons:[
{id:"u15l1",t:"Why RAG",k:"learn",cards:[
{h:"Too much to fit",b:"A small business's FAQs fit in a system prompt. But a property manager with 200 pages of rules, or a store with 5,000 products? Too much to send every time, and too expensive.\n\n**RAG** (Retrieval-Augmented Generation) solves this: find only the few pieces of text relevant to the question, and give just those to the AI."},
{h:"The three steps",b:"1. **Retrieve**: search the client's documents for passages related to the question.\n2. **Augment**: add those passages to the prompt.\n3. **Generate**: the AI answers using them.\n\nThis is what most 'custom AI trained on your data' products really are. No new model training needed."}],
q:[["What does RAG do?",["Finds relevant passages and gives them to the AI","Trains a brand new model","Makes the AI faster","Deletes data"],0,"Retrieve, augment, generate."],
["When do you need RAG?",["When documents are too big for the prompt","Always","Never","Only for images"],0,"Small FAQ lists can go straight in the prompt."]]},
{id:"u15l2",t:"Embeddings",k:"learn",cards:[
{h:"Meaning as numbers",b:"An **embedding** turns text into a list of numbers that captures its meaning. Texts with similar meanings get similar numbers, even with different words.\n\n'When do you close?' and 'What are your hours?' end up close together. That's how RAG finds the right passage."},
{h:"Chunks",b:"You split documents into **chunks** (a few paragraphs each), embed every chunk once, and store them. When a question arrives, you embed the question and find the closest chunks.",tip:"Chunk size matters. Too small loses context; too big wastes tokens. A few hundred words is a common start."},
{h:"Vector databases",b:"A **vector database** stores embeddings and finds the closest ones fast. Beginner-friendly options include **Chroma** (runs on your computer) and hosted options. Embedding models come from several providers; check the docs for current choices."}],
q:[["What's an embedding?",["Numbers that capture text's meaning","A picture","A password","A web page"],0,"Similar meaning, similar numbers."],
["Why split documents into chunks?",["So you can retrieve just the relevant parts","Python requires it","To delete them","For style"],0,"Send only what's needed."]]},
{id:"u15l3",t:"Project: document Q&A bot",k:"do",cards:[
{h:"Build a small RAG bot",b:"",steps:["Write 3 pretend business documents as .txt files (policies, services, FAQs), 1 to 2 pages each.","Run `pip install chromadb anthropic python-dotenv`.","Split each document into chunks by paragraphs.","Add the chunks to a Chroma collection (it can create embeddings for you with a built-in default model).","For each question: query the collection for the 3 closest chunks, put them in the prompt, and ask Claude to answer only from them.","Make the bot say which document it used."],code:"import chromadb\ndb = chromadb.Client()\ndocs = db.create_collection(\"business\")\ndocs.add(ids=[\"p1\", \"p2\"], documents=[\"Refunds within 30 days...\", \"We open at 9am...\"])\nhits = docs.query(query_texts=[\"When can I get my money back?\"], n_results=2)\ncontext = \"\\n\\n\".join(hits[\"documents\"][0])\nprompt = f\"Answer using only this information:\\n{context}\\n\\nQuestion: ...\""},
{h:"Test it",b:"",steps:["Ask 10 questions whose answers are in the documents.","Ask 3 whose answers aren't. It should say it doesn't know.","Write what failed and how you fixed it in the README."]}],
q:[["Why tell the AI to answer only from the retrieved text?",["To reduce made-up answers","To be faster","To use fewer files","No reason"],0,"Grounded answers."],
["Why show which document was used?",["Users and clients can check the answer","It looks cool","Required by Chroma","It's free"],0,"Citations build trust."]]},
{id:"u15l4",t:"Keeping it accurate",k:"learn",cards:[
{h:"RAG can still fail",b:"- The search finds the wrong chunk.\n- The right info isn't in the documents.\n- Documents are out of date.\n\nYour job: test with real questions, fix chunks, and set up a way for the client to update documents."},
{h:"An evaluation list",b:"Keep a list of 20 to 50 real questions with correct answers for each client. After every change, run them all and check. This is called an **eval**, and it's how professionals know a change made things better, not worse."}],
q:[["What's an eval?",["A saved list of test questions and correct answers you rerun after changes","A virus","A price","A Python error"],0,"Measure, don't guess."]]},
{id:"u15w",t:"Unit 15 quiz wall",wall:true,cards:[{h:"Quiz wall: RAG",b:"Score 80% or more to unlock Unit 16."}],
q:[["RAG stands for?",["Retrieval-Augmented Generation","Random AI Generator","Rapid App Growth","Real AI Guide"],0,"Retrieve, augment, generate."],
["Embeddings capture...",["Meaning","Colors","File size","Passwords"],0,"As numbers."],
["Chroma is a...",["Vector database","Language","Browser","Host"],0,"Stores embeddings."],
["Does RAG train a new model?",["No, it retrieves text for an existing model","Yes, always","Only on Mondays","Only for images"],0,"No training needed."],
["Bot answers wrongly from old info. Fix?",["Update the documents and re-add them","Bigger model","Delete the bot","Ignore"],0,"Garbage in, garbage out."],
["What's chunking?",["Splitting documents into pieces","Deleting files","Compressing images","Pricing"],0,"Retrieve pieces."],
["Answer isn't in the docs. The bot should...",["Say it doesn't know and offer contact info","Guess","Crash","Make it up"],0,"Honesty."],
["An eval is...",["A test set you rerun after changes","A bug","A price","A model"],0,"Measure quality."],
["Why cite the source document?",["People can verify","Decoration","Speed","Required"],0,"Trust."],
["Most 'trained on your data' chatbots actually use...",["RAG","Brand new models","Magic","Spreadsheets"],0,"Usually retrieval."]]}
]},

{id:"u16",year:"Year 2",t:"Legal and money (California)",d:"Set up the business properly, with a parent, and handle money safely.",color:"#b45309",lessons:[
{id:"u16l1",t:"Why a parent co-signs",k:"learn",cards:[
{h:"Contracts and minors",b:"In California, contracts signed by someone under 18 can usually be cancelled by the minor. That makes businesses nervous. So for your business:\n\n- A **parent signs or co-signs** client agreements.\n- A parent owns accounts that require 18+ (payment processors, AI developer accounts, some hosts).\n- You do the work and learn everything."},
{h:"This is not legal advice",b:"Laws change and every situation differs. Use this unit as a map, and check details with official California and IRS websites, and ideally an accountant or small-business advisor. Many cities have free small business help centers (search 'SBDC' plus your area)."}],
q:[["Why does a parent co-sign contracts?",["Minors can often cancel contracts, so clients want an adult involved","It's a tradition","To take your money","No reason"],0,"It protects everyone."],
["Where should you double-check legal details?",["Official government sites and an accountant or advisor","A random video","A friend","Nowhere"],0,"Go to the source."]]},
{id:"u16l2",t:"Business structure",k:"learn",cards:[
{h:"Sole proprietorship",b:"The simplest start: a **sole proprietorship**. You (with your parent's help) are the business. No paperwork needed to exist, but:\n\n- If you use a name other than your legal name, file a **Fictitious Business Name (DBA)** with your county.\n- Your **city** may require a business license. Check your city's website.\n- Later, as you grow, an **LLC** can separate business and personal liability. That usually needs an adult and has yearly California fees, so it's a later decision."},
{h:"Your to-do list (with a parent)",b:"",steps:["Decide on a business name and search it online to make sure it's not taken.","Check your county's DBA rules if you'll use that name.","Check your city's business license page.","Save everything in a 'Business' folder."]}],
q:[["Simplest structure to start?",["Sole proprietorship","Corporation","Nonprofit","Franchise"],0,"No formation paperwork."],
["Using a business name that isn't your legal name usually needs...",["A Fictitious Business Name (DBA) filing with your county","Nothing","A trademark","A patent"],0,"File with the county."]]},
{id:"u16l3",t:"Getting paid",k:"learn",cards:[
{h:"A business bank account",b:"Keep business money separate from personal money. Banks offer teen or custodial accounts opened with a parent. Separate accounts make taxes and tracking far easier."},
{h:"Invoices",b:"An **invoice** is a bill: your business name, client name, what you did, amount, due date, and how to pay. Free tools exist, or make a template in Google Docs.",tip:"Ask for 50% up front on setup projects. It protects you if a client disappears."},
{h:"Payment apps",b:"Payment processors and invoicing tools usually require an account holder who's 18+. A parent can own the account linked to the business bank account."}],
q:[["Why separate business money?",["Easier tracking and taxes","It earns more interest","It's illegal not to","For fun"],0,"Clean records."],
["A smart deposit for setup projects?",["50% up front","0%","200%","Pay after a year"],0,"Protects you."]]},
{id:"u16l4",t:"Taxes basics",k:"learn",cards:[
{h:"Yes, teens pay taxes",b:"Self-employed income is taxable, even for teens. Federally, if your **net self-employment earnings are $400 or more** in a year, you generally must file and pay **self-employment tax**, plus any income tax owed. California has its own rules too.\n\nNet earnings means revenue minus business costs."},
{h:"What to do",b:"",steps:["Track every dollar in and out in a spreadsheet (date, who, what, amount).","Keep receipts for business costs (software, hosting, AI usage).","Set aside about 25% of profit for taxes until an accountant tells you a better number.","Before tax season, sit down with a parent and an accountant or tax software."]},
{h:"1099s",b:"Some business clients may send a **1099** form reporting what they paid you. Report all income either way."}],
q:[["When must a self-employed person generally pay self-employment tax?",["Net earnings of $400 or more","Only over $100,000","Never under 18","Only with an LLC"],0,"$400 threshold federally."],
["Why track every dollar?",["Taxes, decisions and proof","Fun","Required daily","No reason"],0,"Records save trouble."]]},
{id:"u16l5",t:"Agreements and privacy",k:"learn",cards:[
{h:"Write a simple agreement",b:"Every project needs a short written agreement (signed by the client and a parent):\n\n- What you'll deliver, and what's not included\n- Price, deposit and due dates\n- Who pays hosting and AI usage\n- Who owns what (client owns their data and accounts)\n- How changes are handled\n- How either side can end it"},
{h:"Privacy is serious",b:"Chatbots handle customer messages. Rules:\n\n- Don't collect info you don't need.\n- Never put sensitive data (medical, financial, passwords) into tools without the client's okay and proper setup.\n- Tell website visitors they're talking to an AI.\n- Medical and legal businesses have extra rules. Avoid sensitive niches until you're experienced and have adult help."}],
q:[["What should an agreement say about data?",["The client owns their data and accounts","You own everything","Nothing","Data is public"],0,"Clear ownership."],
["Should visitors know they're chatting with AI?",["Yes, always tell them","No","Only on weekends","Only if asked twice"],0,"Honesty builds trust."]]},
{id:"u16w",t:"Unit 16 quiz wall",wall:true,cards:[{h:"Quiz wall: Legal and money",b:"Score 80% or more to unlock Unit 17."}],
q:[["Who signs client agreements with you?",["A parent","Nobody","A friend","The AI"],0,"Adult co-signer."],
["Simplest structure?",["Sole proprietorship","Corporation","LLC","Co-op"],0,"Start simple."],
["DBA is filed with...",["Your county","The FBI","GitHub","Your school"],0,"County clerk."],
["Self-employment tax threshold (federal)?",["$400 net","$40","$40,000","None"],0,"$400."],
["Set aside for taxes, roughly?",["About 25% of profit, until advised","0%","90%","5% of revenue"],0,"Safe starting habit."],
["Separate bank account because...",["Clean records","Required by GitHub","Faster Wi-Fi","Prettier"],0,"Tracking and taxes."],
["Deposit on setup projects?",["50% up front","None","All after","Double"],0,"Protects you."],
["Tell visitors the bot is AI?",["Yes","No","Sometimes","Never"],0,"Always."],
["Who owns the client's data?",["The client","You","The host","Nobody"],0,"Theirs."],
["Is this unit legal advice?",["No, check official sources and an advisor","Yes","Only for lawyers","Only in Texas"],0,"A map, not advice."]]}
]},

{id:"u17",year:"Year 2",t:"Getting clients",d:"Find, contact and win your first paying clients.",color:"#dc2626",lessons:[
{id:"u17l1",t:"Your demo",k:"do",cards:[
{h:"Show, don't tell",b:"The best sales tool is a **live demo** built for the client's type of business. Owners don't understand 'AI chatbot', but they understand watching it answer their customers' questions correctly."},
{h:"Build a niche demo",b:"",steps:["Build a chatbot for a made-up business in your niche (realistic FAQs, prices, policies).","Host it and put it on your landing page.","Record a 60-second screen video of it answering 5 real-sounding questions.","Ask 3 adults to try it and tell you what confused them."]}],
q:[["Best way to convince an owner?",["A live demo for their type of business","A long technical explanation","A logo","A discount alone"],0,"Seeing is believing."]]},
{id:"u17l2",t:"Finding leads",k:"learn",cards:[
{h:"Warm leads first",b:"A **lead** is a possible client. **Warm leads** know you or someone close to you. They're 10 times easier than strangers.\n\n- Businesses your family uses\n- Parents' friends and coworkers who own businesses\n- Your school's local sponsors\n- Local business groups (a parent can come with you)"},
{h:"Keep a list",b:"Track leads in a spreadsheet: business, contact, how you know them, date contacted, next step, status. This is your first **CRM** (customer relationship manager)."}],
q:[["What's a warm lead?",["A business that knows you or someone close to you","Any random business","A hot dog stand","A spam email"],0,"Easier to reach."]]},
{id:"u17l3",t:"Reaching out",k:"learn",cards:[
{h:"A short, honest message",b:"Example:\n\n\"Hi Ms. Lopez, I'm Evyn, a 15-year-old in Fresno learning to build AI tools for local businesses. I noticed your salon gets a lot of the same booking and pricing questions. I built a free 2-minute demo of an assistant that answers those on your website: [link]. Would you be open to a 15-minute chat with me and my dad next week?\"",tip:"Short, specific, honest about your age, and easy to say yes to."},
{h:"Follow up",b:"Most people don't reply the first time because they're busy, not because they said no. Follow up once after 5 to 7 days, politely. Then move on."}],
q:[["A good outreach message is...",["Short, specific and honest","Long and technical","Pushy","Vague"],0,"Respect their time."],
["No reply after a week?",["One polite follow-up, then move on","Message every day","Give up immediately","Get angry"],0,"Persistent, not pushy."]]},
{id:"u17l4",t:"The discovery call",k:"learn",cards:[
{h:"Listen more than you talk",b:"In the first meeting (with a parent), ask questions:\n\n1. What questions do customers ask most?\n2. What takes your staff the most time?\n3. What tools do you already use (website, booking, email)?\n4. What would success look like in 3 months?\n5. Who decides and what's the budget range?"},
{h:"Then propose",b:"After the call, send a one-page **proposal**: their problem in their words, your solution, timeline, price, and next step. Send it within 2 days."}],
q:[["Main goal of a discovery call?",["Understand their problems","Show off code","Talk about yourself","Close in 5 minutes"],0,"Listen first."],
["Send the proposal...",["Within 2 days","In a month","Never","Before the call"],0,"Speed shows professionalism."]]},
{id:"u17l5",t:"Role-play practice",k:"do",cards:[
{h:"Practice with AI",b:"",steps:["Ask Claude: 'Play a busy hair salon owner who's skeptical about AI. I'm a 15-year-old pitching a chatbot. Push back realistically.'","Do the whole discovery call in text.","Then ask: 'Give me feedback on what I did well and 3 things to improve.'","Repeat with a parent playing the owner."]}],
q:[["Why role-play?",["Practice makes real calls less scary and better","It's required","To trick clients","No reason"],0,"Rehearse."]]},
{id:"u17w",t:"Unit 17 quiz wall",wall:true,cards:[{h:"Quiz wall: Getting clients",b:"Score 80% or more to unlock Unit 18."}],
q:[["Best sales tool?",["A live niche demo","A long email","A logo","A business card"],0,"Show it working."],
["Easiest leads?",["Warm leads","Strangers abroad","Huge companies","None"],0,"Start close."],
["Track leads in...",["A spreadsheet CRM","Your memory","Sticky notes only","Nowhere"],0,"Write it down."],
["Outreach should mention your age?",["Yes, honestly","No, hide it","Lie","Only if asked"],0,"Honesty builds trust."],
["Discovery call is for...",["Understanding their problems","Coding","Arguing","Billing"],0,"Listen."],
["Proposal includes...",["Problem, solution, timeline, price, next step","Only price","Only code","Nothing"],0,"One page."],
["Follow up after...",["5 to 7 days, once","1 hour","Every day","Never"],0,"Polite persistence."],
["Who attends first meetings with you?",["A parent","Nobody","A classmate","Your AI"],0,"Safety and trust."],
["What's a CRM?",["A system for tracking customer relationships","A programming language","A tax form","A host"],0,"Track leads."],
["Practice pitches by...",["Role-playing with AI and family","Never practicing","Reading only","Guessing"],0,"Rehearse."]]}
]},

{id:"u18",year:"Year 2",t:"Client projects and training",d:"Deliver projects professionally and train staff so the tools actually get used.",color:"#4f46e5",lessons:[
{id:"u18l1",t:"Project phases",k:"learn",cards:[
{h:"Five phases",b:"1. **Kickoff**: gather FAQs, documents, logins (the client shares access; never ask for their passwords in chat, have them add you as a user).\n2. **Build**: make the bot or automation.\n3. **Test**: run your eval questions, then the client tests.\n4. **Launch**: put it live, watch closely for a week.\n5. **Train and hand off**: teach staff, give written guides."},
{h:"Communicate",b:"Send a short update every week, even if it's 'on track, nothing needed from you'. Clients hate silence more than delays."}],
q:[["How should a client give you access?",["Add you as a user on their accounts","Text you their password","Post it publicly","Email the password"],0,"Never share passwords."],
["Weekly updates matter because...",["Clients hate silence","They're required by law","To bill more","No reason"],0,"Trust."]]},
{id:"u18l2",t:"Training adults",k:"learn",cards:[
{h:"Teach for their job",b:"Staff don't care how AI works. They care how it helps **their** day. Good training:\n\n- Starts with a problem they have\n- Shows, then lets them try right away\n- Uses their real examples\n- Gives a one-page cheat sheet\n- Covers what NOT to do (privacy, checking facts)"},
{h:"A 60-minute workshop",b:"- 10 min: what AI is good and bad at (with a funny wrong answer)\n- 15 min: live demo of their new tool\n- 25 min: they try it with real tasks, you help\n- 10 min: rules, cheat sheet, questions"},
{h:"Be confident",b:"Adults may test you because you're young. Prepare well, admit when you don't know something ('Great question, I'll check and email you today'), and follow through."}],
q:[["Best training starts with...",["A problem staff actually have","The history of AI","Math","Your resume"],0,"Relevance."],
["Don't know an answer in training?",["Say you'll check and follow up","Make something up","Ignore it","Leave"],0,"Honesty plus follow-through."]]},
{id:"u18l3",t:"Project: full pilot",k:"do",cards:[
{h:"Run a pilot",b:"With a parent, find one real (or family-friend) business for a discounted pilot.",steps:["Do a discovery call and write a one-page proposal.","Sign a simple agreement (parent signs).","Build, test with 20 eval questions, and launch.","Run a 45 to 60 minute staff training with a cheat sheet.","After 30 days, measure: chats handled, time saved, staff feedback.","Ask for a testimonial and permission to show it in your portfolio."]}],
q:[["What do you measure after a pilot?",["Results like chats handled and time saved","Nothing","Your typing speed","Hours slept"],0,"Proof for future clients."]]},
{id:"u18l4",t:"Care plans",k:"learn",cards:[
{h:"After launch",b:"A **care plan** is a monthly fee for keeping things working: updating FAQs, checking chat logs for wrong answers, adjusting prompts, fixing breaks, and a monthly report.\n\nIt keeps the client happy and gives you recurring revenue."},
{h:"Monthly report",b:"Send a short report: number of chats, top questions, problems fixed, one suggestion. It shows value and leads to bigger projects."}],
q:[["A care plan includes...",["Updates, monitoring, fixes and a report","Nothing","A new website every month","Free everything"],0,"Ongoing value."]]},
{id:"u18w",t:"Unit 18 quiz wall",wall:true,cards:[{h:"Quiz wall: Client projects. Year 2 finale!",b:"Pass this to finish Year 2. Year 3 makes you an advanced builder."}],
q:[["First project phase?",["Kickoff","Launch","Invoice","Celebrate"],0,"Gather what you need."],
["Getting access to client tools?",["They add you as a user","They text passwords","Guess","Hack in"],0,"Safe access."],
["Weekly update purpose?",["Avoid silence and build trust","Pad the bill","Required","None"],0,"Communication."],
["Training should use...",["Their real examples","Generic theory","Only slides","Nothing"],0,"Relevant practice."],
["Cheat sheet?",["One page staff can keep","A test answer key","Your passwords","Code"],0,"Easy reference."],
["After a pilot, ask for...",["A testimonial","Nothing","A loan","Their password"],0,"Social proof."],
["Care plan creates...",["Recurring revenue and happy clients","Problems","Taxes only","Nothing"],0,"Win-win."],
["Monthly report shows...",["Chats, top questions, fixes, suggestion","Your grades","Your hours slept","Nothing"],0,"Show value."],
["Unsure in a workshop?",["Follow up later honestly","Invent","Leave","Argue"],0,"Trust."],
["Launch week, you should...",["Watch closely and fix fast","Disappear","Raise prices","Delete logs"],0,"Early care."]]}
]}
);
