    const SESSION1_SURVEY_TOPICS = [
      { num: 1, title: "Pre-Flight Safety", statement: "Paying close attention to the cabin crew's safety briefing significantly improves your chances of surviving an aircraft emergency." },
      { num: 2, title: "Space Tourism", statement: "Commercial space travel will soon become a mainstream vacation option for the general public." },
      { num: 3, title: "Travel Comfort", statement: "Traveling by plane is the least comfortable mode of transportation available today." },
      { num: 4, title: "Budget Carriers", statement: "Low-cost airlines provide the best overall value and way to fly." },
      { num: 5, title: "Airport Noise Compensation", statement: "Households located near busy airports deserve government financial compensation for the aircraft noise they experience." },
      { num: 6, title: "Seating Policies", statement: "Airlines should have the right to require passengers who cannot fit comfortably into a single seat to purchase two tickets." },
      { num: 7, title: "Flight Delay Support", statement: "Airlines do not do enough to support and compensate passengers when flights are heavily delayed or canceled." },
      { num: 8, title: "Airport Security", statement: "The strict airport security screening measures introduced after 9/11 remain both necessary and effective today." },
      { num: 9, title: "Future Aviation Fuels", statement: "Sustainable biofuels, hydrogen, and solar-electric power will replace conventional jet fuel in future airliners." },
      { num: 10, title: "Alcohol in Aviation", statement: "Alcoholic beverages should continue to be served in airport terminals and onboard commercial flights." },
      { num: 11, title: "Cabin Crew Careers", statement: "Working as a flight attendant is an exciting and rewarding profession." },
      { num: 12, title: "Superjumbo Aircraft", statement: "Double-decker airliners like the Airbus A380 were a major success for modern aviation." },
      { num: 13, title: "Autonomous Flight", statement: "Commercial passenger planes will soon fly completely automatically without human pilots on board." },
      { num: 14, title: "Cockpit Security", statement: "Commercial pilots should be permitted to carry weapons in the cockpit to defend against hijacking." },
      { num: 15, title: "Economy Legroom", statement: "Aviation regulators should enforce a strict minimum legroom standard for economy-class seats." },
      { num: 16, title: "Short-Haul Flight Taxes", statement: "Governments should place higher environmental taxes on short-haul flights to encourage travelers to take trains instead." },
      { num: 17, title: "Hidden Airline Fees", statement: "Budget airlines should be banned from charging extra fees for standard carry-on bags and seat selection." },
      { num: 18, title: "Unruly Passengers", statement: "Passengers who act aggressively or become intoxicated during a flight should receive permanent bans from flying." },
      { num: 19, title: "Trust in Automation", statement: "Most travelers will never feel comfortable boarding a commercial flight controlled entirely by artificial intelligence." },
      { num: 20, title: "Supersonic Travel", statement: "Faster-than-sound passenger jets will make a widespread comeback in commercial air travel." }
    ];

    let s1SelectedTopicNum = 1;

    function selectS1Topic(num) {
      const topic = SESSION1_SURVEY_TOPICS.find(t => t.num === num);
      if (!topic) return;
      s1SelectedTopicNum = num;

      const promptBox = document.getElementById('s1-selected-prompt');
      if (promptBox) {
        promptBox.innerHTML = `
          <div class="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#0284c7]">
            TOPIC ${String(topic.num).padStart(2, '0')} • ${topic.title} — LIVE INTERVIEW SCRIPT
          </div>
          <p class="text-xs sm:text-sm text-slate-900 leading-relaxed mt-1">
            &ldquo;Good morning/afternoon. Would you mind answering a question for a survey on aviation and air travel? I would like your opinion on whether you think <strong>${topic.statement.charAt(0).toLowerCase() + topic.statement.slice(1).replace(/\.$/, '')}</strong>?&rdquo;
          </p>
        `;
      }

      document.querySelectorAll('.s1-topic-btn').forEach(btn => {
        const btnNum = parseInt(btn.getAttribute('data-topic-num'), 10);
        if (btnNum === num) {
          btn.className = 's1-topic-btn text-left p-3 rounded-none border border-[#009FE3] bg-sky-50 transition-colors cursor-pointer';
        } else {
          btn.className = 's1-topic-btn text-left p-3 rounded-none border border-slate-200 bg-white hover:border-[#009FE3] transition-colors cursor-pointer';
        }
      });
    }

    function pickRandomS1Topic() {
      const idx = Math.floor(Math.random() * SESSION1_SURVEY_TOPICS.length);
      selectS1Topic(SESSION1_SURVEY_TOPICS[idx].num);
    }

    function renderSession1LessonHtml() {
      const initial = SESSION1_SURVEY_TOPICS[0];
      return `
        <div class="space-y-5">
          <!-- Field Research Protocol & Phone Download QR -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div class="lg:col-span-8 bg-white border border-slate-200 rounded-none p-4 sm:p-5 space-y-3">
              <div class="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284c7]">Field Research Activity • 4 Interviews</div>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Choose one topic below (or suggest your own aviation-related topic) and interview <strong>4 other people</strong> — classmates or your teacher. Tick their response on the 5-point scale, ask <em>&ldquo;Could you explain why?&rdquo;</em>, and note down their reasons.
              </p>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
                <div class="border border-slate-200 bg-slate-50 p-2.5 rounded-none">
                  <div class="font-mono text-[10px] text-[#009FE3] font-semibold">STEP 01</div>
                  <div class="font-semibold text-slate-900 mt-0.5">Pick 1 topic</div>
                </div>
                <div class="border border-slate-200 bg-slate-50 p-2.5 rounded-none">
                  <div class="font-mono text-[10px] text-[#009FE3] font-semibold">STEP 02</div>
                  <div class="font-semibold text-slate-900 mt-0.5">Interview 4 people</div>
                </div>
                <div class="border border-slate-200 bg-slate-50 p-2.5 rounded-none">
                  <div class="font-mono text-[10px] text-[#009FE3] font-semibold">STEP 03</div>
                  <div class="font-semibold text-slate-900 mt-0.5">Tick scale &amp; notes</div>
                </div>
                <div class="border border-slate-200 bg-slate-50 p-2.5 rounded-none">
                  <div class="font-mono text-[10px] text-[#009FE3] font-semibold">STEP 04</div>
                  <div class="font-semibold text-slate-900 mt-0.5">Summarize findings</div>
                </div>
              </div>
            </div>

            <div class="lg:col-span-4 bg-white border border-slate-200 rounded-none p-4 flex items-center justify-between gap-4">
              <div class="space-y-1.5 min-w-0">
                <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">Phone Download</div>
                <div class="text-sm font-bold text-slate-900">Survey PDF QR Code</div>
                <p class="text-xs text-slate-600">Scan to open the 4-form PDF worksheet on your phone.</p>
                <button type="button" onclick="openQrLightbox('s1')" class="text-xs font-semibold text-[#0284c7] hover:underline cursor-pointer pt-0.5">
                  Enlarge for screen &rarr;
                </button>
              </div>
              <button type="button" onclick="openQrLightbox('s1')" class="shrink-0 p-1.5 bg-white border border-slate-200 rounded-none hover:border-[#009FE3] transition-colors cursor-pointer" title="Click to enlarge QR code">
                <img src="${SESSION_1_QR_PATH}" alt="QR Code to download Session 1 Survey Worksheet PDF" class="w-24 h-24 block">
              </button>
            </div>
          </div>

          <!-- Interactive Survey Topic Picker (20 Topics) -->
          <div class="bg-white border border-slate-200 rounded-none p-4 sm:p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <div class="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284c7]">Suggested Survey Topics (01–20)</div>
                <p class="text-xs text-slate-500 mt-0.5">Click any topic card to preview your spoken interview question.</p>
              </div>
              <button type="button" onclick="pickRandomS1Topic()" class="px-3.5 py-2 rounded-none text-xs font-semibold text-white bg-[#009FE3] hover:bg-[#0284c7] transition-colors cursor-pointer">
                Pick Random Topic
              </button>
            </div>

            <!-- Live Selected Prompt -->
            <div id="s1-selected-prompt" class="bg-sky-50 border border-sky-200 border-l-2 border-l-[#009FE3] rounded-none p-3.5">
              <div class="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#0284c7]">
                TOPIC 01 • ${initial.title} — LIVE INTERVIEW SCRIPT
              </div>
              <p class="text-xs sm:text-sm text-slate-900 leading-relaxed mt-1">
                &ldquo;Good morning/afternoon. Would you mind answering a question for a survey on aviation and air travel? I would like your opinion on whether you think <strong>${initial.statement.charAt(0).toLowerCase() + initial.statement.slice(1).replace(/\.$/, '')}</strong>?&rdquo;
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              ${SESSION1_SURVEY_TOPICS.map(t => `
                <button type="button" data-topic-num="${t.num}" onclick="selectS1Topic(${t.num})" class="s1-topic-btn text-left p-3 rounded-none border ${t.num === 1 ? 'border-[#009FE3] bg-sky-50' : 'border-slate-200 bg-white hover:border-[#009FE3]'} transition-colors cursor-pointer">
                  <div class="flex items-baseline gap-2">
                    <span class="font-mono text-xs font-semibold text-[#009FE3] shrink-0">${String(t.num).padStart(2, '0')}</span>
                    <span class="text-xs sm:text-sm font-bold text-slate-900">${t.title}</span>
                  </div>
                  <p class="text-xs text-slate-600 leading-relaxed mt-1">${t.statement}</p>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Response Scale & Reporting Frames -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-white border border-slate-200 rounded-none p-4 space-y-3">
              <div class="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284c7]">5-Point Opinion Scale</div>
              <table class="w-full text-xs border-collapse border border-slate-200">
                <thead>
                  <tr class="bg-sky-50 border-b border-slate-200">
                    <th class="p-2 text-left font-mono uppercase text-[11px]">Response Scale</th>
                    <th class="p-2 text-center font-mono uppercase text-[11px] w-16">Tick</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  <tr><td class="p-2">Strongly agree</td><td class="p-2 text-center font-mono">[ ]</td></tr>
                  <tr><td class="p-2">Agree</td><td class="p-2 text-center font-mono">[ ]</td></tr>
                  <tr><td class="p-2">Neither agree nor disagree</td><td class="p-2 text-center font-mono">[ ]</td></tr>
                  <tr><td class="p-2">Disagree</td><td class="p-2 text-center font-mono">[ ]</td></tr>
                  <tr><td class="p-2">Strongly disagree</td><td class="p-2 text-center font-mono">[ ]</td></tr>
                </tbody>
              </table>
              <p class="text-xs text-slate-600">Follow-up question: <strong>&ldquo;Could you explain why?&rdquo;</strong></p>
            </div>

            <div class="bg-white border border-slate-200 rounded-none p-4 space-y-3">
              <div class="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284c7]">Summarizing Your Findings</div>
              <div class="space-y-2 text-xs text-slate-700 leading-relaxed">
                <p>Use these natural frames when reporting back to your group or the class:</p>
                <ul class="list-disc pl-4 space-y-1.5">
                  <li><strong>Opening:</strong> &ldquo;I asked four people whether they think...&rdquo;</li>
                  <li><strong>Majority view:</strong> &ldquo;Three out of four people agreed / strongly disagreed because...&rdquo;</li>
                  <li><strong>Split opinions:</strong> &ldquo;Opinions were divided: two people felt that..., while one person argued...&rdquo;</li>
                  <li><strong>Standout reason:</strong> &ldquo;The most interesting point came from [Name], who pointed out that...&rdquo;</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    window.selectS1Topic = selectS1Topic;
    window.pickRandomS1Topic = pickRandomS1Topic;
