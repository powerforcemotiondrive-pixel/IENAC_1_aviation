    const SESSION_1_PDF_PATH = "docs/IENAC_1_Session_1_Aviation_Opinion_Survey_Worksheet.pdf";
    const SESSION_1_QR_PATH = "images/session1_pdf_qr.svg";
    const SESSION_1_GITHUB_URL = "https://raw.githubusercontent.com/powerforcemotiondrive-pixel/IENAC_1_aviation/main/docs/IENAC_1_Session_1_Aviation_Opinion_Survey_Worksheet.pdf";
    const SESSION_5_PDF_PATH = "docs/IENAC_1_Session_5_Future_Aircraft_Worksheet.pdf";
    const SESSION_5_QR_PATH = "images/session5_pdf_qr.svg";
    const SESSION_5_GITHUB_URL = "https://raw.githubusercontent.com/powerforcemotiondrive-pixel/IENAC_1_aviation/main/docs/IENAC_1_Session_5_Future_Aircraft_Worksheet.pdf";

    const PAGES = [
      {
        id: "welcome",
        num: "00",
        menuTitle: "Welcome",
        kicker: "IENAC26",
        title: "Welcome to IENAC First Year Aviation Issues",
        description: "Across five sessions, this course explores key operational, cultural, environmental, and technological issues shaping modern civil aviation. Select a session from the contents menu to begin.",
        isWelcome: true
      },
      {
        id: "session1",
        num: "01",
        menuTitle: "Aviation Opinion Survey",
        kicker: "SESSION 01",
        title: "Aviation and Air Travel Opinion Survey",
        description: "Choose one of 20 aviation debate topics (or propose your own), interview 4 classmates or your teacher using a 5-point opinion scale, note down their reasons, and summarize your findings for the class.",
        image: "images/session4/q14_airport.jpg",
        imageAlt: "Airport terminal and air travel",
        focus: "Field interviews, opinion scales, follow-up questioning & summarizing viewpoints",
        targetLevel: "B1+ / B2",
        duration: "120 Minutes",
        speakingTask: "Conduct 4 structured mini-interviews around the classroom using the polite survey script, ask 'Could you explain why?' to probe each viewpoint, and report your findings to a small group or the whole class.",
        vocab: [
          ["safety briefing", "/ˈseɪf.ti ˈbriː.fɪŋ/", "Pre-flight instructions given by cabin crew on emergency procedures"],
          ["low-cost carrier", "/ˌləʊ.kɒst ˈkær.i.ər/", "Budget airline offering lower fares with optional paid extras"],
          ["compensation", "/ˌkɒm.penˈseɪ.ʃən/", "Money or support paid to passengers for delays, cancellations, or noise"],
          ["security screening", "/sɪˈkjʊə.rə.ti ˈskriː.nɪŋ/", "Airport checks on passengers and baggage before entering the airside zone"],
          ["sustainable fuel", "/səˈsteɪ.nə.bəl fjuːəl/", "Biofuel, hydrogen, or electric power designed to cut aviation emissions"],
          ["legroom", "/ˈleɡ.ruːm/", "Space available for a passenger's legs in front of their seat"],
          ["short-haul flight", "/ˌʃɔːt.hɔːl flaɪt/", "Short regional or domestic flight, often competing with rail travel"],
          ["unruly passenger", "/ʌnˈruː.li ˈpæs.ɪn.dʒər/", "Passenger who behaves aggressively or refuses crew instructions"],
          ["autonomous", "/ɔːˈtɒn.ə.məs/", "Flying automatically without direct human pilot control"],
          ["supersonic", "/ˌsuː.pəˈsɒn.ɪk/", "Travelling faster than the speed of sound"]
        ],
        isSession1: true
      },
      {
        id: "session2",
        num: "02",
        menuTitle: "Session 2",
        kicker: "SESSION 02",
        title: "Session 2",
        isEmpty: true
      },
      {
        id: "session3",
        num: "03",
        menuTitle: "Session 3",
        kicker: "SESSION 03",
        title: "Session 3",
        isEmpty: true
      },
      {
        id: "session4",
        num: "04",
        menuTitle: "UK vs. US Culture Quiz",
        kicker: "SESSION 04",
        title: "British vs. American Culture Quiz",
        description: "An interactive 15-question classroom quiz comparing British and American culture across everyday life, driving and measurement systems, and professional communication in aviation.",
        image: "images/session4/s4_hero.jpg",
        imageAlt: "London and New York split",
        focus: "Cross-cultural awareness & aviation English varieties (UK vs. US)",
        targetLevel: "B1+ / B2",
        duration: "120 Minutes",
        speakingTask: "Work in teams of 3–5 to debate each cultural question, justify your answer before the reveal, and discuss the debrief prompt on aviation communication.",
        vocab: [
          ["ground floor / 1st floor", "/ɡraʊnd flɔː/", "UK street level = ground floor; US street level = 1st floor"],
          ["boot / trunk", "/buːt/ • /trʌŋk/", "Luggage compartment at the back of a car (UK boot, US trunk)"],
          ["queue / line", "/kjuː/ • /laɪn/", "People waiting in order at an airport check-in or gate"],
          ["return / round-trip", "/rɪˈtɜːn/", "A flight ticket covering both outbound and inbound journeys"],
          ["understatement", "/ˌʌndəˈsteɪtmənt/", "Polite British hedging (e.g. 'a very brave idea' = risky)"],
          ["tyre / tire", "/ˈtaɪə/", "Standard UK vs. US spelling on aircraft landing gear manuals"]
        ],
        isSession4: true
      },
      {
        id: "session5",
        num: "05",
        menuTitle: "Future Aircraft Design",
        kicker: "SESSION 05",
        title: "Future Aircraft Design Simulation",
        description: "Three aerospace design teams (MIT / Dassault, Northrop-Grumman, and Boeing) present competing 2035 commercial aircraft concepts to the NASA Selection Team. Open the resources for team briefings, vocabulary, and NASA decision criteria.",
        image: "images/aircraft_2_northrop_grumman.jpg",
        imageAlt: "Concept aircraft",
        focus: "Technical pitching, trade-off negotiation & environmental targets (2035)",
        targetLevel: "B1+ / B2",
        duration: "120 Minutes",
        speakingTask: "Prepare a 2-minute team pitch for the NASA Selection Panel, defend your aircraft's trade-offs against the 2035 targets, and respond to panel questions.",
        vocab: [
          ["design", "/dɪˈzaɪn/", "Detailed plan for the construction of an aircraft"],
          ["to achieve a goal", "/əˈtʃiːv/", "To succeed in reaching a target or specification"],
          ["requirements", "/rɪˈkwaɪəmənts/", "List of specifications or performance characteristics"],
          ["target", "/ˈtɑːɡɪt/", "Specific performance result — e.g. environmental target"],
          ["aisle", "/aɪl/", "Corridor in an aircraft cabin where passengers walk"],
          ["thrust", "/θrʌst/", "Force provided by the engine pushing the aircraft forward"],
          ["drag", "/dræɡ/", "Force that slows an aircraft in flight due to air resistance"],
          ["compressor", "/kəmˈpresə/", "Main component of a jet engine that pressurises intake air"],
          ["wingspan", "/ˈwɪŋspæn/", "Distance from one wingtip to the other"],
          ["hybrid", "/ˈhaɪbrɪd/", "Using two different power sources (e.g. electric + jet fuel)"]
        ],
        isSession5: true
      }
    ];

    const CONTINUOUS_ASSESSMENT_CRITERIA = [
      {
        title: "Fluency",
        ipa: "/ˈfluː.ən.si/",
        summary: "Speak smoothly at a natural pace without long hesitations or restarting sentences.",
        tip: "Use natural fillers ('let's look at...', 'the main point is...') while organising your next idea."
      },
      {
        title: "Pronunciation",
        ipa: "/prəˌnʌn.siˈeɪ.ʃən/",
        summary: "Clear articulation of key aviation terms, word stress, and intelligible rhythm.",
        tip: "Watch silent letters and tricky aviation words such as aisle, hybrid, gear, and fuel."
      },
      {
        title: "Vocabulary Range",
        ipa: "/vəˈkæb.jə.lər.i/",
        summary: "Accurate use of session-specific aviation, engineering, and operational terms.",
        tip: "Upgrade vague words ('thing', 'good') to exact terms ('fuselage', 'thrust', 'trade-off')."
      },
      {
        title: "Grammar Control",
        ipa: "/ˈɡræm.ə/",
        summary: "Consistent tense choice, modals for proposals/risk, and clean comparisons.",
        tip: "Use clear comparatives ('70% quieter than...', 'burns less fuel') when defending designs."
      },
      {
        title: "Interaction",
        ipa: "/ˌɪn.tərˈæk.ʃən/",
        summary: "Active listening, turn-taking, and direct responses to questions from peers or the panel.",
        tip: "Acknowledge the question first ('Good question — on the battery weight...') before answering."
      },
      {
        title: "Comprehension",
        ipa: "/ˌkɒm.prɪˈhen.ʃən/",
        summary: "Understanding briefing sheets, partner arguments, and follow-up questions accurately.",
        tip: "Confirm numbers and constraints aloud if a team's figure sounds unclear."
      },
      {
        title: "Task Achievement",
        ipa: "/tɑːsk əˈtʃiːv.mənt/",
        summary: "Covering every required point of the briefing or quiz debrief within the time limit.",
        tip: "Keep pitches structured: problem, key specs, strengths, and honest trade-offs."
      },
      {
        title: "Persuasion & Register",
        ipa: "/pəˈsweɪ.ʒən/",
        summary: "Natural B1/B2 professional tone suitable for briefings, panels, and team discussions.",
        tip: "Sound engaged and conversational — avoid reading word-for-word from notes."
      },
      {
        title: "Cohesion & Signposting",
        ipa: "/kəʊˈhiː.ʒən/",
        summary: "Logical flow using clear signposts ('firstly', 'on the other hand', 'to sum up').",
        tip: "Signal transitions clearly so your audience can follow technical comparisons."
      },
      {
        title: "Active Participation",
        ipa: "/pɑːˌtɪs.ɪˈpeɪ.ʃən/",
        summary: "Consistent engagement in pair prep, team discussions, and class-wide debriefs.",
        tip: "Volunteer examples, challenge claims politely, and help keep your group moving."
      }
    ];

    const VOCAB_ACTIVITIES = [
      { name: "01 • 60-Second Taboo", desc: "Explain a session term to your partner without saying the word itself or any root word." },
      { name: "02 • Whiteboard Sketch Relay", desc: "One student draws the concept (e.g. double-bubble fuselage, folding wing) while the team guesses the exact English term." },
      { name: "03 • Odd One Out", desc: "Groups pick 4 terms from the list and challenge another group to spot which word doesn't fit and explain why." },
      { name: "04 • Pronunciation Ping-Pong", desc: "Pairs test each other on tricky words (aisle, hybrid, tyre, queue) and mark the stressed syllable." },
      { name: "05 • UK vs. US Speed Switch", desc: "Call out a British term and race to give the American equivalent — and use it in an aviation sentence." },
      { name: "06 • 3-Word Mini Pitch", desc: "Build a 20-second spoken pitch that naturally includes three random vocabulary items from the table." },
      { name: "07 • Definition Bluff", desc: "Read one real definition and one invented definition for a technical word; the opposing team votes on which is real." },
      { name: "08 • Back-to-the-Board", desc: "One team member sits facing away from the screen while teammates give clues to guess the projected term." },
      { name: "09 • Spec Sheet Audit", desc: "Find which vocabulary items link directly to Noise, NO2, Fuel Burn, or Runway Length." },
      { name: "10 • Exit Ticket Sentence", desc: "Before leaving, each pair shares one natural spoken sentence using a new term from today's lesson." }
    ];

    let currentIndex = 0;
    let activeResourceTab = 'content';
