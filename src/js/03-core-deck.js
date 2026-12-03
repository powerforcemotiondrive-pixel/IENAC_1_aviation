    function renderSidebarMenu() {
      const menuEl = document.getElementById('deck-menu');
      if (!menuEl) return;

      menuEl.innerHTML = PAGES.map((page, idx) => {
        const isActive = idx === currentIndex;
        let stateClasses = '';

        if (isActive) {
          stateClasses = 'border-l-2 border-[#ea580c] bg-orange-50/70 text-slate-900 font-semibold';
        } else if (page.isEmpty) {
          stateClasses = 'border-l-2 border-transparent text-slate-500 opacity-50 hover:opacity-75 hover:bg-slate-100/70';
        } else {
          stateClasses = 'border-l-2 border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900';
        }

        return `
          <button type="button" onclick="goToPage(${idx})" class="w-full text-left px-4 py-2.5 rounded-none flex items-baseline gap-3 text-sm transition-colors cursor-pointer ${stateClasses}">
            <span class="font-mono text-xs tabular-nums shrink-0 ${isActive ? 'text-[#c2410c] font-semibold' : 'text-slate-400'}">${page.num}</span>
            <span class="truncate">${page.menuTitle}</span>
          </button>
        `;
      }).join('');
    }

    function renderCurrentPage() {
      const page = PAGES[currentIndex];
      const container = document.getElementById('deck-card-view');
      if (!page || !container) return;

      const headerBlock = `
        <div class="space-y-2 border-b border-slate-200 pb-5">
          <div class="font-mono text-xs uppercase tracking-wider text-slate-500">${page.kicker}</div>
          <h2 class="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">${page.title}</h2>
          ${page.description ? `<p class="max-w-[65ch] text-sm sm:text-[15px] leading-relaxed text-slate-600 pt-1">${page.description}</p>` : ''}
        </div>
      `;

      let bodyBlock = '';

      if (page.isWelcome) {
        bodyBlock = `
          <div class="space-y-3">
            <div class="font-mono text-xs uppercase tracking-wider text-slate-500">Sessions</div>
            <div class="max-w-2xl border border-slate-200 rounded-md divide-y divide-slate-200 bg-white">
              ${PAGES.slice(1).map((p, idx) => `
                <button type="button" onclick="goToPage(${idx + 1})" class="w-full text-left px-4 py-3 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer ${p.isEmpty ? 'opacity-50' : ''}">
                  <div class="flex items-baseline gap-3 min-w-0">
                    <span class="font-mono text-xs tabular-nums text-slate-400 shrink-0">${p.num}</span>
                    <span class="text-sm font-medium text-slate-900 truncate">${p.title}</span>
                  </div>
                  <span class="font-mono text-xs text-slate-400 shrink-0">${p.isEmpty ? '—' : 'Open →'}</span>
                </button>
              `).join('')}
            </div>
          </div>
        `;
      } else if (page.isEmpty) {
        bodyBlock = `
          <div class="max-w-[65ch] border border-slate-200 rounded-md p-5 bg-slate-50/50 text-sm leading-relaxed text-slate-600">
            Materials for this session have not been published yet.
          </div>
        `;
      } else if (page.isSession4) {
        bodyBlock = `
          <div class="space-y-6">
            <div>
              <button type="button" onclick="openSession4Quiz()" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold text-white bg-[#ea580c] hover:bg-[#c2410c] transition-colors cursor-pointer">
                <span>Launch Culture Quiz</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch max-w-4xl">
              <div class="lg:col-span-7 rounded-md overflow-hidden border border-slate-200 bg-slate-100 aspect-video">
                <img src="images/session4/s4_hero.jpg" alt="London and New York split" class="w-full h-full object-cover">
              </div>
              <div class="lg:col-span-5 border border-slate-200 rounded-md p-5 bg-slate-50/60 flex flex-col justify-between space-y-4">
                <div class="space-y-3">
                  <div class="font-mono text-xs uppercase tracking-wider text-slate-500">3 Rounds • 15 Questions</div>
                  <ul class="space-y-2 text-sm text-slate-700 leading-relaxed">
                    <li><span class="font-mono text-xs text-slate-400 mr-1.5">01–05</span> Everyday life, language &amp; food</li>
                    <li><span class="font-mono text-xs text-slate-400 mr-1.5">06–10</span> Driving, units &amp; systems</li>
                    <li><span class="font-mono text-xs text-slate-400 mr-1.5">11–15</span> Etiquette &amp; aviation terms</li>
                  </ul>
                </div>
                <p class="text-xs text-slate-500 leading-relaxed">
                  Includes team scoreboard, revealable debriefs, and an optional 20-second timer.
                </p>
              </div>
            </div>
          </div>
        `;
      } else if (page.isSession5) {
        bodyBlock = `
          <div class="space-y-6">
            <div class="flex flex-wrap items-center gap-3">
              <button type="button" onclick="openSession5Drawer()" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold text-white bg-[#ea580c] hover:bg-[#c2410c] transition-colors cursor-pointer">
                <span>Open Class Content</span>
              </button>
              <a href="${SESSION_5_PDF_PATH}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shrink-0">
                <span>Lesson Worksheet (PDF)</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch max-w-4xl">
              <div class="lg:col-span-7 border border-slate-200 rounded-md p-4 bg-slate-50/50 space-y-3">
                <div class="font-mono text-xs uppercase tracking-wider text-slate-500">Competing 2035 Concepts</div>
                <div class="grid grid-cols-3 gap-2.5">
                  <div class="rounded border border-slate-200 overflow-hidden bg-white">
                    <img src="images/aircraft_1_mit_dassault.jpg" alt="1) MIT/Dassault" class="w-full h-24 object-cover">
                    <div class="px-2 py-1.5 text-xs font-medium text-slate-800 truncate">1. MIT / Dassault</div>
                  </div>
                  <div class="rounded border border-slate-200 overflow-hidden bg-white">
                    <img src="images/aircraft_2_northrop_grumman.jpg" alt="2) Northrop Grumman" class="w-full h-24 object-cover">
                    <div class="px-2 py-1.5 text-xs font-medium text-slate-800 truncate">2. Northrop G.</div>
                  </div>
                  <div class="rounded border border-slate-200 overflow-hidden bg-white">
                    <img src="images/aircraft_3_boeing_sugar.jpg" alt="3) Boeing" class="w-full h-24 object-cover">
                    <div class="px-2 py-1.5 text-xs font-medium text-slate-800 truncate">3. Boeing</div>
                  </div>
                </div>
              </div>

              <div class="lg:col-span-5 border border-slate-200 rounded-md p-4 bg-white flex items-center justify-between gap-4">
                <div class="space-y-1.5 min-w-0">
                  <div class="font-mono text-xs uppercase tracking-wider text-slate-500">GitHub Download</div>
                  <div class="text-sm font-semibold text-slate-900">Worksheet QR Code</div>
                  <p class="text-xs text-slate-600 leading-relaxed">
                    Scan to download the PDF worksheet directly.
                  </p>
                  <button type="button" onclick="openQrLightbox()" class="text-xs font-semibold text-[#c2410c] hover:text-[#9a3412] cursor-pointer pt-1">
                    Enlarge for projector &rarr;
                  </button>
                </div>
                <button type="button" onclick="openQrLightbox()" class="shrink-0 p-1.5 bg-white border border-slate-200 rounded hover:border-slate-400 transition-colors cursor-pointer" title="Click to enlarge QR code">
                  <img src="${SESSION_5_QR_PATH}" alt="QR Code to download Session 5 Worksheet PDF" class="w-24 h-24 block">
                </button>
              </div>
            </div>
          </div>
        `;
      }

      container.innerHTML = headerBlock + bodyBlock;
      renderSidebarMenu();
    }

    function goToPage(index) {
      if (index < 0 || index >= PAGES.length) return;
      currentIndex = index;
      renderCurrentPage();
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
          btn.className = 'role-tab-btn px-3 py-1.5 rounded-md text-xs font-semibold bg-[#ea580c] text-white cursor-pointer transition-colors';
        } else {
          btn.className = 'role-tab-btn px-3 py-1.5 rounded-md text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer transition-colors';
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
      const label = document.getElementById('deck-fs-label');
      if (label) {
        label.textContent = isFs ? 'Exit Fullscreen' : 'Fullscreen';
      }
    }

    document.addEventListener('DOMContentLoaded', () => {
      const closeBtn = document.getElementById('modal-close-btn');
      const backdrop = document.getElementById('resource-modal-backdrop');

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
      });

      renderCurrentPage();
    });

    window.goToPage = goToPage;
    window.openSession5Drawer = openSession5Drawer;
    window.closeModalDrawer = closeModalDrawer;
    window.switchRoleTab = switchRoleTab;
    window.toggleSpecComparison = toggleSpecComparison;
    window.openQrLightbox = openQrLightbox;
    window.closeQrLightbox = closeQrLightbox;
    window.toggleDeckFullScreen = toggleDeckFullScreen;
