# Portfolio
Desktop and Web Programming
1.  Introduction
This report walks through how I planned, designed, and built my personal portfolio website — a single-page site that introduces me, showcases my projects, and gives visitors an easy way to get in touch. Beyond documenting the finished product, the goal of this report is to be transparent about process: what I decided on my own, where I brought in AI assistance, and how I made sure the final result actually reflected my own judgement rather than an unreviewed AI output.
The site is a static, single-page application built with plain HTML, CSS, and vanilla JavaScript — no framework, no build step. That choice itself was part of the planning process, and I explain the reasoning behind it in Section 2.
2.  Planning and Design
2.1  Defining the goal
Before writing any code, I asked myself a simple question: who is this website for, and what does that person need to walk away knowing? The answer shaped everything downstream. A visitor — a recruiter, a potential freelance client, or a fellow student — should be able to, within about thirty seconds, understand who I am, what I can build, and how to reach me.
From that goal I drew up a short list of required sections before any design work began:
—	A hero/introduction that identifies me and my field (Software Engineering) immediately
—	An "About" section that gives personality and context, not just a resume summary
—	A skills breakdown, separated into technical and interpersonal skills
—	Academic background, projects, roles & responsibilities, work experience, certifications and achievements
—	A clear, low-friction contact section
2.2  Structuring the information (information architecture)
I treated the page like a set of small, self-contained "files" rather than one long scroll of undifferentiated text. Each section got its own identity — About, Skills, Academic background, Projects, Roles & Responsibilities, Work Experience, Certifications, Achievements, and Contact — tied together with a sticky tab-style navigation bar so a visitor can jump straight to what they care about instead of scrolling blindly.
2.3  Visual design direction
For the visual language, I leaned into a "developer workspace" theme rather than a generic corporate portfolio look. Each section is labeled like a file in a code editor (about.js, skills.json, education.md, projects/, roles.yml, experience.log, certs.pem, achievements.txt), which reinforces the identity of someone who thinks in code rather than slides. Concretely, the design decisions were:
—	A calm, off-white background (#F6F7F2) instead of pure white, so the page feels less clinical
—	A single confident accent colour — a deep green (#2F6F4E) — used consistently for links, active states, and highlights, with amber and slate as secondary accents
—	Pairing a geometric display font (Space Grotesk) for headings with a neutral body font (Inter) and a monospace font (JetBrains Mono) for the "file tag" labels and code-flavoured details
—	Rounded cards with soft borders and shadows for projects, certifications, and achievements, so the page doesn't feel like a wall of text
—	A sticky tab bar navigation that stays accessible while scrolling, with an active-state indicator
Before touching a design tool, I sketched the layout as a rough content outline — which section goes where, what's above the fold, what the hero looks like — and used that outline, plus a written description of the tone I wanted, as the starting brief I gave to my AI assistant (see Section 4).
3.  Development Process and Implementation Strategy
I approached the build in stages rather than trying to write the whole page at once. This kept each stage reviewable and made it much easier to catch problems early instead of debugging a fully assembled page.
3.1  Build stages
1.	Skeleton first: a bare HTML structure with all the section landmarks (id="about", id="skills", id="projects", etc.) and no styling, so the information architecture could be checked before any visual work started.
2.	Design tokens: defining CSS custom properties (--bg, --ink, --accent, --radius, font stacks) in a single :root block, so every colour and spacing decision lived in one place and could be tuned globally.
3.	Section-by-section styling: the hero and navigation first (since they're visible immediately and set the tone), then About, Skills, Education, Projects, Roles, Experience, Certifications, Achievements, and finally Contact.
4.	Interactivity pass: the tap-to-reveal contact popover on the avatar, the active-tab highlighting tied to scroll position, and smooth-scroll navigation.
5.	Responsiveness and accessibility pass: checking the layout at mobile widths, adding focus-visible outlines for keyboard navigation, and confirming colour contrast against the background.
6.	Content pass: writing and refining the actual copy (About text, project descriptions, roles) so it reads like me and not like a template.
7.	QA pass: testing links, anchors, hover/focus states, and rendering the page to visually confirm nothing broke.
3.2  Implementation strategy
I deliberately kept the implementation to plain HTML, CSS, and JavaScript with zero external dependencies beyond Google Fonts. For a single-page personal portfolio, a framework like React would have added build tooling, a bundler, and deployment complexity without a corresponding benefit — the page has no dynamic data, no routing beyond in-page anchors, and no state that needs to persist. Keeping it dependency-free also means the site loads fast and can be opened by simply double-clicking the HTML file, which matters for something this small.
Within the CSS, I used custom properties (CSS variables) as a lightweight design-system substitute — colours, radii, and font stacks are all declared once at the top of the stylesheet, so a single value change (for example, swapping the accent colour) propagates everywhere it's used instead of requiring a search-and-replace.
4.  Technologies and Tools Used
Category	Tool / Technology	Purpose
Markup	HTML5	Semantic page structure and section landmarks
Styling	CSS3 (custom properties, flexbox)	Layout, theming, responsive behaviour, animation
Behaviour	Vanilla JavaScript	Contact popover, active-tab highlighting, smooth scroll
Typography	Google Fonts — Space Grotesk, Inter, JetBrains Mono	Display, body, and monospace type pairing
Icons	Inline SVG	Lightweight, dependency-free iconography for contact and cert cards
Editor	Code editor (VS Code)	Writing and organising the HTML/CSS/JS source
Version tracking	Local file iterations	Keeping earlier versions to compare before/after AI edits
Browser DevTools	Chrome/Edge DevTools	Live inspection, responsive testing, contrast checking

No CSS framework (e.g. Bootstrap or Tailwind) or JavaScript framework was used. This was a deliberate choice explained in Section 3.2 — the project's scope didn't justify the overhead, and hand-writing the CSS gave me finer control over the specific, slightly unconventional "code-editor" aesthetic I was going for.
5.  AI Tools Used During Development
I used Claude (Anthropic) as an AI pair-programmer throughout the build. I treated it the way I'd treat a knowledgeable collaborator sitting next to me — someone whose first draft is often strong, but whose output I'm still responsible for checking, testing, and adjusting.
5.1  Where AI assistance was used
—	Turning a written layout brief into a first working HTML/CSS skeleton
—	Proposing a colour palette and font pairing based on the "developer workspace, calm and confident" mood I described
—	Drafting the CSS for specific components (the sticky tab bar, the avatar contact popover, the project cards) after I described the interaction I wanted
—	Writing the small JavaScript behaviours (scroll-based active-tab detection, popover open/close logic)
—	Reviewing my copy for the About section and offering alternate phrasings, which I then rewrote in my own voice
—	Debugging specific rendering issues (see Section 8) by explaining likely causes once I described the symptom
5.2  Where AI assistance was deliberately not used
—	The actual facts about me — education, projects, achievements, contact details — were supplied entirely by me; AI was never asked to invent biographical content
—	Final visual judgement calls (spacing, exact colour tuning, whether a section "felt right") were made by eye, by me, in the browser
—	The overall information architecture decision (which sections exist and in what order) was made before I opened any AI tool
6.  How AI Tools Were Used Effectively
The biggest lesson from this project was that AI output quality tracks prompt quality almost linearly. Vague requests produced generic, forgettable results; specific, constrained requests produced usable code. A few practices made the biggest difference:
6.1  Give constraints, not just goals
Instead of asking for "a portfolio website," I gave concrete constraints up front: no frameworks, specific fonts, a described colour mood, an exact list of sections, and a stated interaction ("tap the avatar to reveal contact options"). Constraints narrow the solution space and make the first draft dramatically closer to usable.
6.2  Work in small, reviewable increments
Rather than asking for the entire page in one prompt, I asked for one section or one component at a time — the hero, then the tab bar, then the project cards. This kept each AI-generated chunk small enough that I could actually read and understand every line before accepting it, and made it easy to isolate which change had caused a problem if something broke.
6.3  Ask AI to explain, not just produce
For anything I hadn't written before — like the scroll-based logic that highlights the active tab — I asked for a short explanation of how the code worked alongside the code itself. That turned the AI interaction into a learning exercise rather than a black-box copy-paste, and meant I could modify the logic myself afterwards without going back to ask again.
6.4  Iterate instead of accepting the first draft
Almost nothing was accepted verbatim on the first pass. My normal loop was: request → render and inspect → describe what's wrong or what I'd change → request a revision. This iterative back-and-forth consistently produced better results than trying to write one perfect prompt.
7.  Examples of Prompts Provided to AI Tools
Below are representative prompts used at different stages of the build, shown roughly in the order they were used. They illustrate the shift from broad planning prompts early on to narrow, surgical prompts later in the process.
Stage 1 — Structural planning
I'm building a single-page personal portfolio for myself, a Software
Engineering student. Sections needed: hero/intro, about, skills
(technical + soft), academic background, projects, roles &
responsibilities, work experience, certifications, achievements,
contact. Suggest a logical order and a navigation approach for
jumping between sections on one page.
Stage 2 — Visual direction
I want a 'developer workspace' aesthetic — like each section is a
file in a code editor (e.g. about.js, skills.json). Calm off-white
background, one confident accent colour (a deep green), a
geometric heading font paired with a clean body font and a
monospace font for small labels. Propose a colour palette as CSS
variables and a font pairing from Google Fonts.
Stage 3 — Component-level build
Build the sticky navigation tab bar described above: horizontally
scrollable on mobile, no visible scrollbar, each tab shows a small
dot and label, and the active tab (matching the section in view)
gets an accent-coloured underline and dot. Give me the HTML and
CSS only for now.
Stage 4 — Interaction / JavaScript
I have a circular avatar button in the hero. On click, it should
reveal a small popover underneath with Email and WhatsApp links,
styled like a terminal command list. Clicking outside should close
it. Write the vanilla JS for open/close and explain how the
outside-click detection works.
Stage 5 — Debugging
The active-tab underline isn't updating when I scroll past the
Projects section — it stays stuck on Skills. Here is my scroll
listener function [pasted code]. What's the likely cause?
Stage 6 — Copy refinement
Here is a draft of my About section [pasted draft]. I want it to
sound practical and a little understated, not like a generic
LinkedIn summary. Suggest edits to specific sentences, not a full
rewrite — I want to keep this in my own voice.
8.  How AI Suggestions Were Evaluated and Modified
Every AI suggestion went through the same informal checklist before it was accepted into the codebase:
8.	Does it actually run? — Every code suggestion was pasted in and rendered locally before being trusted, never assumed correct from reading alone.
9.	Does it match the constraints I gave? — If a suggestion introduced a dependency I'd ruled out, or drifted from the described colour palette, it was rejected or trimmed back rather than accepted wholesale.
10.	Do I understand every line? — Anything I couldn't explain back in my own words, I asked the AI to clarify before keeping it. Code I don't understand isn't code I can maintain.
11.	Does it look right in the browser, not just in theory? — Several AI-suggested spacing and sizing values looked reasonable in isolation but needed manual tuning once seen against real content and real screen widths.
12.	Is the content accurate? — Any AI-suggested wording about my background, skills, or projects was checked against the facts and rewritten where it overstated or generalised something.
8.1  Concrete examples of modification
—	The AI's first pass at the colour palette used a brighter, more saturated green; I manually darkened the accent colour after seeing it clash with the off-white background in the browser.
—	An AI-suggested version of the About section leaned too promotional ("a passionate, driven developer..."); I rewrote it in plainer language that matched how I'd actually describe myself out loud.
—	The first JavaScript draft for the contact popover didn't handle the case of tapping the avatar twice in a row correctly; I traced the state logic myself and adjusted the toggle condition after the AI's explanation didn't fully account for it.
—	Card spacing and font sizes generated by AI for the project grid were adjusted by roughly 15–20% after viewing the page at actual mobile widths, since the initial values were tuned for a wider viewport.
9.  Challenges Faced and How They Were Solved
Challenge	How it was solved
Keeping the single-page layout from feeling like an undifferentiated wall of content	Introduced the file-tag labelling convention (about.js, skills.json, etc.) and a sticky tab bar so each section reads as a distinct, navigable unit rather than one continuous scroll.
Active-tab highlighting not updating reliably while scrolling	Debugged the scroll-position calculation with AI's help, isolated the bug to an incorrect offset boundary between sections, and corrected the threshold logic myself after understanding the explanation.
AI-suggested copy sounding generic or overly promotional	Used AI output as a first draft only for structure, then rewrote the actual sentences by hand so the tone matched how I naturally talk about my work.
Balancing a distinctive visual style against readability and accessibility	Manually checked colour contrast for text against the background, added focus-visible outlines for keyboard users, and simplified a few overly decorative elements that hurt legibility.
Getting the mobile layout to feel intentional rather than just 'shrunk down'	Tested at multiple breakpoints directly in the browser and adjusted spacing, font sizes, and the tab bar's horizontal scroll behaviour by hand rather than relying on the desktop values.
10.  Overall Strategy and Learning Experience
10.1  Strategy in one sentence
Plan the structure and content myself, use AI to accelerate the mechanical parts of implementation, and never let AI make a decision I couldn't personally justify if asked.
10.2  What I learned about building with AI
—	Specific prompts save more time than they cost — a extra thirty seconds spent describing constraints routinely saved several rounds of back-and-forth.
—	AI is much stronger at implementation (turning a described component into working CSS/JS) than at judgement calls (whether something looks right, whether copy sounds authentic).
—	Treating AI-generated code as a first draft rather than a final answer kept me actively learning — since I still had to read, understand, and sometimes rewrite it, I came out of the project understanding my own codebase completely.
—	Breaking the build into small stages made the whole project easier to manage with or without AI — it's simply good engineering practice that also happens to make AI collaboration safer and easier to review.
10.3  What I'd do differently next time
I'd write my content-only draft (the actual About text, project descriptions) before any AI-assisted styling work, so the layout is built around real copy from the start rather than placeholder text that later needs to be reconciled with the design.
11.  Conclusion
Building this portfolio was as much an exercise in disciplined process as it was in front-end development. Planning the information architecture and visual direction before writing code gave the project a clear target; breaking implementation into small, reviewable stages made it possible to use AI assistance productively without losing ownership of the result; and treating every AI suggestion as a draft to be tested, understood, and — where necessary — rewritten kept the final site an honest reflection of my own decisions. The result is a small, fast, dependency-free website that I can explain line by line, built faster than I could have built it alone, without giving up understanding of any part of it.

