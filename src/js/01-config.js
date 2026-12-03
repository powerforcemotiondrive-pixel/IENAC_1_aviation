    const HUB_THEME = {
      primary: "#1e293b",
      primaryDark: "#0f172a",
      primaryDarker: "#090d16",
      accent: "#ea580c",
      accentDark: "#c2410c",
      accentDarker: "#9a3412",
      highlight: "#ffedd5",
      activeMenuBg: "rgba(234, 88, 12, 0.12)",
      activeMenuText: "#c2410c",
      activeMenuBorder: "#ea580c"
    };

    const SESSION_5_PDF_PATH = "docs/IENAC_1_Session_5_Future_Aircraft_Worksheet.pdf";
    const SESSION_5_GITHUB_PDF_URL = "https://raw.githubusercontent.com/powerforcemotiondrive-pixel/IENAC_1_aviation/main/docs/IENAC_1_Session_5_Future_Aircraft_Worksheet.pdf";
    const SESSION_5_QR_PATH = "images/session5_pdf_qr.svg";

    const PAGES = [
      {
        id: "welcome",
        menuLabel: "00 • Welcome",
        tag: "IENAC26 • Welcome",
        title: "Welcome to IENAC First Year Aviation Issues",
        description: "Welcome to the <strong>IENAC26 First Year Aviation Issues</strong> course hub. Across five interactive sessions, we explore key operational, environmental, and technological challenges shaping modern civil aviation.<br><br>Select a session from the menu on the left or use the navigation buttons above to begin.",
        isWelcome: true
      },
      {
        id: "session1",
        menuLabel: "01 • Session 1",
        tag: "Module 1 • Session 1",
        title: "Session 1",
        description: "Session 1 class content will be added here soon.",
        isEmpty: true
      },
      {
        id: "session2",
        menuLabel: "02 • Session 2",
        tag: "Module 1 • Session 2",
        title: "Session 2",
        description: "Session 2 class content will be added here soon.",
        isEmpty: true
      },
      {
        id: "session3",
        menuLabel: "03 • Session 3",
        tag: "Module 1 • Session 3",
        title: "Session 3",
        description: "Session 3 class content will be added here soon.",
        isEmpty: true
      },
      {
        id: "session4",
        menuLabel: "04 • Session 4",
        tag: "Module 1 • Session 4",
        title: "Session 4 - UK vs. US Culture Quiz",
        description: "An interactive 15-question Kahoot-style classroom presentation comparing British and American culture across everyday life, driving &amp; systems, and communication &amp; aviation.<br><br>Launch the full-screen presenter to play in teams with colour-coded answer tiles, revealable cultural debriefs, an optional 20-second timer, and a live scoreboard.",
        isSession4: true
      },
      {
        id: "session5",
        menuLabel: "05 • Session 5",
        tag: "Module 1 • Session 5",
        title: "Session 5 - Future Aircraft Design Simulation",
        description: "In this role-play simulation, three aerospace design teams (<strong>MIT / Dassault</strong>, <strong>Northrop-Grumman</strong>, and <strong>Boeing</strong>) present competing 2035 commercial aircraft concepts to the <strong>NASA Selection Team</strong>.<br><br>Open the class content to access your team briefing, vocabulary, NASA decision criteria, and meeting agenda, or download the single PDF worksheet.",
        isSession5: true
      }
    ];

    let currentIndex = 0;
