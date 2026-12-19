/* Build Path curriculum, Year 2 part 1: APIs, first AI program, web basics, chat apps and hosting, automation. */
window.UNITS.push(
{id:"u9",year:"Year 2",t:"APIs and the internet",d:"How programs talk to each other over the internet.",color:"#2563eb",lessons:[
{id:"u9l1",t:"How the web works",k:"learn",cards:[
{h:"Clients and servers",b:"When you open a website, your browser (the **client**) sends a **request** to a computer somewhere (the **server**). The server sends back a **response**: a web page, a picture, or data.\n\nEvery AI chatbot you build works this way: your program sends a request to the AI company's server, and gets a response with the AI's answer."},
{h:"URLs",b:"A **URL** is an address on the internet:\n\n`https://api.open-meteo.com/v1/forecast?latitude=36.7&longitude=-119.8`\n\n- `https://` the protocol (the s means encrypted)\n- `api.open-meteo.com` the server\n- `/v1/forecast` the path (which thing you want)\n- `?latitude=...` query parameters (options)"},
{h:"Status codes",b:"Every response has a number that says how it went:\n\n- **200** OK\n- **400** bad request (you sent something wrong)\n- **401** unauthorized (missing or wrong key)\n- **404** not found\n- **429** too many requests (slow down)\n- **500** the server broke (not your fault)"}],
q:[["What does a status code of 401 usually mean?",["Success","Missing or wrong API key","Server broke","Page moved"],1,"401 means you're not authorized."],
["In a URL, what comes after the `?`",["The server name","Query parameters (options)","The protocol","Nothing"],1,"Options like latitude=36.7."],
["Your program sends a question to Claude's servers. Your program is the...",["Server","Client","Router","Database"],1,"Whoever sends the request is the client."]]},
{id:"u9l2",t:"What is an API?",k:"learn",cards:[
{h:"A menu for programs",b:"An **API** (Application Programming Interface) is a set of rules for how one program can ask another for something. Think of a restaurant menu: you don't go into the kitchen, you order from the menu, and the kitchen sends food out.\n\nThe Claude API's 'menu' includes: send messages, get a reply."},
{h:"Methods",b:"Requests have a **method** that says what kind of action it is:\n\n- **GET** read something (get the weather)\n- **POST** send something (send a chat message)\n- **PUT/PATCH** update something\n- **DELETE** remove something"},
{h:"API keys",b:"Most APIs need an **API key**: a long secret code that proves who you are and is used to bill you. Treat it like a password.",tip:"If a key leaks, anyone can use it on your bill. Keep keys in a .env file, never in code or screenshots."}],
q:[["Which method sends a chat message?",["GET","POST","DELETE","LIST"],1,"POST sends data to create something."],
["What's an API key for?",["Proving who you are and billing","Making code faster","Decorating","Unlocking Wi-Fi"],0,"It identifies your account."],
["What's the best restaurant comparison for an API?",["The chef","The menu you order from","The parking lot","The bill"],1,"You order from a defined menu."]]},
{id:"u9l3",t:"Your first API call",k:"do",cards:[
{h:"A free weather API",b:"**Open-Meteo** gives free weather data with no key needed. Perfect for practice.",steps:["Make a folder **unit-9**, create a venv and activate it.","Run `pip install requests`.","Create **weather.py** with the code below and run it."],code:"import requests\n\nurl = \"https://api.open-meteo.com/v1/forecast\"\nparams = {\"latitude\": 36.74, \"longitude\": -119.79, \"current\": \"temperature_2m\"}\nr = requests.get(url, params=params, timeout=10)\nprint(r.status_code)\ndata = r.json()\nprint(data[\"current\"][\"temperature_2m\"], \"°C\")"},
{h:"Explore the response",b:"",steps:["Add `print(data)` and look at the whole JSON response.","Change the latitude and longitude to your own city (search 'latitude of' plus your city).","Try a broken URL path and see the status code change."]},
{h:"What you just did",b:"You sent a GET request, got JSON back, turned it into a Python dict with `.json()`, and pulled out one value. **Every AI API call works the same way**, just with POST and a key."}],
q:[["What does `r.json()` do?",["Saves a file","Turns the JSON response into Python data","Sends a request","Prints the status"],1,"It parses JSON into dicts and lists."],
["Why add `timeout=10`?",["So the program doesn't wait forever if the server doesn't answer","To run 10 times","To wait 10 seconds first","It's decoration"],0,"Always set timeouts on network calls."]]},
{id:"u9l4",t:"Keeping secrets with .env",k:"do",cards:[
{h:"Environment variables",b:"An **environment variable** is a value stored outside your code. You put secrets in a file called **.env**, list .env in .gitignore, and load it when the program starts.",code:"# .env file\nMY_SECRET_KEY=sk-example-not-real"},
{h:"Loading it",b:"",steps:["Run `pip install python-dotenv`.","Create a .env file with a fake value like the one above.","Create a .gitignore containing `.env` and `.venv/`.","Run the code below."],code:"import os\nfrom dotenv import load_dotenv\n\nload_dotenv()\nkey = os.getenv(\"MY_SECRET_KEY\")\nprint(\"Loaded a key ending in\", key[-4:])"},
{h:"When you deploy",b:"On hosting services, you don't upload .env. Instead you paste secrets into the host's **Environment variables** settings page. Your code reads them the same way with os.getenv."}],
q:[["Where should secret keys live?",["In the code","In .env, which is in .gitignore","In the README","In a commit"],1,".env stays on your computer."],
["How do you give a key to a hosting service?",["Commit .env","Paste it into the host's environment variable settings","Email it","Put it in the URL"],1,"Hosts have a secrets settings page."]]},
{id:"u9w",t:"Unit 9 quiz wall",wall:true,cards:[{h:"Quiz wall: APIs",b:"Score 80% or more to unlock Unit 10."}],
q:[["Status 200 means?",["OK","Not found","Error","Too many"],0,"Success."],
["Status 429 means?",["Too many requests, slow down","Success","Not found","Unauthorized"],0,"You're being rate limited."],
["Which method reads data?",["GET","POST","DELETE","PUT"],0,"GET reads."],
["What's an API?",["Rules for how programs ask each other for things","A programming language","A website","A virus"],0,"A menu for programs."],
["Where do secrets go?",[".env file, git-ignored","Code comments","README","Screenshots"],0,"Never in code."],
["What does `.json()` return?",["Python dicts and lists","A string only","A file","Nothing"],0,"Parsed data."],
["Status 500 means?",["The server had a problem","Your key is wrong","Success","Not found"],0,"Server error."],
["Why use timeout?",["Avoid waiting forever","Speed up Python","Required by law","Save money"],0,"Network calls can hang."],
["Which loads .env values in Python?",["python-dotenv's load_dotenv()","json.load","open()","pip"],0,"Then use os.getenv."],
["You see 401 calling an AI API. Check first?",["Your API key","Your internet speed","Python version","Screen brightness"],0,"401 is about authorization."]]}
]},

{id:"u10",year:"Year 2",t:"Your first AI program",d:"Call Claude from Python and build a real AI chatbot in the terminal.",color:"#d97706",lessons:[
{id:"u10l1",t:"Getting an API key",k:"do",cards:[
{h:"Accounts need an adult",b:"AI companies' developer accounts require users to be **18 or older**, and they need a payment card. So a **parent creates and owns the account**, and you use it with their permission. That's normal for teen developers.",steps:["With a parent, go to **console.anthropic.com** and create an account (the parent's).","Add a small amount of credit (for example $5 to $10). That's enough for weeks of practice.","Set a **monthly spend limit** in the billing settings so nothing can surprise you.","Create an API key, name it 'evyn-learning', and copy it straight into your .env file as `ANTHROPIC_API_KEY=...`."]},
{h:"How billing works",b:"You pay per **token** (pieces of words) sent and received. Small models cost fractions of a cent per message. Bigger, smarter models cost more. While learning, use the smallest model that works.",tip:"OpenAI (platform.openai.com) and Google (aistudio.google.com) work almost the same way. Learn one well and the others are easy."}],
q:[["Who should own the AI developer account?",["You, by lying about your age","A parent, who sets a spend limit","A friend","Nobody"],1,"Accounts require 18+. A parent owns it."],
["Why set a spend limit?",["So a bug or leak can't run up a big bill","It makes the AI smarter","It's required to code","To get free credit"],0,"Limits protect against surprises."],
["What are you billed for?",["Minutes online","Tokens sent and received","Number of files","Lines of code"],1,"Pay per token."]]},
{id:"u10l2",t:"Hello, Claude",k:"do",cards:[
{h:"Install and call",b:"",steps:["Make a folder **unit-10**, create and activate a venv.","Run `pip install anthropic python-dotenv`.","Make a .env with your key and a .gitignore with `.env` and `.venv/`.","Create **hello_ai.py** with this code and run it."],code:"import anthropic\nfrom dotenv import load_dotenv\n\nload_dotenv()\nclient = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY\n\nreply = client.messages.create(\n    model=\"claude-haiku-5-5\",\n    max_tokens=300,\n    messages=[{\"role\": \"user\", \"content\": \"Explain APIs to a 15-year-old in 2 sentences.\"}],\n)\nprint(reply.content[0].text)"},
{h:"What each part does",b:"- **model**: which AI model to use. Model names change; check the Models page in the docs for current ones.\n- **max_tokens**: the longest reply allowed. Limits cost.\n- **messages**: the conversation so far, as a list of dicts.\n- `reply.content[0].text`: the AI's answer text."},
{h:"Experiment",b:"",steps:["Change the question.","Set max_tokens to 20 and see the answer get cut off.","Print `reply.usage` to see how many tokens you used."]}],
q:[["What does max_tokens control?",["How smart the model is","The longest reply allowed","The number of users","Your bill limit"],1,"It caps reply length."],
["Where does the client find your key?",["It's typed in code","From the ANTHROPIC_API_KEY environment variable","From GitHub","It doesn't need one"],1,"load_dotenv puts it in the environment."]]},
{id:"u10l3",t:"System prompts in code",k:"learn",cards:[
{h:"Giving your bot a job",b:"You learned system prompts in Unit 3. In code, it's the `system` parameter:",code:"reply = client.messages.create(\n    model=\"claude-haiku-5-5\",\n    max_tokens=300,\n    system=(\"You are the friendly assistant for Joe's Pizza in Fresno. \"\n            \"Only answer questions about the restaurant. \"\n            \"Hours: 11am-9pm daily. Delivery within 5 miles. \"\n            \"If you don't know, say so and give the phone number 555-0100.\"),\n    messages=[{\"role\": \"user\", \"content\": \"When do you close?\"}],\n)"},
{h:"Compare with your keyword bot",b:"Your Unit 5 bot failed on 'when do you close?'. The AI understands that closing time is about hours. **That's the value you'll sell to businesses.**"},
{h:"Business facts belong in the prompt",b:"The model doesn't know Joe's hours. You must give it the facts. Anything not in the prompt, it may make up. A good client bot has a detailed system prompt with all their FAQs, plus clear rules for what to do when it doesn't know."}],
q:[["Where do you put the bot's role and rules?",["The system parameter","max_tokens","The model name","The API key"],0,"system sets the job."],
["Why put the business's facts in the prompt?",["The model doesn't know them and may make things up otherwise","It's faster","It's required","For decoration"],0,"No facts means guessing."]]},
{id:"u10l4",t:"Conversations with memory",k:"learn",cards:[
{h:"The model forgets everything",b:"Each API call is independent. The model doesn't remember your last message unless **you send the whole conversation again** every time. That's why messages is a list."},
{h:"A terminal chatbot",b:"",code:"history = []\nwhile True:\n    text = input(\"You: \")\n    if text.lower() == \"quit\":\n        break\n    history.append({\"role\": \"user\", \"content\": text})\n    reply = client.messages.create(\n        model=\"claude-haiku-5-5\", max_tokens=400,\n        system=SYSTEM, messages=history)\n    answer = reply.content[0].text\n    history.append({\"role\": \"assistant\", \"content\": answer})\n    print(\"Bot:\", answer)"},
{h:"Long chats cost more",b:"Since the whole history is sent each time, long conversations use more tokens. Real apps trim old messages or summarize them."}],
q:[["How does a chatbot 'remember' earlier messages?",["The model stores them","You send the whole history each call","It reads your files","It doesn't"],1,"You resend the conversation."],
["Why do long chats cost more?",["The whole history is sent each time","Models charge by the minute","Longer words","They don't"],0,"More tokens every call."]]},
{id:"u10l5",t:"Project: AI FAQ bot",k:"do",cards:[
{h:"Upgrade your Unit 5 bot",b:"Build an AI version of your pizza FAQ bot in the terminal.",steps:["Write a system prompt with at least 8 facts about a pretend business (hours, prices, location, policies).","Add rules: stay on topic, keep answers under 3 sentences, give the phone number when unsure.","Use the conversation loop from the last lesson.","Wrap the API call in try/except so a network error prints 'Sorry, I'm having trouble. Try again.'","Commit it to Git and push to GitHub with a README."]},
{h:"Test like a client would",b:"",steps:["Ask 10 normal questions. Are the answers right?","Ask 3 questions it shouldn't answer (homework, politics). Does it stay on topic?","Ask about something not in the prompt. Does it admit it doesn't know?","Fix your prompt and test again. Write what you changed in the README."]}],
q:[["Your bot makes up a price that isn't in the prompt. Best fix?",["Add a rule: only use the facts given; if unsure, give the phone number","Use a bigger max_tokens","Remove the system prompt","Ignore it"],0,"Clear rules reduce making things up."]]},
{id:"u10l6",t:"Costs, limits and models",k:"learn",cards:[
{h:"Pick the right model",b:"AI companies offer a range: small, fast, cheap models and big, slow, smart ones. For a FAQ bot, a small model is usually great. For complex reasoning or writing, a larger one.\n\nRule: **start small, upgrade only if testing shows you need to.**"},
{h:"Estimate costs",b:"Check the pricing page: prices are per million tokens, for input and output separately. A typical FAQ exchange might be 1,000 to 3,000 tokens. Multiply by expected chats per month to estimate a client's bill.",tip:"Always tell clients their AI usage costs are separate from your fee, and show an estimate."},
{h:"Rate limits",b:"APIs limit how many requests you can make per minute. If you get a **429**, wait and retry. The official SDKs retry a few times automatically."}],
q:[["Best model choice for a simple FAQ bot?",["The biggest model always","Start with a small model and upgrade only if needed","The oldest model","Any random one"],1,"Small is cheaper and faster."],
["What should clients know about AI costs?",["Nothing","Usage costs are separate, with an estimate","They're free","They're included forever"],1,"Be upfront."]]},
{id:"u10w",t:"Unit 10 quiz wall",wall:true,cards:[{h:"Quiz wall: Your first AI program",b:"Score 80% or more to unlock Unit 11."}],
q:[["Who owns the AI developer account while you're under 18?",["A parent","You","A teacher","Nobody"],0,"18+ accounts."],
["Where does the AI's answer text live?",["reply.content[0].text","reply.text","reply.answer","reply[0]"],0,"With the Anthropic SDK."],
["What does the system parameter set?",["The bot's role, facts and rules","Billing","Model speed","Your key"],0,"Its job description."],
["How does the bot remember the conversation?",["You resend the history","The model saves it","Cookies","It can't"],0,"messages list."],
["What does max_tokens limit?",["Reply length","Number of users","Spend per month","Model size"],0,"Cap on output."],
["Why does a bot invent facts?",["The facts weren't given to it","It's lying on purpose","Python bug","Too many tokens"],0,"Give it the facts."],
["What's billed?",["Tokens","Minutes","Clicks","Files"],0,"Per token."],
["Which model to start with for FAQs?",["A small one","The largest","None","Any"],0,"Upgrade only if needed."],
["Status 429 from the API?",["Wait and retry","Delete the key","Reinstall Python","Change models forever"],0,"Rate limited."],
["Bot crashes when Wi-Fi drops. Fix?",["try/except with a polite message","Bigger model","Remove the loop","Nothing"],0,"Fail politely."]]}
]},

{id:"u11",year:"Year 2",t:"Web basics",d:"HTML, CSS and JavaScript: how the pages your chatbots live on are made.",color:"#e11d48",lessons:[
{id:"u11l1",t:"HTML",k:"learn",cards:[
{h:"The structure of a page",b:"**HTML** describes what's on a page using **tags** in angle brackets. Most tags come in pairs: an opening `<p>` and a closing `</p>`.",code:"<!DOCTYPE html>\n<html>\n  <head>\n    <title>Joe's Pizza</title>\n  </head>\n  <body>\n    <h1>Joe's Pizza</h1>\n    <p>Fresh pizza in Fresno since 1998.</p>\n    <a href=\"menu.html\">See the menu</a>\n  </body>\n</html>"},
{h:"Common tags",b:"- `<h1>` to `<h6>` headings\n- `<p>` paragraph\n- `<a href=\"...\">` link\n- `<img src=\"...\" alt=\"...\">` image (alt describes it for blind users)\n- `<button>` button\n- `<input>` text box\n- `<div>` a box to group things\n- `<script>` JavaScript"},
{h:"Make a page",b:"",steps:["Make a folder **unit-11** and create **index.html** with the code above.","Right-click it in File Explorer and open it in your browser.","Add an image and a list of 3 menu items using `<ul>` and `<li>`."]}],
q:[["What does `<a href=\"menu.html\">` make?",["A picture","A link","A heading","A button"],1,"a = anchor = link."],
["What is alt text on an image for?",["Decoration","Describing it for people who can't see it","Making it bigger","SEO only"],1,"Accessibility matters."]]},
{id:"u11l2",t:"CSS",k:"learn",cards:[
{h:"Making it look good",b:"**CSS** controls how things look: colors, sizes, spacing, layout.",code:"<style>\n  body { font-family: sans-serif; margin: 40px; }\n  h1 { color: #c0392b; }\n  .btn { background: #c0392b; color: white; padding: 10px 16px;\n         border-radius: 8px; border: none; }\n</style>\n<button class=\"btn\">Order now</button>"},
{h:"Selectors",b:"- `h1` styles every h1\n- `.btn` styles anything with class=\"btn\"\n- `#chat` styles the one thing with id=\"chat\""},
{h:"The box model",b:"Every element is a box with **content**, **padding** (inside space), **border**, and **margin** (outside space). Most layout puzzles come down to these four.",tip:"Right-click any web page and choose Inspect to see and tweak its CSS live. Great for learning."}],
q:[["Which selector matches class=\"btn\"?",["btn","#btn",".btn","*btn"],2,"Dot means class."],
["Padding is space...",["Outside the border","Inside the border","Between pages","In the code"],1,"Padding is inside, margin is outside."]]},
{id:"u11l3",t:"JavaScript",k:"learn",cards:[
{h:"The language of the browser",b:"**JavaScript** (JS) makes pages interactive. It's the only language browsers run directly. Your Python logic skills transfer: variables, if, loops and functions all exist, with different spelling.",code:"const name = \"Maya\";            // like name = \"Maya\"\nlet count = 0;\nif (count === 0) {\n  console.log(\"Hi \" + name);    // like print()\n}\nfor (const item of [\"a\", \"b\"]) {\n  console.log(item);\n}\nfunction greet(n) { return \"Hi \" + n; }"},
{h:"Python vs JavaScript",b:"- Blocks use `{ }` instead of indentation\n- Lines often end with `;`\n- `===` for equals\n- `const` (won't change) and `let` (can change) to make variables\n- `true/false/null` instead of `True/False/None`"},
{h:"Changing the page",b:"",code:"<button id=\"go\">Click me</button>\n<p id=\"out\"></p>\n<script>\n  document.getElementById(\"go\").addEventListener(\"click\", () => {\n    document.getElementById(\"out\").textContent = \"You clicked!\";\n  });\n</script>",steps:["Add this to your page and click the button.","Press F12 to open the browser console and look for errors."]}],
q:[["Which language do browsers run directly?",["Python","JavaScript","Java","C"],1,"JS is the browser's language."],
["Python's `print()` in browser JS is...",["echo()","console.log()","say()","output()"],1,"console.log prints to the console."],
["How does JS mark a block of code?",["Indentation","Curly braces { }","end keyword","Square brackets"],1,"{ } wrap blocks."]]},
{id:"u11l4",t:"fetch: JS talks to APIs",k:"do",cards:[
{h:"fetch",b:"In the browser, `fetch` sends requests, like Python's requests:",code:"<p id=\"temp\">Loading...</p>\n<script>\n  fetch(\"https://api.open-meteo.com/v1/forecast?latitude=36.74&longitude=-119.79&current=temperature_2m\")\n    .then(r => r.json())\n    .then(data => {\n      document.getElementById(\"temp\").textContent =\n        data.current.temperature_2m + \" °C in Fresno\";\n    });\n</script>",steps:["Make **weather.html** with this code and open it.","Change the city coordinates."]},
{h:"Never put AI keys in a web page",b:"Anyone can see a page's code (right-click, View source). So a web page must **never** call an AI API with your key directly. Instead, the page calls **your own server**, and your server (which keeps the key secret) calls the AI. You'll build that next unit.",tip:"This is the number one security mistake beginners make with AI chatbots."}],
q:[["Why must AI keys never be in web page code?",["Anyone can view the source and steal the key","It's slower","Browsers block it","Keys expire"],0,"Page code is public."],
["How should a web chatbot reach the AI?",["Page calls your server; your server calls the AI with the secret key","Page calls the AI with the key","Email","It can't"],0,"The server keeps the key."]]},
{id:"u11l5",t:"Project: business landing page",k:"do",cards:[
{h:"Your own site",b:"Build a one-page site for your future business. You'll host it next unit.",steps:["Write a heading with a business name you like.","Add 3 services with short descriptions in plain words (results for the client!).","Add an 'About me' section: honest, short, professional.","Add a contact button (a mailto: link to a parent-approved email for now).","Style it with CSS so it looks clean on a phone. Add `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` in the head.","Commit and push to GitHub."]}],
q:[["What does the viewport meta tag do?",["Makes the page fit phone screens properly","Adds a video","Hides the page","Speeds up loading"],0,"Needed for mobile-friendly pages."]]},
{id:"u11w",t:"Unit 11 quiz wall",wall:true,cards:[{h:"Quiz wall: Web basics",b:"Score 80% or more to unlock Unit 12."}],
q:[["HTML is for...",["Structure and content","Colors only","Servers","Databases"],0,"What's on the page."],
["CSS is for...",["How it looks","Data","Logic","Hosting"],0,"Style."],
["JS is for...",["Interactivity","Structure only","Fonts","Images"],0,"Behavior."],
["`#chat` selects...",["The element with id chat","All chats","Class chat","Nothing"],0,"# is id."],
["Equals check in JS?",["===","=","==>","is"],0,"Triple equals."],
["Where does an AI key live for a web chatbot?",["On your server","In page code","In the URL","In CSS"],0,"Never in the page."],
["Which opens browser dev tools?",["F12","F1","Ctrl+S","Esc"],0,"Inspect and console."],
["Make a link with?",["<a href>","<link>","<p>","<go>"],0,"Anchor."],
["alt text helps...",["People using screen readers","Speed","Colors","Hackers"],0,"Accessibility."],
["JS's fetch is like Python's...",["requests","print","open","json"],0,"HTTP requests."]]}
]},

{id:"u12",year:"Year 2",t:"Chat apps and hosting",d:"Build a real web chatbot with a server, put it online, and embed it in a site.",color:"#7c3aed",lessons:[
{id:"u12l1",t:"A backend with Flask",k:"learn",cards:[
{h:"Your own server",b:"A **backend** is a program on a server that receives requests and sends responses. **Flask** is a small Python tool for building one.",code:"from flask import Flask, request, jsonify\napp = Flask(__name__)\n\n@app.post(\"/chat\")\ndef chat():\n    text = request.json[\"message\"]\n    return jsonify({\"reply\": \"You said: \" + text})\n\nif __name__ == \"__main__\":\n    app.run(debug=True)"},
{h:"Routes",b:"`@app.post(\"/chat\")` creates a **route**: when someone POSTs to /chat, this function runs. Your web page will send messages to it, and later it will call Claude."}],
q:[["What is a backend?",["A server program that handles requests","The bottom of a web page","A CSS file","A database only"],0,"It runs on a server."],
["`@app.post(\"/chat\")` means...",["Run this function when someone POSTs to /chat","Send an email","Print chat","Delete chat"],0,"A route."]]},
{id:"u12l2",t:"Project: web chatbot",k:"do",cards:[
{h:"The server",b:"",steps:["Make **unit-12**, a venv, and run `pip install flask anthropic python-dotenv`.","Create **app.py** below. Put your Unit 10 system prompt in SYSTEM.","Put the HTML from the next card in **static/index.html**.","Run `python app.py` and open http://127.0.0.1:5000/static/index.html"],code:"import anthropic\nfrom flask import Flask, request, jsonify\nfrom dotenv import load_dotenv\nload_dotenv()\napp = Flask(__name__)\nclient = anthropic.Anthropic()\nSYSTEM = \"You are the assistant for Joe's Pizza...\"\n\n@app.post(\"/chat\")\ndef chat():\n    history = request.json[\"history\"][-20:]\n    try:\n        r = client.messages.create(model=\"claude-haiku-5-5\",\n            max_tokens=400, system=SYSTEM, messages=history)\n        return jsonify({\"reply\": r.content[0].text})\n    except Exception:\n        return jsonify({\"reply\": \"Sorry, I'm having trouble. Call 555-0100.\"}), 500\n\nif __name__ == \"__main__\":\n    app.run(debug=True)"},
{h:"The page",b:"",code:"<div id=\"log\"></div>\n<input id=\"msg\" placeholder=\"Ask a question\">\n<button id=\"send\">Send</button>\n<script>\nconst history = [];\ndocument.getElementById(\"send\").addEventListener(\"click\", async () => {\n  const box = document.getElementById(\"msg\");\n  history.push({role: \"user\", content: box.value});\n  add(\"You\", box.value); box.value = \"\";\n  const r = await fetch(\"/chat\", {method: \"POST\",\n    headers: {\"Content-Type\": \"application/json\"},\n    body: JSON.stringify({history})});\n  const data = await r.json();\n  history.push({role: \"assistant\", content: data.reply});\n  add(\"Bot\", data.reply);\n});\nfunction add(who, text) {\n  const p = document.createElement(\"p\");\n  p.textContent = who + \": \" + text;\n  document.getElementById(\"log\").appendChild(p);\n}\n</script>",tip:"Notice textContent, not innerHTML: it stops someone from injecting code into your page through a message."},
{h:"Make it yours",b:"",steps:["Style the chat with CSS so it looks like a real chat app.","Make Enter send the message.","Show 'typing...' while waiting.","Commit and push."]}],
q:[["Why does the page call /chat instead of Claude directly?",["The key stays secret on the server","It's faster","Claude requires it","No reason"],0,"Security."],
["Why slice history to the last 20 messages?",["Limit cost and size","Python requires it","To forget the user","It's a bug"],0,"Controls tokens."],
["Why use textContent to show messages?",["It prevents code injection","It's prettier","It's faster","Required by Flask"],0,"Never put user text into innerHTML."]]},
{id:"u12l3",t:"Hosting: going live",k:"do",cards:[
{h:"Putting it on the internet",b:"Your computer isn't on all the time, so real apps run on a **host**. Options:\n\n- **Static sites** (just HTML/CSS/JS): GitHub Pages, Netlify, Vercel, often free.\n- **Backends** (Python servers): Render, Railway, Fly.io and others. Many have free or cheap tiers, but plans change, so check current pricing.\n\nA parent should create or approve accounts that need a card."},
{h:"Host your landing page",b:"",steps:["Push your Unit 11 site to a public GitHub repo.","In the repo, go to Settings, then Pages, and choose to deploy from the main branch.","Wait a minute and visit the link GitHub shows. Your site is live!"]},
{h:"Host your chatbot backend",b:"General steps (each host's docs give exact ones):",steps:["Add `gunicorn` to requirements.txt (a production server for Flask).","Create a new web service on the host and connect your GitHub repo.","Set the start command, for example `gunicorn app:app`.","Add ANTHROPIC_API_KEY in the host's environment variables page.","Deploy and test the live link. Check the logs page if it fails."]}],
q:[["Where do you put the API key on a host?",["Its environment variables page","In requirements.txt","In the HTML","In the README"],0,"Secrets settings."],
["Which can host a plain HTML site for free?",["GitHub Pages","Only paid servers","Your phone","Email"],0,"Static hosting is often free."]]},
{id:"u12l4",t:"Embedding on a client's site",k:"learn",cards:[
{h:"How chatbots get onto websites",b:"A client's website might be on WordPress, Wix, Squarespace or Shopify. They usually allow you to add a small piece of code. Two common ways:\n\n1. **Script tag**: a line of JavaScript that adds a chat bubble to every page.\n2. **iframe**: a window that shows your hosted chat page inside theirs.",code:"<iframe src=\"https://joes-chat.example.com\" width=\"380\" height=\"560\"\n  style=\"border:none; position:fixed; bottom:20px; right:20px;\"></iframe>"},
{h:"Who does what",b:"- The **client** owns their website and AI account (or pays the usage).\n- **You** build and host the chatbot, then give them the snippet, or paste it in with their login, with permission.\n- Write down who pays for hosting and AI usage before you start.",tip:"Many website builders have a 'Custom code' or 'Embed' block. Search the platform's help docs for 'add custom code'."},
{h:"No-code options",b:"Some clients want ready-made chatbot platforms instead of custom code. Knowing both makes you more useful: recommend the simplest tool that solves the client's problem."}],
q:[["What's an iframe?",["A window that shows another page inside a page","A picture frame","A Python package","A server"],0,"Embed one page in another."],
["Who should own a client's website and AI account?",["The client","You forever","Nobody","Your friend"],0,"They own it; you build."]]},
{id:"u12w",t:"Unit 12 quiz wall",wall:true,cards:[{h:"Quiz wall: Chat apps and hosting",b:"Score 80% or more to unlock Unit 13."}],
q:[["What's Flask?",["A small Python web server tool","A database","A browser","A language"],0,"Backend tool."],
["Route for POST /chat?",["@app.post(\"/chat\")","@chat","def post()","app.chat()"],0,"Decorator route."],
["Where's the key in a web chatbot?",["Server env variables","Page code","CSS","URL"],0,"Keep it server-side."],
["Production server for Flask?",["gunicorn","pip","git","venv"],0,"gunicorn app:app."],
["Free static hosting?",["GitHub Pages","Only AWS","Email","USB stick"],0,"Many free options."],
["Embed a hosted chat with...",["An iframe or script tag","A PDF","An email","A screenshot"],0,"Common embed methods."],
["Show user text safely with...",["textContent","innerHTML","eval","alert"],0,"Prevents injection."],
["Deploy failed. Look at...",["The host's logs","Your screen brightness","The README","Nothing"],0,"Logs explain failures."],
["Who owns the client's site?",["The client","You","The host","Nobody"],0,"You build with permission."],
["Before starting, write down...",["Who pays hosting and AI usage","Your favorite color","Nothing","Your password"],0,"Avoid money surprises."]]}
]},

{id:"u13",year:"Year 2",t:"Automation",d:"Make computers do boring work: Zapier, Make, n8n, webhooks and Python scripts.",color:"#16a34a",lessons:[
{id:"u13l1",t:"What automation is",k:"learn",cards:[
{h:"Triggers and actions",b:"**Automation** means a computer does a task without a person clicking. Every automation is:\n\n**When this happens (trigger) → do that (actions)**\n\nExamples:\n- When a form is filled in → add the person to a spreadsheet and email them.\n- When an email arrives → AI sorts it and drafts a reply.\n- Every Monday at 8am → send a sales summary."},
{h:"Why businesses pay for it",b:"Small businesses waste hours on copy-paste work. If you save a receptionist 5 hours a week, that's over 250 hours a year. That's real money, and an easy sell."}],
q:[["Every automation has a...",["Trigger and actions","Logo","Database","Password"],0,"When this, do that."],
["Which is a trigger?",["A new form submission","Sending an email","Adding a row","Writing a reply"],0,"The event that starts it."]]},
{id:"u13l2",t:"No-code tools",k:"do",cards:[
{h:"Zapier, Make and n8n",b:"- **Zapier**: easiest, connects thousands of apps. Free tier is limited.\n- **Make**: visual, flexible, good value.\n- **n8n**: powerful and can be self-hosted, great for developers.\n\nAll have AI steps (send text to an AI model, use the answer). Check each one's age rules and pricing; a parent may need to own the account."},
{h:"Build one",b:"",steps:["With a parent, sign up for the free tier of one tool.","Make a Google Form 'Contact me' with name, email and question.","Create an automation: when a form response arrives → add a row to a Google Sheet.","Add an AI step that writes a short friendly reply suggestion into another column.","Submit the form yourself and watch it run."]}],
q:[["Which tool can be self-hosted?",["n8n","Zapier only","Google Forms","None"],0,"n8n can run on your own server."]]},
{id:"u13l3",t:"Webhooks",k:"learn",cards:[
{h:"Apps calling you",b:"Usually your code calls an API. A **webhook** is the reverse: another app calls **your** URL when something happens (a payment, a form, a message). It's how automations react instantly.",code:"@app.post(\"/webhook/new-order\")\ndef new_order():\n    order = request.json\n    print(\"New order from\", order[\"customer\"])\n    return \"\", 204"},
{h:"Check who's calling",b:"Anyone could send fake data to a webhook URL. Real services include a **signature** or secret so you can check the request is genuine. Always verify it, as the service's docs explain."}],
q:[["What's a webhook?",["Another app calling your URL when something happens","A fishing tool","A Python loop","A CSS rule"],0,"Push instead of pull."],
["Why verify webhook signatures?",["Anyone could send fake requests","It's faster","Required by Python","For colors"],0,"Make sure it's genuine."]]},
{id:"u13l4",t:"Python automations",k:"do",cards:[
{h:"Scripts that save hours",b:"Python can automate anything with files or APIs: rename 500 files, read spreadsheets, summarize emails, fill templates.",code:"import csv\nwith open(\"leads.csv\") as f:\n    for row in csv.DictReader(f):\n        print(f\"Hi {row['name']}, thanks for asking about {row['service']}!\")"},
{h:"Scheduling",b:"To run a script on a schedule: Windows **Task Scheduler**, Mac/Linux **cron**, or a host's 'cron job' or 'scheduled job' feature."},
{h:"Project: AI email sorter",b:"",steps:["Make a CSV of 10 fake customer emails (subject, body).","Write a script that sends each to Claude asking: category (question, complaint, order, spam) and a one-line suggested reply.","Ask the AI to reply in JSON and parse it with json.loads.","Write the results to a new CSV.","Push to GitHub with a README explaining the time it would save."]}],
q:[["Which Python module reads spreadsheets saved as CSV?",["csv","json","os","math"],0,"Built in."],
["How do you get structured data back from an AI?",["Ask for JSON and parse it","Hope","Count words","Use print"],0,"Then json.loads it."]]},
{id:"u13w",t:"Unit 13 quiz wall",wall:true,cards:[{h:"Quiz wall: Automation",b:"Score 80% or more to unlock Unit 14."}],
q:[["Automation formula?",["Trigger → actions","Input → print","Key → lock","Start → stop"],0,"When this, do that."],
["Easiest no-code tool for beginners?",["Zapier","Git","Flask","VS Code"],0,"Simple and widely connected."],
["What's a webhook?",["An app calling your URL on an event","A loop","A file","A key"],0,"Instant reactions."],
["Schedule a script on Mac/Linux with?",["cron","pip","git","venv"],0,"cron runs on a schedule."],
["Why verify webhooks?",["Prevent fake requests","Speed","Style","Size"],0,"Security."],
["Hours saved is valuable because...",["Time costs businesses money","It's fun","It's required","It isn't"],0,"Sell the savings."],
["Get structured AI output by...",["Asking for JSON","Longer prompts only","Bigger models only","Luck"],0,"Then parse it."],
["Read CSV rows as dicts with?",["csv.DictReader","json.load","open only","print"],0,"Each row is a dict."],
["Who should own paid automation accounts while you're 15?",["A parent or the client","You by fibbing","A stranger","Nobody"],0,"Follow age rules."],
["Windows scheduling tool?",["Task Scheduler","cron","Paint","Notepad"],0,"Built into Windows."]]}
]}
);
