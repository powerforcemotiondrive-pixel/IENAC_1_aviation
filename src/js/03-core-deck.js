    function renderSidebarMenu() {
      const menuEl = document.getElementById('deck-menu');
      if (!menuEl) return;

      menuEl.innerHTML = PAGES.map((page, idx) => {
        const isActive = idx === currentIndex;
        const activeStyle = isActive
          ? `background-color: ${HUB_THEME.activeMenuBg}; color: ${HUB_THEME.activeMenuText}; border-color: ${HUB_THEME.activeMenuBorder};`
          : '';
        const baseClasses = isActive
          ? 'font-bold border shadow-2xs'
          : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 border border-transparent';

        return `
          <button type="button" onclick="goToPage(${idx})" style="${activeStyle}" class="w-full text-left px-3 py-2 rounded-xl text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${baseClasses}">
            <span class="truncate">${page.menuLabel}</span>
            ${page.isEmpty ? '<span class="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-500 shrink-0">Empty</span>' : ''}
            ${(page.isSession4 || page.isSession5) ? '<span class="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-orange-100 text-orange-700 font-bold shrink-0">Live</span>' : ''}
          </button>
        `;
      }).join('');
    }

    function renderRightPanel(page) {
      const rightEl = document.getElementById('card-right-panel');
      if (!rightEl) return;

      if (page.isWelcome) {
        rightEl.innerHTML = `
          <div class="p-5 bg-slate-50/70 border border-slate-200/90 rounded-2xl h-full flex flex-col justify-between space-y-4">
            <div class="space-y-3">
              <div class="text-[10.5px] font-mono font-bold uppercase tracking-wider text-orange-600">Module 1 Overview</div>
              <h3 class="text-base font-black text-slate-900">5-Session Course Structure</h3>
              <p class="text-xs text-slate-600 leading-relaxed">
                This hub hosts your class briefings, role-play materials, and downloadable worksheets for <strong>IENAC26 First Year Aviation Issues</strong>.
              </p>
              <div class="space-y-1.5 pt-1">
                ${PAGES.slice(1).map((p, idx) => `
                  <button type="button" onclick="goToPage(${idx + 1})" class="w-full text-left px-3 py-2 rounded-lg border border-slate-200 bg-white hover:border-orange-300 transition-all flex items-center justify-between text-xs cursor-pointer">
                    <span class="font-bold text-slate-800">${p.title}</span>
                    <span class="text-[10px] font-mono ${(p.isSession4 || p.isSession5) ? 'text-orange-600 font-bold' : 'text-slate-400'}">${(p.isSession4 || p.isSession5) ? 'Available →' : 'TBC'}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        `;
        return;
      }

      if (page.isEmpty) {
        rightEl.innerHTML = `
          <div class="p-6 bg-slate-50/50 border border-dashed border-slate-300 rounded-2xl h-full flex flex-col items-center justify-center text-center space-y-2">
            <div class="w-10 h-10 rounded-xl bg-slate-200/80 text-slate-500 flex items-center justify-center">
              <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"/></svg>
            </div>
            <div class="text-sm font-bold text-slate-700">${page.title}</div>
            <p class="text-xs text-slate-500 max-w-xs">No class materials have been published for this session yet.</p>
          </div>
        `;
        return;
      }

      if (page.isSession4) {
        rightEl.innerHTML = `
          <div class="flex flex-col gap-3 h-full">
            <div class="rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-900 shadow-2xs aspect-video">
              <img src="images/session4/s4_hero.jpg" alt="London and New York split" class="w-full h-full object-cover">
            </div>
            <div class="p-4 bg-slate-50/70 border border-slate-200/90 rounded-2xl flex-1 flex flex-col justify-between space-y-2">
              <div class="text-[10.5px] font-mono font-bold uppercase tracking-wider text-orange-600">3 Rounds • 15 Questions</div>
              <div class="space-y-1.5 text-xs text-slate-700">
                <div><strong>Round 1 (Q1–Q5):</strong> Everyday Life, Language &amp; Food</div>
                <div><strong>Round 2 (Q6–Q10):</strong> Driving, Units, Geography &amp; Systems</div>
                <div><strong>Round 3 (Q11–Q15):</strong> Communication, Etiquette &amp; Aviation</div>
              </div>
              <button type="button" onclick="openSession4Quiz()" class="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 cursor-pointer pt-1">
                <span>Launch Presentation Mode &rarr;</span>
              </button>
            </div>
          </div>
        `;
        return;
      }

      if (page.isSession5) {
        rightEl.innerHTML = `
          <div class="flex flex-col gap-3 h-full">
            <!-- 3 Aircraft Preview Strip -->
            <div class="p-3.5 bg-slate-50/70 border border-slate-200/90 rounded-2xl space-y-2.5">
              <div class="text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-500">3 Competing 2035 Aircraft Concepts</div>
              <div class="grid grid-cols-3 gap-2">
                <div class="rounded-lg border border-slate-200 overflow-hidden bg-white">
                  <img src="images/aircraft_1_mit_dassault.jpg" alt="1) MIT/Dassault" class="w-full h-20 object-cover">
                  <div class="px-1.5 py-1 text-[10px] font-bold text-slate-800 truncate">1. MIT/Dassault</div>
                </div>
                <div class="rounded-lg border border-slate-200 overflow-hidden bg-white">
                  <img src="images/aircraft_2_northrop_grumman.jpg" alt="2) Northrop Grumman" class="w-full h-20 object-cover">
                  <div class="px-1.5 py-1 text-[10px] font-bold text-slate-800 truncate">2. Northrop G.</div>
                </div>
                <div class="rounded-lg border border-slate-200 overflow-hidden bg-white">
                  <img src="images/aircraft_3_boeing_sugar.jpg" alt="3) Boeing" class="w-full h-20 object-cover">
                  <div class="px-1.5 py-1 text-[10px] font-bold text-slate-800 truncate">3. Boeing</div>
                </div>
              </div>
            </div>

            <!-- GitHub PDF Download QR Code Card -->
            <div class="p-4 bg-white border border-slate-200/90 rounded-2xl flex-1 flex items-center justify-between gap-4 shadow-2xs">
              <div class="space-y-1.5 min-w-0">
                <div class="text-[10.5px] font-mono font-bold uppercase tracking-wider text-orange-600">Scan to Download</div>
                <h3 class="text-sm font-black text-slate-900">Session 5 Worksheet (PDF)</h3>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Students can scan this QR code to download the single PDF worksheet directly from GitHub.
                </p>
                <button type="button" onclick="openQrLightbox()" class="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 cursor-pointer pt-0.5">
                  <span>Enlarge QR Code for Projector →</span>
                </button>
              </div>
              <button type="button" onclick="openQrLightbox()" class="shrink-0 p-2 bg-white border border-slate-200 rounded-xl shadow-xs hover:border-orange-400 transition-all cursor-pointer" title="Click to enlarge QR code">
                <img src="${SESSION_5_QR_PATH}" alt="QR Code to download Session 5 Worksheet PDF" class="w-24 h-24 sm:w-28 sm:h-28 block">
              </button>
            </div>
          </div>
        `;
      }
    }

    function renderCurrentPage() {
      const page = PAGES[currentIndex];
      if (!page) return;

      const tagPill = document.getElementById('card-tag-pill');
      const heading = document.getElementById('card-heading');
      const desc = document.getElementById('card-desc');
      const actions = document.getElementById('action-links-container');
      const counter = document.getElementById('counter-badge');
      const prevBtn = document.getElementById('prev-btn');
      const nextBtn = document.getElementById('next-btn');
      const footerStatus = document.getElementById('footer-status');

      if (tagPill) {
        tagPill.textContent = page.tag;
        tagPill.style.backgroundColor = HUB_THEME.highlight;
        tagPill.style.color = HUB_THEME.accentDark;
        tagPill.style.borderColor = 'rgba(234, 88, 12, 0.35)';
      }
      if (heading) heading.textContent = page.title;
      if (desc) desc.innerHTML = page.description;
      if (counter) counter.textContent = `${currentIndex + 1} of ${PAGES.length}`;
      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex === PAGES.length - 1;
      if (footerStatus) footerStatus.textContent = page.menuLabel;

      if (actions) {
        if (page.isWelcome) {
          actions.innerHTML = `
            <button type="button" onclick="goToPage(5)" class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#ea580c] hover:bg-[#c2410c] shadow-xs transition-all cursor-pointer">
              <span>Go to Session 5</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          `;
        } else if (page.isSession4) {
          actions.innerHTML = `
            <button type="button" onclick="openSession4Quiz()" class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#ea580c] hover:bg-[#c2410c] shadow-xs transition-all cursor-pointer">
              <span>Launch Kahoot-Style Quiz</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          `;
        } else if (page.isSession5) {
          actions.innerHTML = `
            <button type="button" onclick="openSession5Drawer()" class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#ea580c] hover:bg-[#c2410c] shadow-xs transition-all cursor-pointer">
              <span>Open Class Content</span>
            </button>
            <a href="${SESSION_5_PDF_PATH}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 border border-blue-700 shadow-xs transition-all cursor-pointer shrink-0">
              <span>Lesson Worksheet (PDF)</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          `;
        } else {
          actions.innerHTML = `<span class="text-xs font-mono text-slate-400">No actions available yet</span>`;
        }
      }

      renderRightPanel(page);
      renderSidebarMenu();
    }

    function goToPage(index) {
      if (index < 0 || index >= PAGES.length) return;
      currentIndex = index;
      renderCurrentPage();
    }

    function stepDeck(delta) {
      goToPage(currentIndex + delta);
    }

    function openSession5Drawer() {
      const modal = document.getElementById('deck-resource-modal');
      const backdrop = document.getElementById('resource-modal-backdrop');
      const drawer = document.getElementById('deck-modal-drawer');
      const body = document.getElementById('modal-body');
      if (!modal || !drawer || !body) return;

      body.innerHTML = renderSession5LessonHtml();
      modal.classList.remove('hidden');
      requestAnimationFrame(() => {
        if (backdrop) backdrop.classList.remove('opacity-0');
        drawer.classList.remove('translate-x-full');
      });
    }

    function closeModalDrawer() {
      const modal = document.getElementById('deck-resource-modal');
      const backdrop = document.getElementById('resource-modal-backdrop');
      const drawer = document.getElementById('deck-modal-drawer');
      if (!modal || !drawer) return;

      if (backdrop) backdrop.classList.add('opacity-0');
      drawer.classList.add('translate-x-full');
      setTimeout(() => {
        modal.classList.add('hidden');
      }, 280);
    }

    function switchRoleTab(roleKey) {
      document.querySelectorAll('.role-pane').forEach(el => el.classList.add('hidden'));
      const target = document.getElementById(`role-pane-${roleKey}`);
      if (target) target.classList.remove('hidden');

      document.querySelectorAll('.role-tab-btn').forEach(btn => {
        const isSelected = btn.getAttribute('data-role') === roleKey;
        if (isSelected) {
          btn.className = 'role-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-[#ea580c] text-white cursor-pointer transition-all';
        } else {
          btn.className = 'role-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer transition-all';
        }
      });
    }

    function toggleSpecComparison() {
      const el = document.getElementById('s5-comparison-matrix');
      if (el) el.classList.toggle('hidden');
    }

    function openQrLightbox() {
      const el = document.getElementById('qr-lightbox-modal');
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
      const exp = document.getElementById('deck-fs-icon-expand');
      const cmp = document.getElementById('deck-fs-icon-compress');
      if (exp && cmp) {
        exp.classList.toggle('hidden', isFs);
        cmp.classList.toggle('hidden', !isFs);
      }
    }

    document.addEventListener('DOMContentLoaded', () => {
      const prevBtn = document.getElementById('prev-btn');
      const nextBtn = document.getElementById('next-btn');
      const closeBtn = document.getElementById('modal-close-btn');
      const backdrop = document.getElementById('resource-modal-backdrop');

      if (prevBtn) prevBtn.addEventListener('click', () => stepDeck(-1));
      if (nextBtn) nextBtn.addEventListener('click', () => stepDeck(1));
      if (closeBtn) closeBtn.addEventListener('click', closeModalDrawer);
      if (backdrop) backdrop.addEventListener('click', closeModalDrawer);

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
        const qrModal = document.getElementById('qr-lightbox-modal');
        if (e.key === 'Escape' && qrModal && !qrModal.classList.contains('hidden')) {
          closeQrLightbox();
          return;
        }
        const resModal = document.getElementById('deck-resource-modal');
        if (e.key === 'Escape' && resModal && !resModal.classList.contains('hidden')) {
          closeModalDrawer();
          return;
        }
        if (resModal && resModal.classList.contains('hidden')) {
          if (e.key === 'ArrowLeft') stepDeck(-1);
          if (e.key === 'ArrowRight') stepDeck(1);
        }
      });

      renderCurrentPage();
    });

    window.goToPage = goToPage;
    window.stepDeck = stepDeck;
    window.openSession5Drawer = openSession5Drawer;
    window.closeModalDrawer = closeModalDrawer;
    window.switchRoleTab = switchRoleTab;
    window.toggleSpecComparison = toggleSpecComparison;
    window.openQrLightbox = openQrLightbox;
    window.closeQrLightbox = closeQrLightbox;
    window.toggleDeckFullScreen = toggleDeckFullScreen;
