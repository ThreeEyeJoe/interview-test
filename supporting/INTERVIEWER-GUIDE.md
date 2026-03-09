ABK Interviewer Guide
Loan Experience Test


OVERVIEW

Position:      Junior-to-Mid Level Developer (Marketing Tech)
Difficulty:    Medium — open-ended, tests thinking + building + design

What this tests:
  1. Creativity — what solution do they come up with?
  2. Technical — can they build a working app with frontend + backend?
  3. Design — does it look like something a real person would use?


BEFORE THE INTERVIEW

Setup checklist:
  [ ] Clone the starter/ folder onto the candidate's machine
  [ ] Run npm install in both starter/backend and starter/frontend
  [ ] Start backend: cd starter/backend && npm start (port 3001)
  [ ] Start frontend: cd starter/frontend && npm run dev (port 5173)
  [ ] Have the candidate brief ready to hand over


THE INTERVIEW


Phase 1 — Present the Problem (5 min)

Read this to the candidate:

  "We have a loan products page on our website. Personal loans, car loans,
   home finance, education loans — they're all there. But it's just text,
   rates, and an Apply button. Every bank has the same page.

   Customers don't know which product fits them. They don't understand what
   the rates actually mean. So they call us, visit a branch, or just leave.

   We want you to turn that page into something that actually helps people.
   How you do it is completely up to you."

Hand them the brief. Give them a minute to read it.


Phase 2 — Discussion (10 min)

Let them think out loud. Don't push them toward any specific solution. Ask:

  1. "When a customer lands on this page, what's going through their head?"
     - You're listening for: do they think about the customer or jump to code?

  2. "What would make them stay instead of leaving?"
     - You're listening for: do they understand what's missing from a static page?

  3. "How would you keep it simple?"
     - You're listening for: can they scope and prioritize?

  4. "Walk me through what you're planning to build."
     - They should have a rough idea before they start coding.

IMPORTANT: Don't suggest solutions. Don't say "calculator," "quiz,"
"comparison tool," or anything specific. If they ask "should I build X?"
say "whatever you think helps the customer."

If they ask about loan math, give them the formula freely:
  monthly = amount * (r * (1+r)^n) / ((1+r)^n - 1)
  where r = annual rate / 12 / 100, n = number of months

The test isn't about memorizing financial formulas.


Phase 3 — Build

What to watch:

  Early on   — Do they read the existing code? Check the API data?
  Midway     — Do they have UI on screen? Do they know where they're going?
  Later      — Does the core idea work? Are they polishing or still struggling?

Hints you can give:
  - The loan formula (above) if they need it
  - "Don't worry about perfect — show me it working"
  - "The api.js file is already pointed at the backend"

DO NOT hint at what to build.


Phase 4 — Review (5 min)

  1. "Show me what you built. Walk me through what the customer sees."
  2. "Why did you go with this approach?"
  3. "What would you add if you had another hour?"


WHAT TO LOOK FOR

Strong:
  - Thinks about the customer before thinking about code
  - Uses the API data, doesn't hardcode everything
  - Built something that actually helps the customer make a decision
  - UI looks clean and intentional
  - Can explain every choice they made

Weak:
  - Can't decide what to build after 10 minutes
  - Ignores the API, hardcodes everything
  - Built a static page that doesn't do anything interactive
  - No attention to design
  - Can't explain their own code
