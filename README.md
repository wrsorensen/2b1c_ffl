[README_v1.6.29.txt](https://github.com/user-attachments/files/36025638/README_v1.6.29.txt)
v1.6.29 — Hot Sheet template rotation fix (+ Wasted Talent naming fix)

FILES CHANGED
- app.js
- index.html

WHAT CHANGED
- app.js: hotSheetTemplateIndex_() replaced the old "hash the week+category
  string, mod count" approach (weak avalanche on short sequential strings -
  confirmed live clumping: mercyKilling repeated the same line 4 weeks
  straight wk 10-13, managerMalfunction same, wastedTalent same) with a new
  hotSheetTemplateOrder_() that builds a deterministic shuffled order of
  all templates per category using a real integer mixer, then steps
  through one slot per week. Guarantees every template fires once before
  any of them repeat.
- Also fixed one wastedTalent template that never named the team at all
  (the "riding pine" line) - now reads "... riding pine for TeamName."
  like the other 4.
- index.html: version strings bumped to v1.6.29.

IMPORTANT - THIS IS A RE-DELIVERY
This same v1.6.29 zip was sent once already and never actually made it
live - confirmed by cross-checking this week's and last week's Hot Sheet
wording against the math, which matched the OLD broken rotation exactly,
not this fix. Make sure this one actually gets pushed and GitHub Pages
rebuilds - check the version badge on the live site after deploying to
confirm it says v1.6.29, not v1.6.27.

NOT TOUCHED
- Which categories fire / thresholds.
- styles.css, Code.gs, ESPN.gs - untouched, not included.

INSTALL
Replace app.js and index.html in the repo root. Rebuild/deploy GitHub
Pages. CONFIRM the live version badge actually updates to v1.6.29 before
calling this done - last time it silently didn't take.

TEST CHECKLIST
- App loads, version shows v1.6.29 (login line + Home badge) - don't skip
  this check, it's what caught the failed deploy last time
- Browse a few weeks of Hot Sheet - confirm no category repeats a line
  it used within the last 4 weeks
- The "riding pine" Wasted Talent line now always names a team
