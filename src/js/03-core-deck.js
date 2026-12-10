    function speakTerm(text) {
      if (!('speechSynthesis' in window) || !text) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'en-GB';
        utter.rate = 0.95;
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    }

    function renderSidebarMenu() {
      const menuEl = document.getElementById('deck-menu');
      if (!menuEl) return;

      const isWorkspaceOpen = !document.getElementById('deck-resource-modal')?.classList.contains('hidden');

      menuEl.innerHTML = PAGES.map((page, idx) => {
        const isActive = idx === currentIndex;
        let stateClasses = '';

        if (isActive) {
          stateClasses = 'bg-white text-slate-900 font-semibold border-l-2 border-[#009FE3]';
        } else if (page.isEmpty) {
          stateClasses = 'border-l-2 border-transparent text-slate-500 opacity-50 hover:opacity-75 hover:bg-slate-200/70';
        } else {
          stateClasses = 'border-l-2 border-transparent text-slate-700 hover:bg-slate-200/70 hover:text-slate-900';
        }

        const sectionHeader = idx === 1
          ? `<div class="px-3 pt-2.5 pb-1 mt-1 border-t border-slate-200/80 text-[10px] font-mono uppercase tracking-wider text-slate-400">Core Lessons</div>`
          : '';

        const cleanLabel = page.menuTitle.replace(/^Session\s+\d+\s*[-–:]\s*/i, '');

        return `
          ${sectionHeader}
          <button type="button" onclick="goToPage(${idx})" class="w-full text-left px-3 py-1.5 rounded-none flex items-baseline gap-2.5 text-[13px] transition-colors cursor-pointer ${stateClasses}">
            <span class="font-mono text-xs tabular-nums shrink-0 ${isActive ? 'text-[#009FE3] font-semibold' : 'text-slate-400'}">${page.num}</span>
            <span class="truncate">${cleanLabel}</span>
          </button>
        `;
      }).join('');

      const footerStatus = document.getElementById('footer-status');
      if (footerStatus) {
        const current = PAGES[currentIndex];
        footerStatus.textContent = isWorkspaceOpen
          ? `${current.kicker} • ${activeResourceTab.toUpperCase()}`
          : `${current.num} • ${current.menuTitle}`;
      }
    }

    function renderCurrentPage() {
      const page = PAGES[currentIndex];
      const container = document.getElementById('deck-card-view');
      if (!page || !container) return;

      let html = '';

      if (page.isWelcome) {
        html = `
          <div class="space-y-4 sm:space-y-5">
            <!-- Compact Arrival Banner -->
            <div class="textured-surface bg-[#1e293b] border border-slate-200 border-l-4 border-l-[#009FE3] rounded-none p-4 sm:p-6 flex items-center justify-between gap-6">
              <div class="min-w-0 flex-1 space-y-1.5">
                <div class="font-mono text-[11px] uppercase tracking-wider text-[#38bdf8]">${page.kicker} • ENAC FIRST YEAR</div>
                <h2 class="text-xl sm:text-2xl font-bold tracking-tight text-white">${page.title}</h2>
                <p class="max-w-[60ch] text-xs sm:text-sm text-slate-300 leading-relaxed">${page.description}</p>
              </div>
              <div class="hidden sm:flex flex-col items-end justify-between self-stretch shrink-0 pl-6 border-l border-white/10">
                <img src="images/enac_logo_white.png" alt="ENAC" class="h-6 w-auto object-contain opacity-90 block">
                <div class="text-right">
                  <div class="font-mono text-3xl font-bold tracking-tight leading-none text-white">IENAC<span class="text-[#009FE3]">26</span></div>
                  <div class="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-1">AVIATION ISSUES • 5 SESSIONS</div>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <!-- Course Roadmap Card (Uniform 1px border-slate-200) -->
              <div class="lg:col-span-7 bg-white border border-slate-200 rounded-none p-4 sm:p-5 space-y-3">
                <div class="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <div class="font-mono text-xs uppercase tracking-wider text-[#0284c7] font-semibold">Course Roadmap</div>
                  <span class="font-mono text-[11px] text-slate-500">5 Sessions • IENAC26</span>
                </div>
                <div class="divide-y divide-slate-200">
                  ${PAGES.slice(1).map((p, idx) => `
                    <button type="button" onclick="goToPage(${idx + 1})" class="w-full text-left py-2.5 px-1 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer ${p.isEmpty ? 'opacity-50' : ''}">
                      <div class="flex items-baseline gap-3 min-w-0">
                        <span class="font-mono text-xs tabular-nums ${p.isEmpty ? 'text-slate-400' : 'text-[#009FE3] font-semibold'} shrink-0">${p.num}</span>
                        <span class="text-sm font-medium text-slate-900 truncate">${p.title}</span>
                      </div>
                      <span class="font-mono text-xs ${p.isEmpty ? 'text-slate-400' : 'text-[#0284c7] font-semibold'} shrink-0">${p.isEmpty ? 'Pending' : 'Open →'}</span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <!-- Quick-Launch Published Sessions -->
              <div class="lg:col-span-5 space-y-3">
                <div class="font-mono text-xs uppercase tracking-wider text-slate-500">Available Now</div>
                <button type="button" onclick="goToPage(1)" class="w-full text-left border border-slate-200 rounded-none overflow-hidden bg-white hover:border-[#009FE3] transition-colors cursor-pointer block">
                  <div class="p-3.5 space-y-1">
                    <div class="font-mono text-[11px] uppercase tracking-wider text-[#0284c7]">SESSION 01</div>
                    <div class="text-sm font-bold text-slate-900">Aviation and Air Travel Opinion Survey</div>
                    <p class="text-xs text-slate-600 leading-relaxed">20 debate topics, 4 field interviews, and downloadable A4 survey forms.</p>
                    <div class="font-mono text-xs font-semibold text-[#0284c7] pt-0.5">Open Session &rarr;</div>
                  </div>
                </button>
                <button type="button" onclick="goToPage(4)" class="w-full text-left border border-slate-200 rounded-none overflow-hidden bg-white hover:border-[#009FE3] transition-colors cursor-pointer block">
                  <img src="images/session4/s4_hero.jpg" alt="London and New York" class="h-24 w-full object-cover block">
                  <div class="p-3.5 space-y-1 border-t border-slate-200">
                    <div class="font-mono text-[11px] uppercase tracking-wider text-[#0284c7]">SESSION 04</div>
                    <div class="text-sm font-bold text-slate-900">British vs. American Culture Quiz</div>
                    <p class="text-xs text-slate-600 leading-relaxed">Fifteen team questions on everyday life, systems and aviation English.</p>
                    <div class="font-mono text-xs font-semibold text-[#0284c7] pt-0.5">Open Session &rarr;</div>
                  </div>
                </button>
                <button type="button" onclick="goToPage(5)" class="w-full text-left border border-slate-200 rounded-none overflow-hidden bg-white hover:border-[#009FE3] transition-colors cursor-pointer block">
                  <img src="images/aircraft_2_northrop_grumman.jpg" alt="Concept aircraft" class="h-24 w-full object-cover block">
                  <div class="p-3.5 space-y-1 border-t border-slate-200">
                    <div class="font-mono text-[11px] uppercase tracking-wider text-[#0284c7]">SESSION 05</div>
                    <div class="text-sm font-bold text-slate-900">Future Aircraft Design Simulation</div>
                    <p class="text-xs text-slate-600 leading-relaxed">Team briefings, NASA decision criteria and downloadable A4 worksheet.</p>
                    <div class="font-mono text-xs font-semibold text-[#0284c7] pt-0.5">Open Session &rarr;</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        `;
      } else if (page.isEmpty) {
        html = `
          <div class="space-y-4">
            <div class="space-y-1.5 border-b border-slate-200 pb-4">
              <div class="font-mono text-xs uppercase tracking-wider text-slate-500">${page.kicker}</div>
              <h2 class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">${page.title}</h2>
            </div>
            <div class="max-w-[65ch] border border-slate-200 rounded-none p-5 bg-slate-50/50 text-sm leading-relaxed text-slate-600">
              Materials for this session have not been published yet.
            </div>
          </div>
        `;
      } else {
        // V2 Asymmetric 8/4 Session Briefing Card (No Continuous Assessment Criteria strip on overview)
        html = `
          <div class="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-stretch">
            <!-- Left: Briefing Card Tile (8 cols) -->
            <div class="md:col-span-8 p-4 sm:p-5 bg-slate-50/60 border border-slate-200 rounded-none min-w-0 flex flex-col justify-between space-y-4">
              <div class="space-y-2.5 sm:space-y-3">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="inline-flex items-center text-[10px] sm:text-[10.5px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-none border bg-sky-50 border-sky-200 text-[#0284c7]">${page.kicker} • ACTIVE LESSON</span>
                  <span class="font-mono text-[10.5px] text-slate-500">${page.duration || '120 Minutes'}</span>
                </div>
                <h2 class="text-xl sm:text-2xl font-bold tracking-tight leading-snug text-slate-900">${page.title}</h2>
                <p class="max-w-[65ch] text-sm leading-relaxed text-slate-600">${page.description}</p>
                ${page.focus ? `
                  <div class="pt-1 text-xs text-slate-700">
                    <span class="font-mono text-[10px] uppercase tracking-wider font-semibold text-[#0284c7]">FOCUS:</span>
                    <span class="ml-1.5">${page.focus}</span>
                  </div>
                ` : ''}
              </div>

              <div class="pt-3 border-t border-slate-200/70 flex flex-wrap items-center gap-2.5">
                <button type="button" onclick="openResourceWorkspace('content')" class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-none text-xs font-semibold text-white bg-[#009FE3] hover:bg-[#0284c7] active:bg-[#0369a1] transition-colors cursor-pointer">
                  <span>Open Resources</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </div>

            <!-- Right: 4:3 Photo Anchor (4 cols) -->
            <div class="md:col-span-4 aspect-[4/3] min-h-[200px] max-h-[260px] rounded-none border border-slate-200 overflow-hidden bg-slate-100">
              <img src="${page.image}" alt="${page.imageAlt || page.title}" class="w-full h-full object-cover block">
            </div>
          </div>
        `;
      }

      container.innerHTML = html;
      renderSidebarMenu();
    }

    function goToPage(index) {
      if (index < 0 || index >= PAGES.length) return;
      currentIndex = index;
      closeResourceWorkspace(true);
      renderCurrentPage();
    }

    function openResourceWorkspace(tab = 'content') {
      const page = PAGES[currentIndex];
      if (!page || page.isWelcome || page.isEmpty) return;

      const cardView = document.getElementById('deck-card-view');
      const modal = document.getElementById('deck-resource-modal');
      const modalTag = document.getElementById('modal-tag');

      if (cardView) cardView.classList.add('hidden');
      if (modal) modal.classList.remove('hidden');
      if (modalTag) modalTag.textContent = `${page.kicker} • ${page.menuTitle.toUpperCase()}`;

      switchResourceTab(tab);
    }

    function closeResourceWorkspace(silent = false) {
      const cardView = document.getElementById('deck-card-view');
      const modal = document.getElementById('deck-resource-modal');
      if (modal) modal.classList.add('hidden');
      if (cardView) cardView.classList.remove('hidden');
      if (!silent) renderSidebarMenu();
    }

    function switchResourceTab(tabKey) {
      activeResourceTab = tabKey;
      const tabs = ['content', 'vocab', 'materials', 'criteria'];
      tabs.forEach(t => {
        const btn = document.getElementById(`modal-tab-${t}`);
        if (!btn) return;
        if (t === tabKey) {
          btn.className = 'pb-2 text-xs font-semibold border-b-2 border-[#009FE3] text-slate-900 whitespace-nowrap cursor-pointer transition-colors';
        } else {
          btn.className = 'pb-2 text-xs font-medium border-b-2 border-transparent text-slate-500 hover:text-slate-900 whitespace-nowrap cursor-pointer transition-colors';
        }
      });

      renderResourceTab();
      renderSidebarMenu();
    }

    function renderLessonEditorialHeader(page) {
      const pdfHref = page.isSession1 ? SESSION_1_PDF_PATH : (page.isSession5 ? SESSION_5_PDF_PATH : null);
      const worksheetButton = pdfHref
        ? `<a href="${pdfHref}" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-between px-3 py-2 rounded-none text-xs font-semibold text-white bg-[#009FE3] hover:bg-[#0284c7] transition-colors no-underline">
            <span>Lesson Worksheet (PDF)</span>
            <span aria-hidden="true">&rarr;</span>
          </a>`
        : `<button type="button" onclick="window.print()" class="w-full inline-flex items-center justify-between px-3 py-2 rounded-none text-xs font-semibold text-white bg-[#009FE3] hover:bg-[#0284c7] transition-colors cursor-pointer">
            <span>Print / Save Lesson PDF</span>
            <span aria-hidden="true">&rarr;</span>
          </button>`;

      return `
        <div class="bg-white border border-slate-200 rounded-none overflow-hidden">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 bg-white">
            <div class="min-w-0 space-y-1">
              <div class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#009FE3]">${page.kicker} • CLASSROOM WORKSPACE</div>
              <h3 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900">${page.title}</h3>
              <p class="text-xs sm:text-sm text-slate-600 max-w-[65ch]">${page.description}</p>
            </div>

            <!-- 3-Button Stacked Blue Action Column -->
            <div class="flex flex-col gap-1.5 w-full sm:w-56 shrink-0">
              ${worksheetButton}
              <button type="button" onclick="openSessionOverviewModal()" class="w-full inline-flex items-center justify-between px-3 py-2 rounded-none text-xs font-semibold text-white bg-[#009FE3] hover:bg-[#0284c7] transition-colors cursor-pointer">
                <span>Overview &amp; Speaking Task</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
              <button type="button" onclick="openVocabActivitiesModal()" class="w-full inline-flex items-center justify-between px-3 py-2 rounded-none text-xs font-semibold text-white bg-[#009FE3] hover:bg-[#0284c7] transition-colors cursor-pointer">
                <span>Vocabulary Activities</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>

          <!-- Metadata Footer Bar -->
          <div class="bg-slate-50 border-t border-slate-200 px-4 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-600">
            <div class="flex flex-wrap items-center gap-3">
              <span>Target Level: <strong class="text-slate-900">${page.targetLevel || 'B1+ / B2'}</strong></span>
              <span class="text-slate-300">|</span>
              <span>Role Context: <strong class="text-slate-900">IENAC26</strong></span>
            </div>
            <span>Total Duration: <strong class="text-slate-900">${page.duration || '120 Minutes'}</strong></span>
          </div>
        </div>

        <!-- Session Briefing Orientation Note -->
        <div class="bg-sky-50 border border-sky-200 border-l-2 border-l-[#009FE3] rounded-none p-3.5 text-xs text-slate-700 leading-relaxed">
          <span class="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#0284c7] block mb-0.5">SESSION BRIEFING &bull; OPERATIONAL CONTEXT</span>
          <strong>How we work each lesson:</strong> In each class, we will go through the Lesson Worksheet (PDF), practise the recommended Vocabulary, and explore the Additional Materials.
        </div>
      `;
    }

    function renderResourceTab() {
      const page = PAGES[currentIndex];
      const body = document.getElementById('modal-body');
      if (!page || !body) return;

      if (activeResourceTab === 'content') {
        if (page.isSession1) {
          body.innerHTML = `
            ${renderLessonEditorialHeader(page)}
            ${renderSession1LessonHtml()}
          `;
        } else if (page.isSession4) {
          const kbd = (k) => `<kbd class="font-mono text-xs px-1.5 py-0.5 border border-slate-200 rounded-none bg-slate-50">${k}</kbd>`;
          const rounds = [
            { label: "ROUND 1 • Q01–05", title: "Everyday life, language & food", items: ["Building floors", "Car vocabulary", "Chips and crisps", "Date formats", "Pub and tipping habits"] },
            { label: "ROUND 2 • Q06–10", title: "Driving, units & systems", items: ["Roundabouts", "Pints and units", "UK vs. Great Britain", "Plugs and voltage", "'Public' schools"] },
            { label: "ROUND 3 • Q11–15", title: "Etiquette & aviation terms", items: ["British understatement", "Everyday greetings", "Spelling differences", "Airport vocabulary", "False friends"] }
          ];
          body.innerHTML = `
            ${renderLessonEditorialHeader(page)}
            <div class="bg-white border border-slate-200 rounded-none p-4 sm:p-5 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div class="font-mono text-xs uppercase tracking-wider text-[#0284c7] font-semibold">Interactive Presenter Mode</div>
                  <h4 class="text-base font-bold text-slate-900 mt-0.5">15-Question Classroom Culture Quiz</h4>
                </div>
                <button type="button" onclick="openSession4Quiz()" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-none text-xs font-semibold text-white bg-[#009FE3] hover:bg-[#0284c7] transition-colors cursor-pointer">
                  <span>Launch Culture Quiz</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <div class="lg:col-span-8 rounded-none overflow-hidden border border-slate-200 bg-slate-100 aspect-video">
                  <img src="images/session4/s4_hero.jpg" alt="London and New York split" class="w-full h-full object-cover block">
                </div>
                <div class="lg:col-span-4 border border-slate-200 rounded-none p-4 bg-slate-50 space-y-2.5">
                  <div class="font-mono text-xs uppercase tracking-wider text-slate-500 font-semibold">How to run it</div>
                  <ul class="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                    <li>Teams of 3–5 students.</li>
                    <li>Teams answer A, B, C or D.</li>
                    <li>${kbd('Space')} reveals the answer.</li>
                    <li>${kbd('←')} ${kbd('→')} change question.</li>
                    <li>${kbd('Esc')} exits the quiz.</li>
                    <li>Optional 20-second timer and scoreboard.</li>
                  </ul>
                </div>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                ${rounds.map(r => `
                  <div class="border border-slate-200 rounded-none p-4 bg-white space-y-2">
                    <div class="font-mono text-[11px] uppercase tracking-wider text-[#0284c7] font-semibold">${r.label}</div>
                    <div class="text-sm font-bold text-slate-900">${r.title}</div>
                    <ul class="space-y-1 text-xs text-slate-600 leading-relaxed list-disc pl-4">
                      ${r.items.map(i => `<li>${i}</li>`).join('')}
                    </ul>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        } else if (page.isSession5) {
          body.innerHTML = `
            ${renderLessonEditorialHeader(page)}
            ${renderSession5LessonHtml()}
          `;
        }
        return;
      }

      if (activeResourceTab === 'vocab') {
        const vocabList = page.vocab || [];
        body.innerHTML = `
          <div class="bg-white border border-slate-200 rounded-none p-4 sm:p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <div class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#009FE3]">${page.kicker} • KEY LEXIS</div>
                <h3 class="text-base font-bold text-slate-900">Session Vocabulary &amp; Pronunciation</h3>
              </div>
              <button type="button" onclick="openVocabActivitiesModal()" class="px-3 py-1.5 rounded-none text-xs font-semibold text-white bg-[#009FE3] hover:bg-[#0284c7] transition-colors cursor-pointer">
                Vocabulary Activities &rarr;
              </button>
            </div>
            <div class="border border-slate-200 rounded-none overflow-x-auto">
              <table class="w-full text-xs border-collapse">
                <thead>
                  <tr class="bg-sky-50 border-b border-slate-200 text-slate-900">
                    <th class="p-2.5 text-left font-mono uppercase text-[11px]">Term</th>
                    <th class="p-2.5 text-left font-mono uppercase text-[11px]">IPA</th>
                    <th class="p-2.5 text-left font-mono uppercase text-[11px]">Meaning in Context</th>
                    <th class="p-2.5 text-right font-mono uppercase text-[11px]">Audio</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  ${vocabList.map(([term, ipa, def]) => `
                    <tr>
                      <td class="p-2.5 font-semibold text-slate-900 bg-slate-50/60">${term}</td>
                      <td class="p-2.5 font-mono text-slate-500 whitespace-nowrap">${ipa}</td>
                      <td class="p-2.5 text-slate-700">${def}</td>
                      <td class="p-2.5 text-right">
                        <button type="button" onclick="speakTerm('${term.replace(/'/g, "\\'")}')" class="px-2 py-1 rounded-none border border-slate-200 bg-white hover:border-[#009FE3] hover:text-[#0284c7] text-[11px] font-mono cursor-pointer transition-colors">
                          Listen
                        </button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
        return;
      }

      if (activeResourceTab === 'materials') {
        body.innerHTML = `
          <div class="bg-white border border-slate-200 rounded-none p-4 sm:p-5 space-y-4">
            <div class="border-b border-slate-200 pb-3">
              <div class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#009FE3]">${page.kicker} • ADDITIONAL MATERIALS</div>
              <h3 class="text-base font-bold text-slate-900">Handouts, Links &amp; Classroom Support</h3>
            </div>
            ${page.isSession1 ? `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="border border-slate-200 rounded-none p-4 bg-slate-50 space-y-3">
                  <div class="font-mono text-xs uppercase tracking-wider text-slate-500">Printable A4 Survey Forms</div>
                  <div class="text-sm font-bold text-slate-900">Session 1 Aviation Opinion Survey (PDF)</div>
                  <p class="text-xs text-slate-600 leading-relaxed">Includes instructions, all 20 suggested survey topics, and 4 printable mini-survey interview forms with 5-point response scales.</p>
                  <a href="${SESSION_1_PDF_PATH}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-none text-xs font-semibold text-white bg-[#009FE3] hover:bg-[#0284c7] transition-colors no-underline">
                    <span>Download Worksheet PDF</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
                <div class="border border-slate-200 rounded-none p-4 bg-white flex items-center justify-between gap-4">
                  <div class="space-y-1.5 min-w-0">
                    <div class="font-mono text-xs uppercase tracking-wider text-slate-500">Classroom Projection</div>
                    <div class="text-sm font-bold text-slate-900">Worksheet QR Code</div>
                    <p class="text-xs text-slate-600">Project for students to scan and download the PDF on their phones.</p>
                    <button type="button" onclick="openQrLightbox('s1')" class="text-xs font-semibold text-[#0284c7] hover:underline cursor-pointer pt-1">
                      Enlarge for projector &rarr;
                    </button>
                  </div>
                  <button type="button" onclick="openQrLightbox('s1')" class="shrink-0 p-1.5 bg-white border border-slate-200 rounded-none hover:border-[#009FE3] transition-colors cursor-pointer" title="Click to enlarge QR code">
                    <img src="${SESSION_1_QR_PATH}" alt="QR Code to download Session 1 Worksheet PDF" class="w-24 h-24 block">
                  </button>
                </div>
              </div>
            ` : page.isSession5 ? `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="border border-slate-200 rounded-none p-4 bg-slate-50 space-y-3">
                  <div class="font-mono text-xs uppercase tracking-wider text-slate-500">Printable A4 Role Sheets</div>
                  <div class="text-sm font-bold text-slate-900">Session 5 Future Aircraft Worksheet (PDF)</div>
                  <p class="text-xs text-slate-600 leading-relaxed">Includes the overview, NASA decision criteria, meeting rules, and all 4 role sheets ready for classroom printing.</p>
                  <a href="${SESSION_5_PDF_PATH}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-none text-xs font-semibold text-white bg-[#009FE3] hover:bg-[#0284c7] transition-colors no-underline">
                    <span>Download Worksheet PDF</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
                <div class="border border-slate-200 rounded-none p-4 bg-white flex items-center justify-between gap-4">
                  <div class="space-y-1.5 min-w-0">
                    <div class="font-mono text-xs uppercase tracking-wider text-slate-500">Classroom Projection</div>
                    <div class="text-sm font-bold text-slate-900">Worksheet QR Code</div>
                    <p class="text-xs text-slate-600">Project for students to scan and download the PDF directly.</p>
                    <button type="button" onclick="openQrLightbox('s5')" class="text-xs font-semibold text-[#0284c7] hover:underline cursor-pointer pt-1">
                      Enlarge for projector &rarr;
                    </button>
                  </div>
                  <button type="button" onclick="openQrLightbox('s5')" class="shrink-0 p-1.5 bg-white border border-slate-200 rounded-none hover:border-[#009FE3] transition-colors cursor-pointer" title="Click to enlarge QR code">
                    <img src="${SESSION_5_QR_PATH}" alt="QR Code to download Session 5 Worksheet PDF" class="w-24 h-24 block">
                  </button>
                </div>
              </div>
            ` : `
              <div class="border border-slate-200 rounded-none p-4 bg-slate-50 space-y-2.5">
                <div class="font-mono text-xs uppercase tracking-wider text-slate-500">Classroom Quiz Mode</div>
                <div class="text-sm font-bold text-slate-900">Full-Screen Interactive Presenter</div>
                <p class="text-xs text-slate-600 leading-relaxed">Launch the full-screen quiz presenter with team scoreboard, 20-second countdown timer, and keyboard navigation (<kbd class="font-mono px-1 border border-slate-200 bg-white">Space</kbd> / <kbd class="font-mono px-1 border border-slate-200 bg-white">&larr;</kbd> <kbd class="font-mono px-1 border border-slate-200 bg-white">&rarr;</kbd>).</p>
                <button type="button" onclick="openSession4Quiz()" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-none text-xs font-semibold text-white bg-[#009FE3] hover:bg-[#0284c7] transition-colors cursor-pointer">
                  <span>Launch Culture Quiz</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            `}
          </div>
        `;
        return;
      }

      if (activeResourceTab === 'criteria') {
        body.innerHTML = `
          <div class="bg-white border border-slate-200 rounded-none p-4 sm:p-5 space-y-4">
            <div class="border-b border-slate-200 pb-3">
              <div class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#009FE3]">ENAC CONTINUOUS ASSESSMENT</div>
              <h3 class="text-base font-bold text-slate-900">10 Spoken Assessment Criteria</h3>
              <p class="text-xs text-slate-600 mt-0.5">Click any criterion to expand details or listen to its pronunciation.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              ${CONTINUOUS_ASSESSMENT_CRITERIA.map((c, idx) => `
                <details class="border border-slate-200 rounded-none bg-slate-50/60 open:bg-white">
                  <summary class="px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer list-none">
                    <div class="flex items-baseline gap-2.5 min-w-0">
                      <span class="font-mono text-xs text-[#009FE3] font-semibold shrink-0">${String(idx + 1).padStart(2, '0')}</span>
                      <span class="text-xs sm:text-sm font-semibold text-slate-900 truncate">${c.title}</span>
                      <span class="font-mono text-[11px] text-slate-400 hidden sm:inline">${c.ipa}</span>
                    </div>
                    <button type="button" onclick="event.preventDefault(); speakTerm('${c.title.replace(/'/g, "\\'")}')" class="px-2 py-0.5 rounded-none border border-slate-200 bg-white hover:border-[#009FE3] text-[10px] font-mono text-slate-600 hover:text-[#0284c7] cursor-pointer shrink-0">
                      Listen
                    </button>
                  </summary>
                  <div class="px-3.5 pb-3 pt-1 border-t border-slate-200/70 space-y-1 text-xs text-slate-700">
                    <p>${c.summary}</p>
                    <p class="text-[#0284c7]"><strong>Tip:</strong> ${c.tip}</p>
                  </div>
                </details>
              `).join('')}
            </div>
          </div>
        `;
      }
    }

    function openSessionOverviewModal() {
      const page = PAGES[currentIndex];
      const modal = document.getElementById('session-overview-modal');
      const numEl = document.getElementById('overview-modal-session-num');
      const bodyEl = document.getElementById('overview-modal-body');
      if (!page || !modal || !bodyEl) return;

      if (numEl) numEl.textContent = page.kicker;
      bodyEl.innerHTML = `
        <div class="bg-white border border-slate-200 rounded-none p-4 space-y-2">
          <div class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#009FE3]">SESSION OVERVIEW</div>
          <h4 class="text-base font-bold text-slate-900">${page.title}</h4>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${page.description}</p>
        </div>
        <div class="bg-sky-50 border border-sky-200 border-l-2 border-l-[#009FE3] rounded-none p-4 space-y-1.5">
          <div class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0284c7]">GROUP SPEAKING TASK</div>
          <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${page.speakingTask || ''}</p>
        </div>
      `;
      modal.classList.remove('hidden');
    }

    function closeSessionOverviewModal() {
      const modal = document.getElementById('session-overview-modal');
      if (modal) modal.classList.add('hidden');
    }

    function openVocabActivitiesModal() {
      const modal = document.getElementById('vocab-activities-modal');
      const bodyEl = document.getElementById('vocab-modal-body');
      if (!modal || !bodyEl) return;

      bodyEl.innerHTML = VOCAB_ACTIVITIES.map(act => `
        <div class="bg-white border border-slate-200 rounded-none p-3 space-y-0.5">
          <div class="font-mono text-xs font-semibold text-[#0284c7]">${act.name}</div>
          <p class="text-xs text-slate-700 leading-relaxed">${act.desc}</p>
        </div>
      `).join('');
      modal.classList.remove('hidden');
    }

    function closeVocabActivitiesModal() {
      const modal = document.getElementById('vocab-activities-modal');
      if (modal) modal.classList.add('hidden');
    }

    function switchRoleTab(roleKey) {
      document.querySelectorAll('.role-pane').forEach(el => el.classList.add('hidden'));
      const target = document.getElementById(`role-pane-${roleKey}`);
      if (target) target.classList.remove('hidden');

      document.querySelectorAll('.role-tab-btn').forEach(btn => {
        const isSelected = btn.getAttribute('data-role') === roleKey;
        if (isSelected) {
          btn.className = 'role-tab-btn pb-2 rounded-none text-xs font-semibold border-b-2 border-[#009FE3] text-slate-900 cursor-pointer transition-colors';
        } else {
          btn.className = 'role-tab-btn pb-2 rounded-none text-xs font-medium border-b-2 border-transparent text-slate-500 hover:text-slate-900 cursor-pointer transition-colors';
        }
      });
    }

    function toggleSpecComparison() {
      const el = document.getElementById('s5-comparison-matrix');
      if (el) el.classList.toggle('hidden');
    }

    function openQrLightbox(sessionKey = 's5') {
      const el = document.getElementById('qr-lightbox-modal');
      const titleEl = document.getElementById('qr-lightbox-title');
      const imgEl = document.getElementById('qr-lightbox-img');
      const descEl = document.getElementById('qr-lightbox-desc');
      const linkEl = document.getElementById('qr-lightbox-link');

      const isS1 = sessionKey === 's1';
      if (titleEl) titleEl.textContent = isS1 ? 'Download Session 1 Survey Worksheet' : 'Download Session 5 Worksheet';
      if (imgEl) {
        imgEl.src = isS1 ? SESSION_1_QR_PATH : SESSION_5_QR_PATH;
        imgEl.alt = isS1 ? 'QR Code to download Session 1 Survey Worksheet PDF' : 'QR Code to download Session 5 Worksheet PDF';
      }
      if (descEl) {
        descEl.innerHTML = isS1
          ? 'Scan with your phone camera to download the <strong>Session 1 Aviation Opinion Survey Worksheet (PDF)</strong> directly from GitHub.'
          : 'Scan with your phone camera to download the <strong>Session 5 Future Aircraft Worksheet (PDF)</strong> directly from GitHub.';
      }
      if (linkEl) linkEl.href = isS1 ? SESSION_1_GITHUB_URL : SESSION_5_GITHUB_URL;
      if (el) el.classList.remove('hidden');
    }

    function closeQrLightbox() {
      const el = document.getElementById('qr-lightbox-modal');
      if (el) el.classList.add('hidden');
    }

    function toggleDeckFullScreen() {
      const root = document.getElementById('deck-fullscreen-root');
      if (!root) return;
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (root.requestFullscreen) root.requestFullscreen();
        else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
      } else {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      }
    }

    function updateFullscreenIcons() {
      const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      const expandIcon = document.getElementById('deck-fs-icon-expand');
      const compressIcon = document.getElementById('deck-fs-icon-compress');
      if (expandIcon) expandIcon.classList.toggle('hidden', isFs);
      if (compressIcon) compressIcon.classList.toggle('hidden', !isFs);
    }

    document.addEventListener('DOMContentLoaded', () => {
      document.addEventListener('fullscreenchange', updateFullscreenIcons);
      document.addEventListener('webkitfullscreenchange', updateFullscreenIcons);

      document.addEventListener('keydown', (e) => {
        const s4Modal = document.getElementById('s4-quiz-modal');
        if (s4Modal && !s4Modal.classList.contains('hidden')) {
          if (e.key === 'Escape') { closeSession4Quiz(); return; }
          if (e.key === 'ArrowLeft') { e.preventDefault(); s4GoToSlide(s4State.slideIndex - 1); return; }
          if (e.key === 'ArrowRight') { e.preventDefault(); s4GoToSlide(s4State.slideIndex + 1); return; }
          if (e.key === ' ') {
            e.preventDefault();
            if (s4State.slideIndex >= 0 && s4State.slideIndex < SESSION4_QUIZ_QUESTIONS.length) {
              s4RevealAnswer();
            } else if (s4State.slideIndex === -1) {
              s4GoToSlide(0);
            }
            return;
          }
        }
        if (e.key === 'Escape') {
          const qrModal = document.getElementById('qr-lightbox-modal');
          if (qrModal && !qrModal.classList.contains('hidden')) { closeQrLightbox(); return; }
          const ovModal = document.getElementById('session-overview-modal');
          if (ovModal && !ovModal.classList.contains('hidden')) { closeSessionOverviewModal(); return; }
          const vocModal = document.getElementById('vocab-activities-modal');
          if (vocModal && !vocModal.classList.contains('hidden')) { closeVocabActivitiesModal(); return; }
          const resModal = document.getElementById('deck-resource-modal');
          if (resModal && !resModal.classList.contains('hidden')) { closeResourceWorkspace(); return; }
        }
      });

      renderCurrentPage();
    });

    window.goToPage = goToPage;
    window.openResourceWorkspace = openResourceWorkspace;
    window.closeResourceWorkspace = closeResourceWorkspace;
    window.switchResourceTab = switchResourceTab;
    window.openSessionOverviewModal = openSessionOverviewModal;
    window.closeSessionOverviewModal = closeSessionOverviewModal;
    window.openVocabActivitiesModal = openVocabActivitiesModal;
    window.closeVocabActivitiesModal = closeVocabActivitiesModal;
    window.speakTerm = speakTerm;
    window.switchRoleTab = switchRoleTab;
    window.toggleSpecComparison = toggleSpecComparison;
    window.openQrLightbox = openQrLightbox;
    window.closeQrLightbox = closeQrLightbox;
    window.toggleDeckFullScreen = toggleDeckFullScreen;
