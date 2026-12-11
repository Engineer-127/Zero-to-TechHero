/* Cyber Phase 9: Capstone & an Offensive-Security Career (Weeks 16-17)
   Prove mastery end to end on an authorised lab, then plan a legal ethical-hacking career.
   The rule throughout: only ever test systems you own or are given written permission to test. */
export default {

/* ---------- Week 16: Full-scope capstone engagement and reporting ---------- */
"w16-1": {
 m: "Sixteen weeks in, you do the whole thing yourself: scope, attack, defend, report. This is the job.",
 e: "Your capstone is a complete engagement on an authorised lab (ideally the Active Directory lab you built, which mimics a real organisation). Today you plan it like a professional: define the scope and objectives, write the rules of engagement and authorisation (yes, even for your own lab, to cement the habit), set up your note-taking and evidence workflow, and establish the methodology you'll follow. A well-planned engagement is half the battle and the mark of a professional.",
 k: ["Define scope, objectives and rules of engagement before any testing", "Even on your own lab, write the authorisation, the habit is the point", "Set up structured note-taking and an evidence workflow up front", "Follow a methodology: recon, enumerate, exploit, escalate, pivot, document", "Plan how you'll show both the attack and its detection/prevention"],
 t: ["Choose your capstone target (ideally your AD lab) and define its scope", "Write the rules of engagement and authorisation", "Set up your evidence and note-taking workflow", "State the methodology and objectives for the engagement", "Plan to capture, for each finding, both the attack and the defence"],
 note: "Run the capstone only on a lab you own or a sandboxed, authorised environment. Define scope and authorisation before you start.",
 q: [["Why define scope and rules of engagement even for your own lab?", "To build the professional reflex of never testing without clear authorisation and boundaries, so that on real engagements it's automatic and you never stray out of scope, the behaviour that keeps testing legal."],
     ["What does good engagement planning include?", "Defined scope and objectives, rules of engagement and authorisation, an evidence and note-taking workflow, a methodology to follow, and a plan to document both attack paths and their remediation/detection."]],
 x: ["Diving into testing with no scope, plan or evidence workflow", "Testing anything outside your own lab or an authorised environment"],
 d: "You have a planned capstone: scope, authorisation, methodology and evidence workflow ready.",
 min: 60
},
"w16-2": {
 m: "Now execute the full attack chain you've trained for, methodically, on your authorised lab.",
 e: "Today you run the engagement: reconnaissance and enumeration, finding and exploiting a weakness for initial access, escalating privileges, and (in an AD lab) moving toward domain compromise, documenting every step with evidence as you go. This brings together Phases 3 through 6 into one coherent attack narrative. The discipline, enumerate thoroughly, verify before exploiting, record everything, is exactly what separates a professional engagement from random poking.",
 k: ["Execute methodically: recon, enumerate, exploit, escalate, pivot", "Document each step with evidence (commands, output, screenshots) in real time", "Verify before exploiting; stay within your defined scope", "In an AD lab, chain toward domain compromise as a realistic goal", "The output is a clear, reproducible attack narrative"],
 t: ["Run recon and thorough enumeration of your capstone target", "Gain initial access through a verified weakness, documenting it", "Escalate privileges and (in AD) pivot toward domain control", "Capture evidence at every step", "Keep your notes organised into a reproducible narrative"],
 note: "Execute only within your authorised lab scope.",
 q: [["What does a professional attack narrative look like?", "A clear, reproducible, evidence-backed sequence from initial access through escalation and pivoting to the objective, each step justified and documented, so a reader could follow or repeat it and understand the impact."],
     ["Why document in real time during an engagement?", "Because details are lost quickly; real-time evidence capture ensures accuracy, reproducibility, scope compliance, and a complete record for the report, rather than reconstructing from memory later."]],
 x: ["Rushing to exploit before thorough enumeration", "Poor real-time documentation, leading to gaps in the report"],
 d: "You've executed the engagement's attack chain on your lab with full, evidence-backed documentation.",
 min: 120
},
"w16-3": {
 m: "A great engagement shows both sides: here's how I got in, and here's exactly how you'd have stopped me.",
 e: "What makes you valuable isn't just breaking in, it's turning the engagement into defence. Today you go back through each step of your attack and document how it could have been detected (which log, which SIEM rule, which ATT&CK technique) and prevented (which control, config or patch). This dual view, offence paired with defence, is what organisations and national-security teams actually need, and it's the difference between a report that impresses and one that just lists problems.",
 k: ["For each attack step: how would it be detected, and how prevented?", "Detection: the log source, the signal, the ATT&CK technique, the rule", "Prevention: the control, configuration, patch or design change", "This dual view is the real value of an engagement", "It directly maps your offensive findings to defensive action"],
 t: ["List every step of your attack chain", "For each, write how a defender would detect it (source + technique)", "For each, write the specific prevention/control", "Map the steps to MITRE ATT&CK techniques", "Prioritise the defences by impact (which breaks the chain)"],
 q: [["Why pair every finding with both detection and prevention?", "Because the goal of an assessment is to improve security; showing how each step is detected and prevented turns an attack story into an actionable defensive roadmap, which is what clients and employers value most."],
     ["How do you prioritise remediation from an engagement?", "By impact and by what breaks the attack chain earliest or most broadly, fixing the step that most reduces risk first, while also addressing quick wins and defence-in-depth measures."]],
 x: ["A report that lists attacks but no detections or prevention", "Treating detection and prevention as optional extras"],
 d: "You've mapped each attack step to its detection and prevention, prioritised by impact.",
 min: 90
},
"w16-4": {
 m: "The report is the product you deliver. Clear communication is as important as the hacking itself.",
 e: "You now write the professional penetration-test report: an executive summary (business risk in plain language for leadership), scope and methodology, detailed findings each with severity, impact, reproduction and remediation, and an evidence appendix. Mapping findings to a framework (NIST CSF or MITRE ATT&CK) adds credibility. A brilliant engagement that nobody can understand or act on is wasted; the report is where your work becomes impact.",
 k: ["Report structure: exec summary, scope/methodology, findings, remediation, appendix", "Executive summary: risk and business impact in plain language", "Each finding: severity, impact, reproduction, remediation", "Map findings to NIST CSF / ATT&CK for credibility and clarity", "Write for two audiences: leadership and the technical team"],
 t: ["Write the executive summary of your capstone in plain language", "Document each finding with severity, impact, reproduction and fix", "Assign and justify risk ratings", "Map findings to a framework (NIST CSF / ATT&CK)", "Assemble the full report with an evidence appendix"],
 q: [["What sections does a penetration-test report contain?", "An executive summary for leadership, scope and methodology, detailed findings (each with severity, impact, reproduction and remediation), and appendices with evidence, often mapped to a framework like NIST CSF or ATT&CK."],
     ["Why is the executive summary so important?", "It communicates overall risk and business impact to decision-makers who won't read the technical detail but control priorities and budget for remediation."]],
 x: ["Only technical detail, no executive summary", "Findings without justified severity or actionable remediation"],
 d: "You've written a complete, framework-mapped penetration-test report from your capstone.",
 min: 120
},
"w16-5": {
 m: "Polish and publish. A capstone nobody sees can't open a door; a polished one opens many.",
 e: "Today you refine the report and publish it as a portfolio piece: proofread, make the findings and visuals clear, redact anything that shouldn't be public, and present it where employers will see it (a blog, GitHub, or a write-up site). A well-presented capstone, especially one on an AD lab with detection and prevention mapped, is concrete proof of end-to-end skill and a standout in applications, including for government and defence roles that value demonstrated capability.",
 k: ["Proofread and polish; clarity and professionalism matter", "Redact anything sensitive before publishing", "Publish where employers look: blog, GitHub, write-up platforms", "A capstone with attack + detection + prevention stands out", "This is portfolio gold for serious security roles"],
 t: ["Proofread and polish the report for clarity and professionalism", "Redact anything that shouldn't be public", "Add clear visuals (diagrams, attack-path graph) where helpful", "Publish it as a portfolio write-up", "Write a short summary post linking to it"],
 q: [["What makes a capstone report stand out to employers?", "End-to-end execution on a realistic target, clear writing with an executive summary, findings paired with detection and prevention, framework mapping, and professional presentation, demonstrating both technical skill and communication."],
     ["Why publish your security work?", "Visible, well-presented work is concrete proof of capability that employers, including government and defence, weigh heavily, especially for candidates without prior formal experience."]],
 x: ["Leaving a great report unpublished", "Publishing sensitive details without redaction"],
 d: "Your capstone report is polished, redacted and published as a portfolio piece.",
 min: 60
},
"w16-6": {
 m: "Step back and see how far you've come, and turn the whole journey into a single, powerful story.",
 e: "You've covered the full offensive arc: foundations and a legal lab, networking and Linux, reconnaissance, web application hacking, system exploitation and privilege escalation, Windows and Active Directory, wireless, and mobile (Android and iOS). Today you consolidate: review what you've built, identify your strengths, and craft the story you'll tell in interviews, who you are, what you can do (with your capstone as proof), and where you're going. This narrative, backed by real work, is what converts skill into opportunity.",
 k: ["You've built a complete offensive skill set, each attack paired with its fix", "Consolidate your portfolio: capstone, write-ups, detections, lab work", "Identify your strengths and the specialisation that excites you", "Craft your interview story: background, proof, direction", "Real work beats claims, your artefacts are the evidence"],
 t: ["Review and list everything you've built across the course", "Identify your strongest areas and what you enjoyed most", "Draft your 90-second 'tell me about yourself' for security roles", "Note your proof points (capstone, detections, DFIR case, etc.)", "Pick the offensive specialisation you'll plan your certifications around next"],
 q: [["Tell me about your path into cybersecurity.", "A structured, hands-on journey from fundamentals through recon, web, system and Active Directory exploitation, wireless and mobile hacking, all in legal labs, proven by concrete artefacts (a full capstone penetration-test report and lab write-ups), aimed at a hands-on offensive security role."],
     ["How do you demonstrate skill without prior job experience?", "With a visible body of real work: a capstone penetration-test report, lab and CTF write-ups, HackTheBox/TryHackMe progress and in-scope bug-bounty findings, plus relevant certifications, concrete evidence of capability."]],
 x: ["Underselling the breadth and depth you've actually built", "A story with no concrete proof points"],
 d: "You've consolidated your portfolio and can tell a compelling, evidence-backed security story.",
 min: 60
},
"w16-p": {
 m: "Deliver the masterpiece: a complete, published engagement report that proves you can do the whole job.",
 e: "Your capstone deliverable is the finished, published penetration-test report on your authorised lab (ideally your AD environment): scope to remediation, every finding paired with detection and prevention, mapped to a framework, professionally written and presented. This single artefact demonstrates the full arc of the masterclass, offence understood deeply, defence built from it, and the ability to communicate, and is the centrepiece of your security portfolio.",
 k: ["A complete, published engagement report on an authorised lab", "Full chain: recon to objective, with evidence", "Every finding paired with detection and prevention, framework-mapped", "Professional writing and presentation", "The centrepiece of your portfolio"],
 t: ["Finalise the full report (exec summary to appendix)", "Confirm every finding has detection + prevention + framework mapping", "Ensure the attack narrative is clear and reproducible", "Publish it (redacted) as your portfolio centrepiece", "Share it with a short summary of what it demonstrates"],
 note: "The capstone targets only a lab you own or an authorised environment.",
 q: [["Walk me through your capstone engagement.", "I scoped and authorised the engagement, performed recon and enumeration, gained initial access, escalated privileges and pivoted toward the objective (e.g. domain compromise in my AD lab), documenting with evidence; then I mapped each step to its detection and prevention and a framework, and delivered a professional report with an executive summary and prioritised remediation."],
     ["What does this capstone prove about you?", "That I can run an engagement end to end, think as both attacker and defender, map findings to detection, prevention and frameworks, and communicate clearly to technical and non-technical audiences, the full professional skill set."]],
 x: ["An incomplete report or one without detection/prevention", "Not publishing the finished work"],
 d: "Your complete, published capstone engagement report is live as your portfolio centrepiece.",
 min: 180
},

/* ---------- Week 17: Certifications, specialisation and an ethical-hacking career ---------- */
"w17-1": {
 m: "You've tasted every part of the attack surface. Now choose where to go deep, because specialists get hired.",
 e: "The course deliberately spanned web, systems, Active Directory, wireless and mobile so you could feel each area and find what fits you. Real offensive careers specialise: network/infrastructure pentesting, web application security, Active Directory / internal red teaming, mobile security research (Android and iOS), or bug-bounty hunting. Each is in demand. Today you pick a primary specialisation (and maybe a secondary) from what you enjoyed and did well, and that choice shapes your certification and job plan.",
 k: ["Offensive specialisations: network, web, AD/red team, mobile, bug bounty", "Specialists are hired faster than generalists", "Choose from what you enjoyed and were good at", "Mobile security research is a fast-growing, under-supplied niche", "Your specialisation drives your cert and portfolio choices"],
 t: ["List the areas you covered and rate your enjoyment and skill in each", "Pick a primary offensive specialisation (and optional secondary)", "Find 3 job listings in that specialisation and note the required skills", "List the gaps between those requirements and your current skills", "Write a one-line goal for the next 90 days"],
 q: [["What are the main offensive security specialisations?", "Network/infrastructure penetration testing, web application security, Active Directory / internal red teaming, mobile (Android/iOS) security research, and bug-bounty hunting, each a distinct, in-demand path."],
     ["Why specialise instead of staying a generalist?", "Employers hire for depth in the role they need filled; a demonstrable specialisation (with proof) makes you the obvious candidate, while breadth still helps you reason across the whole attack chain."]],
 x: ["Trying to be expert in everything at once", "Choosing a specialisation with no interest in the day-to-day work"],
 d: "You've chosen an offensive specialisation and identified the skills gap to close.",
 min: 60
},
"w17-2": {
 m: "The right certification proves your chosen specialisation to employers and ATS filters alike.",
 e: "Certifications open doors, especially early. Match the cert to your path: OSCP for network/infra and general pentesting (hands-on, respected), eWPT/Burp Suite Certified Practitioner for web, OSEP/CRTP for Active Directory and red teaming, and mobile-focused certs (eMAPT) or the OWASP MASVS/MASTG body of knowledge for mobile. CEH is widely recognised by HR filters. Today you plan which to pursue, in what order, and budget the time and cost. A practical, exam-by-doing cert beats a multiple-choice one for demonstrating real skill.",
 k: ["Match the cert to your specialisation, not hype", "Hands-on exams (OSCP, eMAPT, OSEP) prove real skill", "CEH/Security+ pass many HR/ATS filters", "Mobile path: eMAPT, grounded in OWASP MASVS/MASTG", "Plan order, time and cost realistically"],
 t: ["Shortlist 2 certifications aligned to your specialisation", "Read each exam's format, cost and prerequisites", "Pick the first one and set a target date", "Build a weekly study plan toward it", "Note the free resources that map to its syllabus"],
 note: "Every practice environment for a cert is a legal lab or the provider's own range. Never practise cert techniques on systems you don't own or aren't authorised to test.",
 q: [["Which certification suits a hands-on ethical hacker?", "OSCP is the most respected entry-to-intermediate hands-on pentesting cert; for web, the Burp Suite Certified Practitioner or eWPT; for Active Directory/red team, CRTP or OSEP; for mobile, eMAPT with the OWASP MASTG."],
     ["Why prefer practical exams over multiple-choice ones?", "Because exploiting real machines under time pressure demonstrates genuine capability, which employers trust far more than a theory exam, though a recognised theory cert can still help pass HR filters."]],
 x: ["Collecting certs with no hands-on skill behind them", "Chasing an expensive cert before you're ready"],
 d: "You have a concrete, dated certification plan matched to your specialisation.",
 min: 60
},
"w17-3": {
 m: "A public portfolio of real, legal work is the fastest way to prove you can actually do the job.",
 e: "Employers trust artefacts over claims. Build a visible portfolio: your capstone report, write-ups of retired HackTheBox/TryHackMe machines and CTFs, lab builds (your AD domain, your mobile test setup), and, once you're ready, in-scope bug-bounty findings. Keep a clean GitHub and a simple blog. Write-ups show your methodology and communication, the two things that get you hired, and respecting disclosure rules (only retired boxes, only in-scope targets) itself signals professionalism.",
 k: ["Artefacts beat claims: show, don't tell", "Publish capstone + machine/CTF write-ups + lab builds", "Only write up retired boxes and in-scope, disclosed findings", "A clean GitHub and a simple blog are enough", "Write-ups prove methodology and communication"],
 t: ["Set up a GitHub profile and a simple blog or write-up site", "Publish your capstone report (redacted) as the centrepiece", "Write up 2 retired lab machines, showing your methodology", "Add your lab-build notes (AD, mobile test setup) as guides", "Link it all from a short, clear profile README"],
 note: "Only publish write-ups of retired/official lab machines, CTFs, or findings you are authorised to disclose. Never publish details of unauthorised testing.",
 q: [["How do you prove skill without job experience?", "With a visible body of legal work: a capstone penetration-test report, retired-machine and CTF write-ups, documented lab builds, and in-scope bug-bounty findings, concrete evidence of methodology, skill and communication."],
     ["Why are write-ups valuable to employers?", "They reveal how you think and work through a problem and how clearly you communicate, which matter as much as the exploit itself, and they show you respect disclosure and scope rules."]],
 x: ["An empty GitHub and no write-ups", "Publishing details of out-of-scope or unauthorised testing"],
 d: "Your public portfolio is live, led by your capstone and two machine write-ups.",
 min: 90
},
"w17-4": {
 m: "Bug bounties turn practice into real, legal, paid experience, if you stay strictly in scope.",
 e: "Bug-bounty platforms (HackerOne, Bugcrowd) authorise testing of specified in-scope assets under published rules, often with a safe-harbour promise for good-faith research. This is where you apply web and mobile skills on real targets, legally. Today you learn to read a program's scope and rules before touching anything, pick a beginner-friendly program, and understand the responsible-disclosure workflow. Out-of-scope testing, even on a bounty target, is a crime, so scope discipline is the whole game.",
 k: ["Bounty programs authorise only specified in-scope assets", "Always read scope + rules + safe-harbour before testing", "Start with beginner-friendly, wide-scope programs", "Responsible disclosure: report privately, don't exploit further", "Out-of-scope testing is illegal, bounty or not"],
 t: ["Create accounts on HackerOne and Bugcrowd and read their guidelines", "Pick one beginner-friendly program and read its scope in full", "Write down exactly what is in and out of scope for it", "Map which of your skills apply to that program", "Draft a template for a clear, reproducible bug report"],
 note: "On any real program, test only in-scope assets, strictly under the program's rules. Anything outside the authorised scope is unlawful.",
 q: [["What makes bug-bounty testing legal?", "The program's explicit authorisation of specified in-scope assets under published rules, often with a safe-harbour clause, testing anything outside that scope remains unauthorised access and a crime."],
     ["What is responsible disclosure?", "Reporting a vulnerability privately to the owner (or via the program), giving them time to fix it, and not exploiting it further or disclosing it publicly without permission."]],
 x: ["Testing assets that aren't in scope", "Escalating or exfiltrating data beyond proving the bug"],
 d: "You can read a bounty program's scope and have a disclosure-ready report template.",
 min: 75
},
"w17-5": {
 m: "Offensive skill decays fast. A habit of continuous, legal practice is what keeps you employable.",
 e: "The field moves constantly, new techniques, new platforms, new defences. The professionals who last build a learning habit: regular CTFs, new retired boxes, following researchers and advisories, and reading write-ups. Today you set up that routine so skill compounds instead of fading. Pick your platforms, your information sources, and a sustainable weekly cadence, all on legal targets.",
 k: ["Skills fade without regular practice", "CTFs and retired boxes keep you sharp, legally", "Follow researchers, advisories and disclosure write-ups", "A sustainable weekly cadence beats bursts of cramming", "Learning in public (write-ups) compounds reputation"],
 t: ["Pick your regular practice platforms (HTB, THM, PortSwigger, CTFs)", "Choose 5 researchers/sources to follow for new techniques", "Set a realistic weekly practice schedule and protect it", "Commit to writing up one machine or bug per month", "Join one community (forum/Discord) to learn and ask"],
 q: [["How do you keep offensive skills current?", "A sustained habit of legal practice, CTFs, retired boxes, following researchers and advisories, and regular write-ups, so skill compounds instead of decaying as techniques and defences change."],
     ["Why learn in public?", "Regular write-ups cement your own understanding, build a visible reputation and portfolio, and connect you to a community that accelerates your learning."]],
 x: ["Stopping practice after the course", "Cramming in bursts instead of a steady cadence"],
 d: "You have a sustainable weekly practice-and-learning routine on legal targets.",
 min: 45
},
"w17-6": {
 m: "Pull it together into a plan: where you're going, how you'll prove it, and the first concrete steps.",
 e: "You've chosen a specialisation, a certification, a portfolio and a practice habit. Today you turn them into a single 90-day plan with dates and milestones, and craft the interview story that ties your capstone and write-ups to the role you want. A plan with real artefacts behind it is what converts skill into a job offer, in pentesting, web or mobile security, or red teaming.",
 k: ["A dated 90-day plan: cert milestone, portfolio pieces, applications", "Your interview story: who you are, proof, direction", "Artefacts (capstone, write-ups) are your evidence", "Target roles that match your specialisation", "Review and adjust the plan monthly"],
 t: ["Write a 90-day plan with weekly milestones toward your goal", "Draft your 90-second 'tell me about yourself' for the role", "List your proof points (capstone, write-ups, CTFs, findings)", "Shortlist 10 target companies/roles and their requirements", "Set a monthly review date to adjust the plan"],
 q: [["Tell me about your path into ethical hacking.", "A structured, hands-on journey from fundamentals through recon, web, system and Active Directory exploitation, wireless and mobile hacking, all in legal labs, proven by a full capstone report and public write-ups, aimed at a hands-on offensive-security role in my chosen specialisation."],
     ["What's your plan to land your first role?", "A dated 90-day plan: finish a hands-on certification, publish portfolio write-ups, practise weekly on legal targets, gather in-scope bug-bounty experience, and apply to roles matching my specialisation, with my capstone as proof."]],
 x: ["A vague goal with no dates or milestones", "A story with no concrete proof points"],
 d: "You have a dated 90-day career plan and a tight, evidence-backed interview story.",
 min: 60
},
"w17-p": {
 m: "Your final deliverable: a published portfolio and a concrete career plan that make you hireable now.",
 e: "Bring everything together into one package: your published capstone report, two or more machine/CTF write-ups, documented lab builds, a clean GitHub and blog, a dated certification plan, and a 90-day job-hunt plan with a tight interview story. This is the bridge from this course to a paid, legal, offensive-security role, and the proof that you can both break systems (with permission) and communicate the fix.",
 k: ["A complete, public portfolio led by the capstone", "A dated certification and 90-day job-hunt plan", "A tight, evidence-backed interview story", "Everything legal: labs, retired boxes, in-scope findings", "The bridge from course to career"],
 t: ["Finalise and link your portfolio (capstone + write-ups + labs)", "Lock in your certification plan with dates", "Finalise your 90-day job-hunt plan and interview story", "Do one mock interview and refine your answers", "Apply to your first 3 target roles"],
 note: "Everything in your portfolio reflects legal work only: your own labs, official platforms, and authorised, in-scope targets.",
 q: [["What does your portfolio prove to an employer?", "That I can run an offensive engagement end to end on authorised targets, specialise in my chosen area, communicate findings and fixes clearly, and keep learning, backed by a capstone report, write-ups and a concrete plan."],
     ["How will you keep growing after you're hired?", "By maintaining my weekly legal-practice habit, pursuing my next certification, contributing write-ups, and deepening my specialisation as techniques and defences evolve."]],
 x: ["A plan with no published proof behind it", "Leaving the course without applying anywhere"],
 d: "Your portfolio is published and your dated career plan is in motion, with your first applications sent.",
 min: 150
}
};
