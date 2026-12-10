    const SESSION4_QUIZ_QUESTIONS = [
      // Round 1 — Everyday Life, Language & Food
      {
        round: "Round 1 • Everyday Life, Language & Food",
        question: "In London, you take the lift to the 'first floor'. Which floor is this in a New York hotel?",
        image: "images/session4/q01_floors.jpg",
        options: [
          "The 1st floor (street level)",
          "The 2nd floor",
          "The basement (B1)",
          "The 3rd floor"
        ],
        correctIndex: 1,
        explanation: "In the UK, street level is the <strong>ground floor</strong> and one level up is the <strong>first floor</strong>. In the US, street level is already the <strong>1st floor</strong>, so one level up is the <strong>2nd floor</strong>.",
        prompt: "Quick check: Which system does France use—the UK system or the US system?"
      },
      {
        round: "Round 1 • Everyday Life, Language & Food",
        question: "In the UK, you put your suitcase in the 'boot' of the car. What do Americans call this part?",
        image: "images/session4/q02_car.jpg",
        options: [
          "The hood",
          "The fender",
          "The trunk",
          "The bumper"
        ],
        correctIndex: 2,
        explanation: "UK <strong>boot</strong> = US <strong>trunk</strong>! Also watch out for: UK <strong>bonnet</strong> = US <strong>hood</strong>, UK <strong>windscreen</strong> = US <strong>windshield</strong>, and UK <strong>petrol</strong> = US <strong>gas</strong>.",
        prompt: "Can your team name one more UK vs. US car or road word?"
      },
      {
        round: "Round 1 • Everyday Life, Language & Food",
        question: "You order 'chips' in a London pub and 'chips' in a Boston diner. What arrives on your plate?",
        image: "images/session4/q03_chips.jpg",
        options: [
          "Thin French fries in both cities",
          "Thick-cut fries in London; crispy potato crisps in Boston",
          "Potato crisps in London; thick-cut fries in Boston",
          "Baked potatoes in both cities"
        ],
        correctIndex: 1,
        explanation: "In the UK, <strong>chips</strong> are thick-cut hot fries (as in <em>fish and chips</em>), while bagged potato snacks are <strong>crisps</strong>. In the US, bagged snacks are <strong>chips</strong> and hot fried potatoes are <strong>fries</strong>.",
        prompt: "What happens if you ask for 'biscuits' in the UK vs. the southern US?"
      },
      {
        round: "Round 1 • Everyday Life, Language & Food",
        question: "A flight ticket shows the date '04/07/2026'. When do you fly in the UK vs. the US?",
        image: "images/session4/q04_boarding_pass.jpg",
        options: [
          "4 July in both countries",
          "April 7 in both countries",
          "4 July in the UK; April 7 in the US",
          "April 7 in the UK; 4 July in the US"
        ],
        correctIndex: 2,
        explanation: "The UK uses <strong>DD/MM/YYYY</strong> (4 July 2026), whereas the US uses <strong>MM/DD/YYYY</strong> (April 7, 2026). International aviation avoids confusion by writing <strong>04 JUL 2026</strong> or ISO <strong>2026-07-04</strong>.",
        prompt: "Why is unambiguous date formatting critical on flight plans and NOTAMs?"
      },
      {
        round: "Round 1 • Everyday Life, Language & Food",
        question: "How does ordering and tipping normally work in a traditional British pub vs. an American restaurant?",
        image: "images/session4/q05_pub_bar.jpg",
        options: [
          "UK: order & pay at the bar, tip optional; US: table service, 15–20% tip expected",
          "UK: table service with 20% mandatory tip; US: order at the bar, no tip",
          "Both countries include a 15% service charge automatically",
          "Tipping is illegal in both the UK and the US"
        ],
        correctIndex: 0,
        explanation: "In a traditional UK pub, you usually walk up to the bar, order, and pay immediately (tipping is optional or 'and one for yourself'). In the US, servers bring the bill to your table and a <strong>15–20% tip</strong> is standard.",
        prompt: "Have you ever been surprised by tipping culture when travelling abroad?"
      },
      // Round 2 — Driving, Units, Geography & Systems
      {
        round: "Round 2 • Driving, Units, Geography & Systems",
        question: "Which way do drivers circulate around a roundabout in the UK compared to the US?",
        image: "images/session4/q06_roundabout.jpg",
        options: [
          "UK: counter-clockwise; US: clockwise",
          "UK: clockwise (left-hand traffic); US: counter-clockwise (right-hand traffic)",
          "Both drive clockwise",
          "The UK does not have roundabouts"
        ],
        correctIndex: 1,
        explanation: "Because the UK drives on the <strong>left</strong>, traffic enters a roundabout to the left and circulates <strong>clockwise</strong>. In the US (and France), traffic drives on the right and circulates <strong>counter-clockwise</strong>.",
        prompt: "Remember: in aviation, standard airport traffic circuits are left-hand turns unless published otherwise!"
      },
      {
        round: "Round 2 • Driving, Units, Geography & Systems",
        question: "You order a pint of beer in London and a pint in Chicago. Which glass holds more?",
        image: "images/session4/q07_pints.jpg",
        options: [
          "The US pint (568 ml vs. 473 ml)",
          "They are the exact same size (500 ml)",
          "The UK Imperial pint (568 ml vs. 473 ml)",
          "The US pint is twice as large"
        ],
        correctIndex: 2,
        explanation: "A UK Imperial pint is <strong>20 fl oz (568 ml)</strong>, nearly 20% larger than a US pint at <strong>16 fl oz (473 ml)</strong>! The UK also still informally uses <strong>stone</strong> (14 lbs / 6.35 kg) for body weight.",
        prompt: "In aviation, why do pilots and dispatchers have to be extra careful with fuel units (litres, US gallons, kg, lbs)?"
      },
      {
        round: "Round 2 • Driving, Units, Geography & Systems",
        question: "What is the exact difference between 'Great Britain' and the 'United Kingdom'?",
        image: "images/session4/q08_uk_map.jpg",
        options: [
          "Great Britain includes Ireland; the UK does not",
          "Great Britain = England, Scotland & Wales; UK adds Northern Ireland",
          "They are two names for the exact same territory",
          "The UK is only England and Wales"
        ],
        correctIndex: 1,
        explanation: "<strong>Great Britain</strong> is the island containing England, Scotland, and Wales. The <strong>United Kingdom (UK)</strong> is the sovereign state that includes Great Britain <em>plus</em> Northern Ireland.",
        prompt: "Which sovereign country shares a land border with Northern Ireland?"
      },
      {
        round: "Round 2 • Driving, Units, Geography & Systems",
        question: "If you plug a US hairdryer (without a voltage converter) into a UK wall socket using only a shape adapter, what happens?",
        image: "images/session4/q09_plugs.jpg",
        options: [
          "Nothing—both countries use 230V",
          "It runs at half speed because the UK uses 110V",
          "It can overheat or burn out—UK sockets supply 230V vs. US 120V",
          "The UK plug only works on batteries"
        ],
        correctIndex: 2,
        explanation: "The UK uses chunky 3-pin <strong>Type G</strong> plugs at <strong>230V (50 Hz)</strong>, whereas the US uses 2- or 3-pin <strong>Type A/B</strong> plugs at <strong>120V (60 Hz)</strong>. Modern laptop/phone chargers handle 100–240V, but high-heat appliances don't!",
        prompt: "Always check the label 'INPUT: 100–240V' before plugging in abroad."
      },
      {
        round: "Round 2 • Driving, Units, Geography & Systems",
        question: "In England, what is a 'public school' such as Eton or Harrow?",
        image: "images/session4/q10_school.jpg",
        options: [
          "A free, government-funded local school",
          "An elite, fee-paying private boarding school",
          "A university for engineering students",
          "An adult evening college"
        ],
        correctIndex: 1,
        explanation: "Historically, British 'public schools' were open to the paying public rather than restricted by guild or town—today they are <strong>exclusive private fee-paying schools</strong>! Free government schools in the UK are called <strong>state schools</strong> (whereas in the US, free schools are <strong>public schools</strong>).",
        prompt: "Why do you think this historical name still confuses international students?"
      },
      // Round 3 — Communication, Etiquette & Aviation
      {
        round: "Round 3 • Communication, Etiquette & Aviation",
        question: "During a meeting, a British colleague says: 'With the greatest respect, that's a very brave idea.' What do they probably mean?",
        image: "images/session4/q11_understatement.jpg",
        options: [
          "They admire your courage and fully agree",
          "They strongly disagree and think the idea is risky or foolish",
          "They want to schedule a celebratory lunch",
          "They did not hear your proposal"
        ],
        correctIndex: 1,
        explanation: "British professional communication often relies on <strong>understatement and polite hedging</strong>. 'With the greatest respect…' usually signals firm disagreement, and 'very brave' often means 'very risky'!",
        prompt: "What does a British person usually mean when they say a film was 'not bad'?"
      },
      {
        round: "Round 3 • Communication, Etiquette & Aviation",
        question: "A British colleague passes you in the corridor and says 'You alright?' How should you reply?",
        image: "images/session4/q12_greetings.jpg",
        options: [
          "Stop and explain your medical symptoms in detail",
          "Ask 'Why, do I look sick or upset?'",
          "Say 'Yeah, good thanks—you?' and keep walking",
          "Ignore them completely"
        ],
        correctIndex: 2,
        explanation: "In the UK, <strong>'Alright?'</strong> or <strong>'You alright?'</strong> is simply a casual greeting meaning 'Hi, how are you?'—just like 'How are you doing?' in the US. A quick 'Yeah, good thanks, you?' is all that's expected!",
        prompt: "Have you ever taken 'How are you?' too literally in English?"
      },
      {
        round: "Round 3 • Communication, Etiquette & Aviation",
        question: "Which set of aviation and everyday spellings is standard British English (UK) rather than American English (US)?",
        image: "images/session4/q13_spelling.jpg",
        options: [
          "airplane, tire, center, color",
          "aeroplane, tyre, centre, colour",
          "aeroplane, tire, center, colour",
          "airplane, tyre, centre, color"
        ],
        correctIndex: 1,
        explanation: "British English uses <strong>aeroplane, tyre, centre, colour</strong> (and <em>analyse, aluminium</em>). American English uses <strong>airplane, tire, center, color</strong> (and <em>analyze, aluminum</em>). ICAO documentation often uses both or standardizes per manual.",
        prompt: "Which spelling does Airbus vs. Boeing documentation typically use?"
      },
      {
        round: "Round 3 • Communication, Etiquette & Aviation",
        question: "At the airport, you stand in a 'queue', push a 'trolley', and book a 'return ticket'. What are these in American English?",
        image: "images/session4/q14_airport.jpg",
        options: [
          "A line, a cart, and a round-trip ticket",
          "A row, a wagon, and a two-way pass",
          "A line, a buggy, and a double ticket",
          "A rank, a dolly, and a back-and-forth"
        ],
        correctIndex: 0,
        explanation: "UK <strong>queue</strong> = US <strong>line</strong>; UK <strong>trolley</strong> = US <strong>cart</strong>; UK <strong>return ticket</strong> = US <strong>round-trip ticket</strong> (and UK <strong>single ticket</strong> = US <strong>one-way ticket</strong>).",
        prompt: "What do Americans call the 'departures lounge' or 'car park' at an airport?"
      },
      {
        round: "Round 3 • Communication, Etiquette & Aviation",
        question: "Why might a British person laugh if an American says 'I spilled coffee on my pants before the football match'?",
        image: "images/session4/q15_sports.jpg",
        options: [
          "Because 'coffee' means tea in the UK",
          "Because in the UK 'pants' means underwear (trousers = pants in US) and 'football' means soccer",
          "Because British people never drink coffee",
          "Because 'match' means lighter in the US"
        ],
        correctIndex: 1,
        explanation: "Classic UK/US false friends! In the UK, <strong>pants</strong> = underwear (outer legwear is <strong>trousers</strong>), and <strong>football</strong> = soccer. In the US, <strong>pants</strong> = trousers, and <strong>football</strong> = American gridiron football.",
        prompt: "Any other funny UK vs. US false friends you know?"
      }
    ];

    const S4_TILE_STYLES = [
      { letter: "A", symbol: "▲", bg: "bg-rose-700 hover:bg-rose-600 border-rose-400/50" },
      { letter: "B", symbol: "◆", bg: "bg-[#009FE3] hover:bg-[#0284c7] border-sky-300/50" },
      { letter: "C", symbol: "●", bg: "bg-amber-600 hover:bg-amber-500 border-amber-300/50" },
      { letter: "D", symbol: "■", bg: "bg-emerald-700 hover:bg-emerald-600 border-emerald-400/50" }
    ];

    const s4State = {
      slideIndex: -1, // -1 = title, 0..14 = questions, 15 = final scoreboard
      revealed: false,
      selectedOption: null,
      scores: [0, 0, 0, 0],
      timerSeconds: 20,
      timerRunning: false,
      timerInterval: null
    };

    function s4StopTimer() {
      if (s4State.timerInterval) {
        clearInterval(s4State.timerInterval);
        s4State.timerInterval = null;
      }
      s4State.timerRunning = false;
    }

    function s4ToggleTimer() {
      if (s4State.timerRunning) {
        s4StopTimer();
        renderS4QuizStage();
        return;
      }
      s4State.timerSeconds = 20;
      s4State.timerRunning = true;
      renderS4QuizStage();
      s4State.timerInterval = setInterval(() => {
        s4State.timerSeconds -= 1;
        if (s4State.timerSeconds <= 0) {
          s4State.timerSeconds = 0;
          s4StopTimer();
        }
        const badge = document.getElementById('s4-timer-badge');
        if (badge) {
          badge.textContent = `${s4State.timerSeconds}s`;
          if (s4State.timerSeconds <= 5) {
            badge.className = 'px-2.5 py-1 rounded-none font-mono text-xs font-bold bg-rose-700 text-white';
          }
        } else {
          renderS4QuizStage();
        }
      }, 1000);
    }

    function s4AdjustScore(teamIdx, delta) {
      s4State.scores[teamIdx] = Math.max(0, s4State.scores[teamIdx] + delta);
      renderS4QuizStage();
    }

    function s4GoToSlide(idx) {
      s4StopTimer();
      s4State.timerSeconds = 20;
      s4State.slideIndex = Math.max(-1, Math.min(SESSION4_QUIZ_QUESTIONS.length, idx));
      s4State.revealed = false;
      s4State.selectedOption = null;
      renderS4QuizStage();
    }

    function s4RevealAnswer(clickedIdx = null) {
      s4StopTimer();
      if (clickedIdx !== null) {
        s4State.selectedOption = clickedIdx;
      }
      s4State.revealed = true;
      renderS4QuizStage();
    }

    function s4ToggleFullscreen() {
      const modal = document.getElementById('s4-quiz-modal');
      if (!modal) return;
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (modal.requestFullscreen) modal.requestFullscreen();
        else if (modal.webkitRequestFullscreen) modal.webkitRequestFullscreen();
      } else {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      }
    }

    function s4RenderScoreboardBar() {
      const names = ["Team A", "Team B", "Team C", "Team D"];
      return `
        <div class="flex flex-wrap items-center gap-1.5">
          ${names.map((name, i) => `
            <div class="inline-flex items-center gap-1 bg-slate-900/80 border border-white/15 rounded-none px-2 py-1 text-xs">
              <span class="font-semibold text-slate-300">${name}:</span>
              <span class="font-mono font-bold text-[#009FE3] min-w-[1.25rem] text-center">${s4State.scores[i]}</span>
              <button type="button" onclick="s4AdjustScore(${i}, -1)" class="w-5 h-5 rounded-none bg-white/10 hover:bg-white/20 text-slate-200 font-semibold cursor-pointer" title="Subtract 1 point">-</button>
              <button type="button" onclick="s4AdjustScore(${i}, 1)" class="w-5 h-5 rounded-none bg-emerald-700 hover:bg-emerald-600 text-white font-semibold cursor-pointer" title="Add 1 point">+</button>
            </div>
          `).join('')}
        </div>
      `;
    }

    function renderS4QuizStage() {
      const stage = document.getElementById('s4-quiz-stage');
      if (!stage) return;

      const idx = s4State.slideIndex;
      const total = SESSION4_QUIZ_QUESTIONS.length;

      // Top Presenter Header
      const headerHtml = `
        <header class="textured-surface bg-[#1e293b] border-b border-[#090d16] px-4 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div class="flex items-center gap-3">
            <span class="px-2.5 py-1 rounded-none bg-[#009FE3] text-white font-mono text-xs font-semibold tracking-wider">IENAC26 • SESSION 4</span>
            <span class="text-sm sm:text-base font-bold text-white hidden sm:inline">UK vs. US Culture Quiz</span>
          </div>

          ${s4RenderScoreboardBar()}

          <div class="flex items-center gap-2">
            ${idx >= 0 && idx < total ? `
              <button type="button" onclick="s4ToggleTimer()" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-none bg-slate-900/80 hover:bg-slate-800 border border-white/15 text-xs font-semibold text-slate-200 cursor-pointer transition-colors">
                <span>${s4State.timerRunning ? 'Stop' : '20s Timer'}</span>
                <span id="s4-timer-badge" class="px-1.5 py-0.5 rounded-none font-mono text-[11px] font-bold ${s4State.timerRunning ? 'bg-[#009FE3] text-white' : 'bg-white/10 text-slate-300'}">${s4State.timerSeconds}s</span>
              </button>
            ` : ''}
            <button type="button" onclick="s4ToggleFullscreen()" class="px-2.5 py-1.5 rounded-none bg-slate-900/80 hover:bg-slate-800 border border-white/15 text-xs font-semibold text-slate-200 cursor-pointer transition-colors">Fullscreen</button>
            <button type="button" onclick="closeSession4Quiz()" class="px-3 py-1.5 rounded-none bg-rose-700 hover:bg-rose-600 text-white text-xs font-semibold cursor-pointer transition-colors">Exit (Esc)</button>
          </div>
        </header>
      `;

      // Slide -1: Title Slide
      if (idx === -1) {
        stage.innerHTML = `
          ${headerHtml}
          <div class="flex-1 flex items-center justify-center p-4 sm:p-8">
            <div class="max-w-4xl w-full bg-[#1e293b] border border-white/15 rounded-none overflow-hidden grid grid-cols-1 md:grid-cols-2">
              <div class="p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div class="space-y-3">
                  <span class="inline-block px-2.5 py-1 rounded-none bg-[#009FE3]/20 border border-[#009FE3]/50 text-[#38bdf8] font-mono text-xs font-semibold uppercase">15-Question Classroom Quiz</span>
                  <h2 class="text-2xl sm:text-3xl font-bold text-white leading-tight">British vs. American Culture Quiz</h2>
                  <p class="text-sm text-slate-300 leading-relaxed">
                    Work in teams and choose the best answer (▲ A, ◆ B, ● C, or ■ D) for each question. Press <kbd class="px-1.5 py-0.5 bg-slate-900 rounded-none border border-white/20 font-mono text-xs">Space</kbd> to reveal the answer and <kbd class="px-1.5 py-0.5 bg-slate-900 rounded-none border border-white/20 font-mono text-xs">→</kbd> for the next slide.
                  </p>
                </div>
                <div class="space-y-2 text-xs text-slate-300">
                  <div class="p-2.5 rounded-none bg-slate-900/70 border border-white/10"><strong>Round 1 (Q1–Q5):</strong> Everyday Life, Language &amp; Food</div>
                  <div class="p-2.5 rounded-none bg-slate-900/70 border border-white/10"><strong>Round 2 (Q6–Q10):</strong> Driving, Units, Geography &amp; Systems</div>
                  <div class="p-2.5 rounded-none bg-slate-900/70 border border-white/10"><strong>Round 3 (Q11–Q15):</strong> Communication, Etiquette &amp; Aviation</div>
                </div>
                <button type="button" onclick="s4GoToSlide(0)" class="w-full py-3 rounded-none bg-[#009FE3] hover:bg-[#0284c7] text-white font-semibold text-sm tracking-wide cursor-pointer transition-colors">
                  Start Quiz (Question 1) &rarr;
                </button>
              </div>
              <div class="bg-slate-900 min-h-[260px]">
                <img src="images/session4/s4_hero.jpg" alt="London and New York split" class="w-full h-full object-cover block">
              </div>
            </div>
          </div>
        `;
        return;
      }

      // Slide 15: Final Scoreboard
      if (idx >= total) {
        const names = ["Team A", "Team B", "Team C", "Team D"];
        const ranked = names.map((name, i) => ({ name, score: s4State.scores[i] }))
          .sort((a, b) => b.score - a.score);

        stage.innerHTML = `
          ${headerHtml}
          <div class="flex-1 flex items-center justify-center p-4 sm:p-8">
            <div class="max-w-2xl w-full bg-[#1e293b] border border-white/15 rounded-none p-6 sm:p-8 text-center space-y-6">
              <div class="space-y-2">
                <span class="inline-block px-3 py-1 rounded-none bg-emerald-700/30 border border-emerald-400/40 text-emerald-300 font-mono text-xs font-semibold uppercase">Quiz Complete</span>
                <h2 class="text-3xl font-bold text-white">Final Team Standings</h2>
              </div>
              <div class="space-y-2.5 text-left">
                ${ranked.map((t, rank) => `
                  <div class="flex items-center justify-between p-4 rounded-none ${rank === 0 ? 'bg-[#009FE3]/20 border-2 border-[#009FE3]' : 'bg-slate-900/70 border border-white/10'}">
                    <div class="flex items-center gap-3">
                      <span class="w-8 h-8 rounded-none flex items-center justify-center font-mono font-bold text-sm ${rank === 0 ? 'bg-[#009FE3] text-white' : 'bg-slate-800 text-slate-300'}">#${rank + 1}</span>
                      <span class="font-bold text-base text-white">${t.name}</span>
                    </div>
                    <span class="font-mono font-bold text-xl text-[#38bdf8]">${t.score} pts</span>
                  </div>
                `).join('')}
              </div>
              <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button type="button" onclick="s4GoToSlide(-1)" class="px-5 py-2.5 rounded-none bg-slate-700 hover:bg-slate-600 text-white font-semibold text-xs cursor-pointer transition-colors">Restart Quiz</button>
                <button type="button" onclick="closeSession4Quiz()" class="px-5 py-2.5 rounded-none bg-[#009FE3] hover:bg-[#0284c7] text-white font-semibold text-xs cursor-pointer transition-colors">Return to Hub</button>
              </div>
            </div>
          </div>
        `;
        return;
      }

      // Question Slides (0..14)
      const q = SESSION4_QUIZ_QUESTIONS[idx];
      const slidePills = SESSION4_QUIZ_QUESTIONS.map((_, i) => `
        <button type="button" onclick="s4GoToSlide(${i})" class="w-7 h-7 rounded-none font-mono text-xs font-semibold cursor-pointer transition-colors ${i === idx ? 'bg-[#009FE3] text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'}">${i + 1}</button>
      `).join('');

      stage.innerHTML = `
        ${headerHtml}
        <main class="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 flex flex-col justify-between gap-4">
          <!-- Question Header & Visual -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div class="lg:col-span-7 space-y-3">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-1 rounded-none bg-[#009FE3]/20 border border-[#009FE3]/40 text-[#38bdf8] font-mono text-xs font-semibold">${q.round}</span>
                <span class="px-2.5 py-1 rounded-none bg-slate-800 border border-white/10 text-slate-200 font-mono text-xs font-semibold">Question ${idx + 1} of ${total}</span>
              </div>
              <h2 class="text-xl sm:text-2xl lg:text-[26px] font-bold text-white leading-snug">${q.question}</h2>
            </div>
            <div class="lg:col-span-5">
              <div class="rounded-none overflow-hidden border border-white/15 bg-slate-900 aspect-video">
                <img src="${q.image}" alt="Question ${idx + 1} visual" class="w-full h-full object-cover block">
              </div>
            </div>
          </div>

          <!-- 4 Answer Tiles -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${q.options.map((opt, optIdx) => {
              const style = S4_TILE_STYLES[optIdx];
              const isCorrect = optIdx === q.correctIndex;
              let tileClass = `${style.bg} text-white border`;
              let badge = '';

              if (s4State.revealed) {
                if (isCorrect) {
                  tileClass = 'bg-emerald-700 text-white border-2 border-white';
                  badge = '<span class="ml-auto px-2 py-0.5 rounded-none bg-white text-emerald-800 font-mono text-[11px] font-bold uppercase shrink-0">Correct</span>';
                } else {
                  tileClass = 'bg-slate-800/70 text-slate-400 border border-white/10 opacity-50';
                }
              }

              return `
                <button type="button" onclick="s4RevealAnswer(${optIdx})" class="p-4 rounded-none transition-colors text-left flex items-center gap-3.5 cursor-pointer ${tileClass}">
                  <span class="w-10 h-10 rounded-none bg-black/25 flex items-center justify-center font-bold text-base shrink-0">${style.symbol}</span>
                  <div class="min-w-0 flex-1">
                    <div class="text-[10px] font-mono uppercase tracking-wider opacity-80">Option ${style.letter}</div>
                    <div class="text-sm sm:text-base font-semibold leading-snug">${opt}</div>
                  </div>
                  ${badge}
                </button>
              `;
            }).join('')}
          </div>

          <!-- Reveal Explanation Panel -->
          ${s4State.revealed ? `
            <div class="p-4 rounded-none bg-slate-800/90 border border-emerald-400/40 space-y-1.5">
              <div class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">Cultural Debrief</div>
              <p class="text-sm text-slate-100 leading-relaxed">${q.explanation}</p>
              <p class="text-xs text-[#38bdf8] font-semibold pt-0.5">Discussion: ${q.prompt}</p>
            </div>
          ` : ''}

          <!-- Bottom Navigation Bar -->
          <div class="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <button type="button" onclick="s4GoToSlide(${idx - 1})" class="px-4 py-2 rounded-none bg-slate-800 hover:bg-slate-700 border border-white/15 text-xs font-semibold text-white cursor-pointer transition-colors">&larr; Previous</button>
              <button type="button" onclick="s4RevealAnswer()" class="px-4 py-2 rounded-none bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer transition-colors">
                ${s4State.revealed ? 'Answer Revealed' : 'Reveal Answer (Space)'}
              </button>
              <button type="button" onclick="s4GoToSlide(${idx + 1})" class="px-4 py-2 rounded-none bg-[#009FE3] hover:bg-[#0284c7] text-xs font-semibold text-white cursor-pointer transition-colors">
                ${idx === total - 1 ? 'Final Scoreboard →' : 'Next →'}
              </button>
            </div>
            <div class="hidden xl:flex items-center gap-1">${slidePills}</div>
          </div>
        </main>
      `;
    }

    function openSession4Quiz() {
      const modal = document.getElementById('s4-quiz-modal');
      if (!modal) return;
      s4State.slideIndex = -1;
      s4State.revealed = false;
      s4State.selectedOption = null;
      modal.classList.remove('hidden');
      renderS4QuizStage();
    }

    function closeSession4Quiz() {
      s4StopTimer();
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      }
      const modal = document.getElementById('s4-quiz-modal');
      if (modal) modal.classList.add('hidden');
    }

    window.openSession4Quiz = openSession4Quiz;
    window.closeSession4Quiz = closeSession4Quiz;
    window.s4GoToSlide = s4GoToSlide;
    window.s4RevealAnswer = s4RevealAnswer;
    window.s4AdjustScore = s4AdjustScore;
    window.s4ToggleTimer = s4ToggleTimer;
    window.s4ToggleFullscreen = s4ToggleFullscreen;
