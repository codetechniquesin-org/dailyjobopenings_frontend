/*
 * Career guides — original editorial content for Daily Job Openings.
 *
 * Each guide is plain data so it can be rendered on the client AND
 * pre-rendered to static HTML at build time (see scripts/prerender.mjs).
 *
 * Block types inside `sections[].blocks`:
 *   "string"                 → paragraph
 *   { list: [...] }          → bulleted list
 *   { steps: [...] }         → numbered list
 *   { tip: "..." }           → highlighted tip box
 *   { qa: [[q, a], ...] }    → question / answer pairs
 *
 * When you edit or add a guide, update `updated` so readers (and Google)
 * can see the content is maintained.
 */

export const GUIDE_AUTHOR = "Daily Job Openings Editorial Team";

const guides = [
  /* ───────────────────────────────────────────── 1 */
  {
    slug: "how-to-spot-fake-job-offers",
    title: "How to Spot Fake Job Offers and Recruitment Scams in India",
    description:
      "A practical checklist to recognise fake job offers, registration-fee scams, task-based WhatsApp and Telegram frauds, and forged offer letters before you lose money or personal data.",
    category: "Job Safety",
    readTime: 9,
    updated: "2026-12-13",
    intro:
      "Every week, freshers write to us asking whether a message, call or offer letter they received is genuine. Most of the time the honest answer is no. Recruitment fraud in India has become organised and convincing: scammers copy real company logos, create look-alike email domains and even run fake video interviews. This guide explains the patterns we see most often and gives you a simple checklist to verify any opportunity before you share documents or pay a single rupee.",
    sections: [
      {
        heading: "The golden rule: genuine employers never charge you",
        blocks: [
          "No legitimate company — whether it is a multinational, an Indian IT services firm or a government department — asks a candidate to pay for an interview slot, a training kit, a laptop, a background verification, an ID card or a \"refundable security deposit\". Government recruitment bodies do charge an application fee, but only through their official website or a notified payment gateway, and the amount is printed in the official notification.",
          "If anyone asks you to transfer money to a personal UPI ID, a bank account in an individual's name, or a \"processing partner\", stop the conversation. It does not matter how professional the documents look.",
        ],
      },
      {
        heading: "The most common scam patterns",
        blocks: [
          { list: [
            "Registration or processing fee: you are \"shortlisted\" without applying, then asked to pay ₹500–₹5,000 to confirm the interview.",
            "Task-based or \"work from home\" scams: you are added to a WhatsApp or Telegram group, paid a small amount for liking videos or writing reviews, and then pushed to \"invest\" for higher-paying tasks. The money you put in never comes back.",
            "Fake offer letters: a polished PDF with a real company's logo, sent from a free email address or a look-alike domain (for example, a hyphen or extra word added to the real domain).",
            "Training-then-placement traps: a \"guaranteed placement\" that requires you to buy an expensive course first, often with a loan arranged on the spot.",
            "Data harvesting: a fake recruiter collects your Aadhaar, PAN, bank details and photographs \"for onboarding\" and later misuses them.",
            "Fake overseas jobs: a visa-and-ticket fee is demanded for jobs abroad, sometimes leading to serious trafficking risks.",
          ] },
        ],
      },
      {
        heading: "A 7-step verification checklist",
        blocks: [
          { steps: [
            "Find the job on the company's own careers page. Type the company's website address yourself instead of clicking a link in the message. If the role is not listed there, treat the offer as unverified.",
            "Check the sender's email domain letter by letter. Recruiters of large companies email from the company domain, not from Gmail, Yahoo or Outlook addresses.",
            "Ask how you were shortlisted. A genuine recruiter can tell you which application, referral or campus process your profile came from.",
            "Look for a real interview. Offers that arrive without any technical or HR interview — or after a five-minute chat — are a major warning sign.",
            "Never share OTPs, UPI PINs or net-banking passwords. No onboarding process needs them.",
            "Search the company name plus words like \"scam\" or \"fraud\". Many companies publish fraud warnings on their careers pages listing the only domains they use.",
            "Talk to someone. A senior, a placement officer or a friend working at the company can usually confirm within minutes whether a process is real.",
          ] },
          { tip: "On Daily Job Openings, the \"Apply\" button on every listing points to the employer's official careers page or the official government portal. If a link ever takes you somewhere that asks for money, please report it to us through the Contact page." },
        ],
      },
      {
        heading: "Red flags inside an offer letter",
        blocks: [
          "Forged offer letters have improved, but they still tend to share a few tell-tale signs. Read the letter slowly and look for these:",
          { list: [
            "Salary that is far above what the role normally pays for freshers, with no interview to justify it.",
            "Spelling mistakes in the company name, the address or the signatory's designation.",
            "A request to pay for anything, or a bank account for \"refundable deposits\".",
            "Joining instructions that only use WhatsApp, with no HR email thread or onboarding portal.",
            "Urgency: \"accept within 2 hours or the offer will be cancelled\".",
          ] },
        ],
      },
      {
        heading: "What to do if you have already paid or shared documents",
        blocks: [
          { steps: [
            "Stop all further payments immediately, even if you are promised a refund after one more transfer.",
            "Call the national cyber-crime helpline 1930 and file a complaint on the National Cyber Crime Reporting Portal (cybercrime.gov.in) as early as possible — quick reporting improves the chance of freezing the money.",
            "Inform your bank and ask them to raise a dispute on the transaction.",
            "If you shared Aadhaar, you can lock your biometrics through the official UIDAI website or mAadhaar app.",
            "Keep screenshots of every chat, payment receipt and email; you will need them for the complaint.",
          ] },
        ],
      },
      {
        heading: "Key takeaways",
        blocks: [
          "Real jobs are earned through applications, tests and interviews — never bought. Verify every opportunity on the official company website, keep your money and OTPs to yourself, and report suspicious offers so other freshers do not fall into the same trap.",
        ],
      },
    ],
  },

  /* ───────────────────────────────────────────── 2 */
  {
    slug: "fresher-resume-guide",
    title: "How to Write an ATS-Friendly Resume as a Fresher (With Examples)",
    description:
      "Step-by-step guidance for building a one-page fresher resume that gets through Applicant Tracking Systems and impresses recruiters — sections, wording, projects and common mistakes.",
    category: "Resume",
    readTime: 10,
    updated: "2026-12-13",
    intro:
      "When a company like a large IT services firm opens a fresher role, it can receive tens of thousands of applications. Most of them are first filtered by software called an Applicant Tracking System (ATS) and then skimmed by a recruiter for a few seconds. Your resume has one job: survive both filters and make the reader want to talk to you. Here is how to do that when you do not yet have work experience.",
    sections: [
      {
        heading: "Keep the format simple so software can read it",
        blocks: [
          "ATS software reads text, not design. Fancy templates with two columns, icons, tables, text boxes and skill \"progress bars\" often get scrambled when parsed, so your details land in the wrong fields or disappear.",
          { list: [
            "Use a single-column layout with standard headings: Education, Skills, Projects, Internships, Certifications, Achievements.",
            "Use a common font (Calibri, Arial, Roboto) at 10–12 pt.",
            "Save as PDF unless the employer asks for Word format, and name the file sensibly: Firstname_Lastname_Resume.pdf.",
            "Keep it to one page. Freshers rarely need more.",
          ] },
        ],
      },
      {
        heading: "The right order of sections for freshers",
        blocks: [
          { steps: [
            "Header: name, phone, professional email, city, LinkedIn and GitHub/portfolio links. Do not add a photo, date of birth, religion or full address unless asked.",
            "Summary (2 lines, optional): the role you want and your strongest skill. Example: \"Computer Science graduate (2026) with hands-on experience building REST APIs in Node.js and deploying them on AWS. Looking for a backend developer role.\"",
            "Education: degree, college, year, and CGPA/percentage if it meets common cut-offs (many recruiters filter at 60% or 6.0 CGPA).",
            "Skills: grouped — Languages, Frameworks, Tools, Databases. Only list what you can answer interview questions on.",
            "Projects: two or three, each with what you built, the tech used and a measurable result.",
            "Internships / training, certifications, and achievements (hackathons, coding contest ranks, leadership roles).",
          ] },
        ],
      },
      {
        heading: "Write project bullets that prove skill",
        blocks: [
          "Projects are the experience section of a fresher resume. Recruiters look for evidence that you can build something end to end. Use the pattern action verb + what you built + technology + result.",
          { qa: [
            ["Weak", "\"Made a college management website.\""],
            ["Strong", "\"Built a student attendance portal for 300+ users using React and Express; reduced manual attendance entry time for faculty from 15 minutes to under 2 minutes per class.\""],
            ["Weak", "\"Did a machine learning project on house prices.\""],
            ["Strong", "\"Trained a gradient-boosted regression model on 20,000 property records (Python, scikit-learn), achieving an R² of 0.87; deployed it as a Flask API with a simple web form.\""],
          ] },
          { tip: "Numbers do not have to be huge — they just have to be true. \"Used by 40 classmates\" is more convincing than \"highly scalable\"." },
        ],
      },
      {
        heading: "Match keywords to each job description",
        blocks: [
          "ATS software ranks resumes by how well they match the job description. Before applying, read the posting and note the skills and tools it mentions. If you genuinely have those skills, make sure the same words appear in your resume — \"JavaScript\" rather than only \"JS\", \"SQL\" alongside \"MySQL\".",
          "Do not paste the job description into your resume in white text or stuff keywords you cannot back up. Recruiters spot it immediately, and interviewers will ask about everything you list.",
        ],
      },
      {
        heading: "Common fresher resume mistakes",
        blocks: [
          { list: [
            "An objective statement that talks about what you want (\"a challenging role to grow\") instead of what you offer.",
            "Listing every subject from your syllabus as a skill.",
            "Unprofessional email addresses.",
            "Broken GitHub or portfolio links — check every link before sending.",
            "Spelling and grammar errors. Read it aloud, then ask a friend to read it.",
            "Using the same resume for every application. Small tailoring makes a big difference.",
          ] },
        ],
      },
      {
        heading: "Final checklist before you hit Apply",
        blocks: [
          { list: [
            "One page, single column, readable fonts, saved as PDF.",
            "Contact details and links work.",
            "Two or three strong project bullets with technology and results.",
            "Keywords from the job description included honestly.",
            "No personal details the employer does not need.",
          ] },
          "A good resume will not get you the job on its own, but a poor one can stop you from ever reaching the interview. Spend an evening getting it right, and update it every time you finish a new project or certification.",
        ],
      },
    ],
  },

  /* ───────────────────────────────────────────── 3 */
  {
    slug: "off-campus-placement-guide",
    title: "Off-Campus Placements: A Complete Guide for Freshers",
    description:
      "How to find and crack off-campus drives when your college has limited campus placements — where to look, how to plan applications, and how hiring processes usually work.",
    category: "Job Search",
    readTime: 9,
    updated: "2026-12-13",
    intro:
      "Not every college gets visits from the companies its students want to join, and many graduates finish their degree without an offer. Off-campus hiring is how a large share of freshers in India land their first job. It is more competitive and less structured than campus placement, so the candidates who succeed are usually the ones who treat it as an organised project rather than random applications.",
    sections: [
      {
        heading: "Where off-campus opportunities are announced",
        blocks: [
          { list: [
            "Company careers pages — the most reliable source. Large IT services companies run national fresher hiring programmes through their own portals.",
            "Official hiring assessments run by employers for graduating batches, typically announced on the company website.",
            "LinkedIn job posts and posts by recruiters and employees about their team's openings.",
            "Job aggregators such as Daily Job Openings, which collect openings and link back to the official application page.",
            "Hackathons and coding contests organised by companies, which sometimes lead directly to interviews.",
            "Referrals from seniors and alumni — often the fastest route.",
          ] },
        ],
      },
      {
        heading: "Build a weekly routine",
        blocks: [
          "Consistency beats intensity. A sustainable routine for a final-year student or recent graduate might look like this:",
          { list: [
            "Daily (30 minutes): check a few trusted sources for new openings and apply to the ones that match your eligibility.",
            "Daily (1–2 hours): aptitude and coding practice.",
            "Weekly: one project improvement or a new small project, pushed to GitHub.",
            "Weekly: reach out to two or three alumni or employees for referrals or advice.",
            "Keep a simple spreadsheet: company, role, date applied, link, status, next step.",
          ] },
          { tip: "Apply early. Many fresher openings close once enough applications arrive, even before the published deadline." },
        ],
      },
      {
        heading: "Read eligibility criteria carefully",
        blocks: [
          "Off-campus postings usually list the eligible graduation years (batches), degrees, branches and minimum academic scores. Applying when you clearly do not meet them wastes your time and can occasionally block you from applying again for a cooling period. Common criteria include:",
          { list: [
            "Batch: for example, 2025 or 2026 graduates only.",
            "Academic cut-offs across 10th, 12th and graduation (often 60% or 6 CGPA).",
            "Backlogs: many companies require no active backlogs at the time of joining.",
            "Gap years: some employers allow a limited education gap if you can explain it.",
          ] },
        ],
      },
      {
        heading: "How the hiring process typically works",
        blocks: [
          { steps: [
            "Online application and resume screening.",
            "Online assessment: aptitude (quantitative, logical, verbal) and/or coding.",
            "Technical interview: fundamentals of your branch, one programming language, your projects, and basic problem solving.",
            "HR interview: communication, motivation, relocation and shift flexibility, and document checks.",
            "Offer letter, background verification and onboarding — sometimes months after the interview for large fresher batches.",
          ] },
          "Product companies and start-ups may replace the aptitude round with a take-home assignment or several coding rounds, and some add a system design or culture-fit conversation.",
        ],
      },
      {
        heading: "Make referrals work for you",
        blocks: [
          "A referral does not guarantee a job, but it often guarantees that a human reads your resume. Keep referral requests short and specific: mention the job ID, why you fit, and attach your resume. Thank people whether or not they can help, and update them if you get through.",
        ],
      },
      {
        heading: "Staying motivated",
        blocks: [
          "Rejection is normal in off-campus hiring; most candidates apply to dozens of companies before getting an offer. Review what went wrong after each test or interview, note the questions you could not answer, and fix those gaps. Progress compounds — the candidate who improves a little every week usually gets there.",
        ],
      },
    ],
  },

  /* ───────────────────────────────────────────── 4 */
  {
    slug: "walk-in-interview-checklist",
    title: "Walk-in Interview Checklist: What to Carry and What to Expect",
    description:
      "Everything freshers need to prepare for a walk-in drive — documents to carry, how the day usually runs, common rounds, and how to stand out in a crowd of candidates.",
    category: "Interviews",
    readTime: 7,
    updated: "2026-12-13",
    intro:
      "Walk-in drives are common for customer support, BPO, sales, operations and some technical roles. You show up at the venue during the published time window, and the company interviews many candidates on the same day. They can move fast — some candidates leave with an offer the same evening — but they are also long and tiring. Good preparation makes a real difference.",
    sections: [
      {
        heading: "Before the drive",
        blocks: [
          { list: [
            "Confirm the details on the company's official page or through the official HR contact. Be cautious about drives shared only through forwarded messages.",
            "Check the eligibility: qualification, batch, experience, shift timings and location.",
            "Plan your route and reach early; queues build up quickly and entry may close before the advertised end time.",
            "Prepare a 60-second introduction about your education, skills and why you want this role.",
            "For voice or chat process roles, practise speaking clearly and typing accurately.",
          ] },
        ],
      },
      {
        heading: "Documents to carry",
        blocks: [
          { list: [
            "Several printed copies of your updated resume.",
            "Government photo ID (Aadhaar, PAN, passport or driving licence) — original and a photocopy.",
            "Passport-size photographs.",
            "Mark sheets and degree or provisional certificate (originals and photocopies).",
            "Experience or internship letters, if any.",
            "The interview reference or invitation, if the walk-in requires registration.",
            "A pen, a small notebook, water and something to eat — drives can last several hours.",
          ] },
          { tip: "Never pay a \"registration\" or \"entry\" fee at a walk-in. Genuine employers do not charge candidates for interviews." },
        ],
      },
      {
        heading: "Typical rounds on the day",
        blocks: [
          { steps: [
            "Registration and document check.",
            "Written or online test: aptitude, English grammar and comprehension, or typing speed, depending on the role.",
            "Group discussion or a short communication assessment (common for customer-facing roles).",
            "Operations or technical interview with the hiring manager.",
            "HR round: salary discussion, shift and location preferences, joining date.",
          ] },
          "Candidates are often filtered after every round, so the group gets smaller through the day. If you are not selected, politely ask whether you can reapply later and what you could improve.",
        ],
      },
      {
        heading: "How to stand out",
        blocks: [
          { list: [
            "Dress in clean, formal or smart-casual clothes.",
            "Listen carefully to instructions — many candidates are rejected for not following simple directions.",
            "Speak clearly and keep answers short and specific.",
            "Be honest about shift flexibility and relocation; it saves both sides time.",
            "Stay patient and polite with every staff member; recruiters notice.",
          ] },
        ],
      },
      {
        heading: "After the drive",
        blocks: [
          "If you are selected, read the offer letter carefully before accepting: role, salary break-up, shift, location, probation, notice period and any service agreement. If you have not heard back within the timeline you were given, a short follow-up email to the HR contact is appropriate.",
        ],
      },
    ],
  },

  /* ───────────────────────────────────────────── 5 */
  {
    slug: "aptitude-test-preparation-plan",
    title: "Aptitude Test Preparation: A 30-Day Plan for Placement Exams",
    description:
      "A structured four-week plan to prepare for quantitative aptitude, logical reasoning, verbal ability and basic coding sections used in fresher hiring assessments.",
    category: "Preparation",
    readTime: 8,
    updated: "2026-12-13",
    intro:
      "Most mass-recruitment processes for freshers in India start with an online assessment. The exact pattern varies by company, but the building blocks are remarkably similar: quantitative aptitude, logical reasoning, verbal ability and, for technical roles, a coding section. The good news is that these are skills you can improve quickly with focused practice. Here is a 30-day plan that fits around college or another job.",
    sections: [
      {
        heading: "Understand what is usually tested",
        blocks: [
          { list: [
            "Quantitative aptitude: percentages, profit and loss, ratios, averages, time and work, time-speed-distance, simple and compound interest, permutations, probability and number systems.",
            "Logical reasoning: series, coding-decoding, blood relations, seating arrangements, syllogisms, data sufficiency and puzzles.",
            "Verbal ability: reading comprehension, sentence correction, fill in the blanks, para-jumbles and vocabulary in context.",
            "Coding (technical roles): one or two programming problems on arrays, strings, sorting, searching, and basic data structures, usually in a language of your choice.",
          ] },
          "Always check the latest pattern on the company's official hiring page before the test, because section counts, timings and negative marking change between hiring cycles.",
        ],
      },
      {
        heading: "Week 1 — Foundations",
        blocks: [
          { list: [
            "Revise arithmetic basics: percentages, ratios, averages, fractions and mental calculation shortcuts.",
            "Do 20 reasoning questions a day across different topics to find your weak areas.",
            "Read one editorial or long-form article daily to improve reading speed for comprehension questions.",
            "Coding: revise loops, arrays and strings; solve two easy problems a day.",
          ] },
        ],
      },
      {
        heading: "Week 2 — Core topics",
        blocks: [
          { list: [
            "Quant: time and work, time-speed-distance, profit and loss, interest.",
            "Reasoning: arrangements and puzzles — draw diagrams rather than solving in your head.",
            "Verbal: grammar rules for subject-verb agreement, tenses, prepositions and articles.",
            "Coding: sorting, searching, hashing (maps/dictionaries) and two-pointer problems.",
          ] },
        ],
      },
      {
        heading: "Week 3 — Speed and accuracy",
        blocks: [
          { list: [
            "Take one timed sectional test every day.",
            "Maintain an error log: write down every question you got wrong and why.",
            "Learn when to skip. In a timed test, a question that takes four minutes costs you two easier ones.",
            "Coding: practise writing complete, compiling solutions within 20–30 minutes, including edge cases.",
          ] },
          { tip: "Accuracy matters more than attempts if there is negative marking. Read the instructions on the first screen of every test." },
        ],
      },
      {
        heading: "Week 4 — Full mock tests",
        blocks: [
          { list: [
            "Take three or four full-length mocks under real conditions: same duration, no phone, no breaks.",
            "Spend as long reviewing each mock as you spent taking it.",
            "Revise your error log daily.",
            "In the last two days, rest more and practise less. Arrive at the test fresh.",
          ] },
        ],
      },
      {
        heading: "On test day",
        blocks: [
          { list: [
            "For online proctored tests, check your camera, microphone, browser and internet connection in advance, and sit in a quiet, well-lit room.",
            "Keep your ID ready and close all other applications.",
            "Read every question fully — many errors come from misreading units or \"NOT\" in the question.",
            "Do not panic if one section goes badly; many tests evaluate sections independently.",
          ] },
        ],
      },
    ],
  },

  /* ───────────────────────────────────────────── 6 */
  {
    slug: "hr-interview-questions-for-freshers",
    title: "15 Common HR Interview Questions for Freshers — and How to Answer Them",
    description:
      "Sample answers and frameworks for the HR questions freshers face most often, from \"Tell me about yourself\" to salary expectations, relocation and service agreements.",
    category: "Interviews",
    readTime: 11,
    updated: "2026-12-13",
    intro:
      "The HR round is where many technically strong freshers lose offers — not because they lack ability, but because their answers sound memorised, vague or negative. HR interviewers want to know three things: can you communicate clearly, will you fit the team and the role's realities, and are you likely to stay. Use the frameworks below to build your own answers instead of reciting someone else's.",
    sections: [
      {
        heading: "A simple framework for any answer",
        blocks: [
          "For questions about your experiences, use the STAR structure: Situation (brief context), Task (what you had to do), Action (what you specifically did) and Result (what happened, ideally with a number). Keep most answers between 45 seconds and 2 minutes.",
        ],
      },
      {
        heading: "Questions and how to approach them",
        blocks: [
          { qa: [
            ["1. Tell me about yourself.", "Give a 60–90 second story: your education, two strengths backed by a project or experience, and why you are interested in this role. Avoid repeating your resume line by line or sharing family details unless asked."],
            ["2. Why do you want to join our company?", "Mention something specific — the kind of projects, the domain, the training programme or values — and connect it to your goals. Research the company's website for five minutes before the interview."],
            ["3. What are your strengths?", "Pick two strengths relevant to the role and give a short example for each. \"I learn new tools quickly — I picked up Docker in a week to deploy my final-year project.\""],
            ["4. What is your biggest weakness?", "Name a real but non-critical weakness and what you are doing about it. \"I used to over-polish small details, so I now time-box tasks and review priorities each morning.\""],
            ["5. Where do you see yourself in five years?", "Show ambition within the company: growing into deeper technical expertise or leading a small team, rather than plans to leave for higher studies next year."],
            ["6. Why should we hire you?", "Summarise the fit: skills that match the role, evidence you can learn, and your attitude. Keep it confident and brief."],
            ["7. Tell me about a challenge you faced.", "Use STAR. Choose a real situation from a project, internship or college activity, focus on your actions, and end with what you learned."],
            ["8. Are you comfortable with relocation and shifts?", "Answer honestly. If you have genuine constraints, say so politely — misleading answers lead to problems later."],
            ["9. What are your salary expectations?", "For freshers in large hiring programmes the package is usually fixed. You can say you are comfortable with the company's standard package for the role. If asked for a number, research typical ranges for the role and city first."],
            ["10. Are you willing to sign a service agreement or bond?", "Ask for the details first — duration, amount and conditions — and answer honestly. Read our guide on salary structures for what to look for."],
            ["11. Do you have any other offers?", "Be truthful. It is fine to say you are interviewing elsewhere and that this role is a strong preference, if it is."],
            ["12. How do you handle pressure or deadlines?", "Give a concrete example: exam weeks combined with a project submission, and how you planned and prioritised."],
            ["13. Describe a time you worked in a team.", "Show collaboration: how you divided work, handled disagreement and contributed to the outcome."],
            ["14. Why is there a gap in your education or career?", "Explain briefly and factually — preparation for an exam, health, family responsibility — and what you did to stay productive."],
            ["15. Do you have any questions for us?", "Always ask one or two: what the first six months look like for freshers, how training works, or how performance is evaluated."],
          ] },
        ],
      },
      {
        heading: "Mistakes that cost offers",
        blocks: [
          { list: [
            "Speaking negatively about your college, previous employer or teammates.",
            "Answers that are obviously memorised from the internet.",
            "Not knowing basic facts about the company or the role.",
            "Overstating skills you cannot demonstrate in the technical round.",
            "Arriving late or joining a video call with poor audio and no camera check.",
          ] },
          { tip: "Practise out loud with a friend or by recording yourself. Hearing your own answers is the fastest way to spot filler words and rambling." },
        ],
      },
    ],
  },

  /* ───────────────────────────────────────────── 7 */
  {
    slug: "understanding-ctc-and-in-hand-salary",
    title: "CTC vs In-Hand Salary: Understanding Your First Offer Letter",
    description:
      "Learn how a fresher's CTC is structured in India — basic pay, HRA, PF, gratuity, variable pay, joining bonus and service agreements — and how to estimate your monthly in-hand salary.",
    category: "Offers & Salary",
    readTime: 9,
    updated: "2026-12-13",
    intro:
      "Many freshers are surprised when their first salary credit is noticeably lower than the CTC divided by twelve. That is because Cost to Company (CTC) is the total amount an employer spends on you in a year — including components you never receive as monthly cash. Understanding the break-up helps you compare offers fairly and avoid unpleasant surprises.",
    sections: [
      {
        heading: "Common components of CTC",
        blocks: [
          { list: [
            "Basic salary: the foundation of your pay, often 35–50% of CTC. Several other components are calculated from it.",
            "House Rent Allowance (HRA): partly tax-exempt under the old tax regime if you pay rent.",
            "Special allowance / flexible benefits: the balancing figure, fully taxable unless structured into specific reimbursements.",
            "Employer's Provident Fund (PF) contribution: usually 12% of basic pay, deposited into your PF account rather than paid in cash.",
            "Gratuity: a long-term benefit, typically payable only after five years of continuous service, but sometimes included in CTC.",
            "Variable or performance pay: paid quarterly or yearly depending on individual and company performance — not guaranteed.",
            "One-time components: joining bonus or relocation allowance, which inflate first-year CTC but do not repeat.",
            "Insurance premiums: group health or term insurance paid by the employer.",
          ] },
        ],
      },
      {
        heading: "What gets deducted every month",
        blocks: [
          { list: [
            "Employee PF contribution: usually 12% of basic pay (this is your savings, but it reduces take-home pay).",
            "Professional tax: a small state-level tax in states that levy it, capped at ₹2,500 a year.",
            "Income tax (TDS), depending on your total income and chosen tax regime.",
          ] },
        ],
      },
      {
        heading: "A worked example",
        blocks: [
          "Consider an illustrative fresher offer of ₹4,50,000 CTC with basic pay of ₹1,80,000 a year (₹15,000 a month). The numbers below are rounded and only for understanding — your offer letter's break-up is what counts.",
          { list: [
            "Employer PF (12% of basic): about ₹21,600 a year — part of CTC but not paid in cash.",
            "Gratuity provision (commonly around 4.81% of basic): about ₹8,700 a year — not paid monthly.",
            "Gross annual salary paid through payroll: roughly ₹4,19,700, or about ₹34,975 a month.",
            "Monthly deductions: employee PF ₹1,800 and professional tax around ₹200 (varies by state).",
            "Approximate monthly in-hand: around ₹33,000 before any income tax.",
          ] },
          "At this income level, under the new tax regime applicable for FY 2025-26, the rebate and standard deduction usually bring income tax to nil, but always check the current year's rules or ask your employer's payroll team.",
          { tip: "To compare two offers, look at fixed monthly gross pay first. A higher CTC driven by variable pay or a one-time bonus may pay less in practice." },
        ],
      },
      {
        heading: "Service agreements and bonds",
        blocks: [
          "Some employers ask freshers to sign a service agreement promising to stay for a fixed period — often one to three years — or to pay an amount if they leave early, usually to recover training costs. Before signing, check:",
          { list: [
            "The exact duration and the amount payable on early exit.",
            "Whether the amount reduces over time (pro-rated).",
            "Whether original certificates are to be retained by the employer — many professionals advise against handing over originals.",
            "What happens if the company ends your employment or changes your role or location.",
          ] },
          "If anything is unclear, ask HR in writing before you accept. A genuine employer will explain the terms; pressure to sign without reading is a warning sign.",
        ],
      },
      {
        heading: "Checklist before you accept an offer",
        blocks: [
          { list: [
            "Fixed vs variable split, and how variable pay is decided.",
            "Joining date, location, shift and work mode.",
            "Probation period and notice period.",
            "Leave policy, insurance coverage and any training period stipend.",
            "Service agreement terms, if any.",
          ] },
        ],
      },
    ],
  },

  /* ───────────────────────────────────────────── 8 */
  {
    slug: "how-to-read-a-government-job-notification",
    title: "How to Read a Government Job Notification Without Missing Anything",
    description:
      "A section-by-section explanation of Indian government recruitment notifications — eligibility, age relaxation, application fees, selection process and important dates — so you apply correctly the first time.",
    category: "Government Jobs",
    readTime: 8,
    updated: "2026-12-13",
    intro:
      "Government recruitment notifications are long, formal PDFs, and a small oversight — a wrong category, a missed document or an expired certificate — can lead to rejection even after you clear the exam. Reading them in a fixed order makes the process much less stressful. This guide walks through the parts that matter most.",
    sections: [
      {
        heading: "Always start from the official source",
        blocks: [
          "Download the notification from the recruiting body's official website, typically a government domain such as gov.in or nic.in, or from the official Employment News. Unofficial PDFs can be outdated or altered. Daily Job Openings summarises notifications for convenience, but the official PDF is always the final authority.",
        ],
      },
      {
        heading: "Read the notification in this order",
        blocks: [
          { steps: [
            "Important dates: start and end of online application, fee payment deadline, correction window and tentative exam dates. Put these in your calendar immediately.",
            "Vacancy details: post names, number of vacancies and category-wise distribution (UR, OBC, SC, ST, EWS, PwBD, ex-servicemen).",
            "Educational qualification: the exact degree or diploma required, and the date by which you must hold it — often the closing date of the application.",
            "Age limit and cut-off date: the minimum and maximum age, the date on which age is calculated, and age relaxation for reserved categories as per government rules.",
            "Application fee: amount by category, exemptions and the accepted payment methods.",
            "Selection process: stages such as preliminary exam, main exam, skill test, interview, physical test and document verification.",
            "Exam pattern and syllabus: subjects, marks, duration and negative marking.",
            "How to apply: registration steps, photo and signature specifications, and documents to upload.",
          ] },
        ],
      },
      {
        heading: "Points candidates often miss",
        blocks: [
          { list: [
            "Certificate validity: some category certificates (for example, OBC non-creamy layer or EWS) must be issued within a specific period or financial year mentioned in the notification.",
            "Photo and signature size limits — the portal may reject uploads that are too large or blurred.",
            "Name mismatches between your Class 10 certificate, ID proof and application form.",
            "Multiple applications: some recruitments reject candidates who submit more than one form for the same post.",
            "Domicile or local-language requirements in state-level recruitments.",
          ] },
          { tip: "After submitting, download and save the final application PDF and the fee receipt. You will need the registration number for admit cards and results." },
        ],
      },
      {
        heading: "Stay updated after applying",
        blocks: [
          "Recruiting bodies publish corrigenda (changes), admit cards, answer keys and results on the same official website. Check the \"What's New\" or \"Latest Updates\" section every week until the process finishes, and keep your registered email and phone number active.",
        ],
      },
      {
        heading: "Beware of fake notifications",
        blocks: [
          "Fraudulent websites sometimes publish fake recruitment notices and collect application fees. If a notification is not available on the official department website, or if it asks for fee payment to a personal account or UPI ID, do not apply. When in doubt, check the department's official notice board or helpline.",
        ],
      },
    ],
  },
];

export default guides;

export function getGuide(slug) {
  return guides.find((g) => g.slug === slug) || null;
}

/** Rough word count, used to show readers the length of each guide. */
export function guideWordCount(guide) {
  const parts = [guide.intro];
  for (const s of guide.sections) {
    parts.push(s.heading);
    for (const b of s.blocks) {
      if (typeof b === "string") parts.push(b);
      else if (b.list) parts.push(...b.list);
      else if (b.steps) parts.push(...b.steps);
      else if (b.tip) parts.push(b.tip);
      else if (b.qa) b.qa.forEach(([q, a]) => parts.push(q, a));
    }
  }
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}
