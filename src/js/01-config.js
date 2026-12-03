    const SESSION_5_PDF_PATH = "docs/IENAC_1_Session_5_Future_Aircraft_Worksheet.pdf";
    const SESSION_5_QR_PATH = "images/session5_pdf_qr.svg";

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
        menuTitle: "Session 1",
        kicker: "SESSION 01",
        title: "Session 1",
        isEmpty: true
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
        isSession4: true
      },
      {
        id: "session5",
        num: "05",
        menuTitle: "Future Aircraft Design",
        kicker: "SESSION 05",
        title: "Future Aircraft Design Simulation",
        description: "Three aerospace design teams (MIT / Dassault, Northrop-Grumman, and Boeing) present competing 2035 commercial aircraft concepts to the NASA Selection Team. Open the class content for team briefings, vocabulary, and NASA decision criteria, or download the worksheet.",
        isSession5: true
      }
    ];

    let currentIndex = 0;
