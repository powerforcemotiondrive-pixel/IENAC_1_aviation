    function renderVocabRows(items) {
      return items.map(([term, def]) => `
        <tr class="border-b border-slate-100 last:border-b-0">
          <td class="py-1.5 px-3 font-bold text-slate-900 w-1/3 align-top bg-slate-50/70">${term}</td>
          <td class="py-1.5 px-3 text-slate-700 align-top">${def}</td>
        </tr>
      `).join('');
    }

    function renderNasaObjectivesBox(compact = false) {
      return `
        <div class="p-4 rounded-xl bg-orange-50/70 border border-orange-200 space-y-2">
          <h4 class="text-xs font-black uppercase tracking-wider text-orange-800">NASA's Objectives &amp; 2035 Decision Criteria</h4>
          <ol class="list-decimal pl-5 text-xs sm:text-sm text-slate-800 space-y-1.5">
            <li><strong>Make a "greener" aircraft</strong> — reach specific targets for reducing pollution and congestion:
              <ul class="list-disc pl-5 mt-1 space-y-1 text-xs text-slate-700">
                <li><strong>Noise reduction:</strong> 71 decibels less than today's ICAO standards <em>(Goal: reduce noise pollution for people who live near airports)</em></li>
                <li><strong>Nitrogen Dioxide (NO₂) emissions:</strong> 75% less than today's ICAO standards <em>(Goal: improve air quality around airports)</em></li>
                <li><strong>Fuel burn target:</strong> 70% less than today's A320/B737 <em>(Goal: reduce greenhouse gases and the cost of air travel)</em></li>
                <li><strong>Traffic optimization:</strong> Must be able to take off and land on a 5,000-foot runway, to allow more use of small to medium-sized airports <em>(Goal: reduce air traffic congestion and delays)</em></li>
              </ul>
            </li>
            <li><strong>Encourage the development of new aviation technologies.</strong></li>
            <li><strong>Minimize the risk of delay</strong> in getting the technologies flight-ready by 2035, which is also necessary for NASA's budget.</li>
          </ol>
          ${compact ? '<p class="text-xs text-slate-600 italic pt-1">You know that no aircraft will do all of these things, so focus on your design\'s strengths and hope for the best!</p>' : ''}
        </div>
      `;
    }

    function renderSession5LessonHtml() {
      return `
        <div class="space-y-5">
          <!-- Top Action Bar -->
          <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-white border border-slate-200 rounded-xl shadow-2xs">
            <div>
              <div class="text-[10.5px] font-mono font-bold uppercase tracking-wider text-orange-600">Session 5 • Class Simulation</div>
              <h3 class="text-base sm:text-lg font-black text-slate-900">Future Aircraft Design Simulation (NASA 2035)</h3>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="openQrLightbox()" class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-all cursor-pointer">
                <span>Show QR Code</span>
              </button>
              <a href="${SESSION_5_PDF_PATH}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 border border-blue-700 shadow-xs transition-all cursor-pointer shrink-0">
                <span>Lesson Worksheet (PDF)</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>

          <!-- 3-Aircraft Concept Gallery -->
          <div class="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-2xs">
            <div class="flex items-center justify-between">
              <h4 class="text-xs font-black uppercase tracking-wider text-slate-600">Concept Aircraft Gallery</h4>
              <span class="text-[11px] text-slate-500">Click a team tab below to view its briefing</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button type="button" onclick="switchRoleTab('team1')" class="text-left rounded-xl border border-slate-200 overflow-hidden bg-slate-50 hover:border-orange-400 transition-all cursor-pointer group">
                <img src="images/aircraft_1_mit_dassault.jpg" alt="1) MIT / Dassault Double Bubble" class="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300">
                <div class="p-2.5 border-t border-slate-200 bg-white">
                  <div class="text-xs font-black text-slate-900">1) MIT / Dassault</div>
                  <div class="text-[11px] text-slate-500">Double-bubble D-series</div>
                </div>
              </button>
              <button type="button" onclick="switchRoleTab('team2')" class="text-left rounded-xl border border-slate-200 overflow-hidden bg-slate-50 hover:border-orange-400 transition-all cursor-pointer group">
                <img src="images/aircraft_2_northrop_grumman.jpg" alt="2) Northrop Grumman SELECT" class="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300">
                <div class="p-2.5 border-t border-slate-200 bg-white">
                  <div class="text-xs font-black text-slate-900">2) Northrop Grumman</div>
                  <div class="text-[11px] text-slate-500">NG Silent Bird (SELECT)</div>
                </div>
              </button>
              <button type="button" onclick="switchRoleTab('team3')" class="text-left rounded-xl border border-slate-200 overflow-hidden bg-slate-50 hover:border-orange-400 transition-all cursor-pointer group">
                <img src="images/aircraft_3_boeing_sugar.jpg" alt="3) Boeing SUGAR Volt" class="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300">
                <div class="p-2.5 border-t border-slate-200 bg-white">
                  <div class="text-xs font-black text-slate-900">3) Boeing</div>
                  <div class="text-[11px] text-slate-500">SUGAR Volt Hybrid</div>
                </div>
              </button>
            </div>
          </div>

          <!-- Role Switcher Tabs -->
          <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
            <div class="bg-slate-900 px-3 py-2.5 flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Simulation Role Sheets">
              <button type="button" data-role="nasa" onclick="switchRoleTab('nasa')" class="role-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-[#ea580c] text-white cursor-pointer transition-all">NASA Team</button>
              <button type="button" data-role="team1" onclick="switchRoleTab('team1')" class="role-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer transition-all">Team 1: MIT / Dassault</button>
              <button type="button" data-role="team2" onclick="switchRoleTab('team2')" class="role-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer transition-all">Team 2: Northrop-Grumman</button>
              <button type="button" data-role="team3" onclick="switchRoleTab('team3')" class="role-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer transition-all">Team 3: Boeing SUGAR Volt</button>
            </div>

            <!-- NASA TEAM PANE -->
            <div id="role-pane-nasa" class="role-pane p-4 sm:p-5 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                <h4 class="text-base font-black text-slate-900">NASA Team — Selection Panel</h4>
                <span class="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">Prep: 10–15 minutes</span>
              </div>

              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-1.5">
                <p><strong>Your role:</strong> Choose one of the aircraft designs. In evaluating the teams' designs, you will have to try to reconcile different considerations.</p>
                <p><strong>During preparation:</strong> Carefully read the decision criteria and meeting agenda below, and decide who among your team will lead the different parts of the meeting (ask questions, lead the meeting, and maintain order).</p>
              </div>

              <div>
                <h5 class="text-xs font-black uppercase tracking-wider text-slate-600 mb-2">Vocabulary</h5>
                <div class="border border-slate-200 rounded-xl overflow-hidden text-xs">
                  <table class="w-full border-collapse">
                    <tbody>
                      ${renderVocabRows([
                        ["design", "detailed plan for the construction of an aircraft"],
                        ["to reach / to achieve a goal", "to succeed in doing something that you set as an objective"],
                        ["a delay", "something that makes a flight or a project late"],
                        ["NO2 (Nitrogen dioxide)", "gas produced by aircraft and automobile engines"],
                        ["requirements", "list of specifications or performance characteristics"],
                        ["target", "<em>cible</em> — can be for a gun or missile; here a specific performance result — environmental target"]
                      ])}
                    </tbody>
                  </table>
                </div>
              </div>

              ${renderNasaObjectivesBox(false)}

              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                <p class="font-bold text-slate-900">Make sure you ask the teams what their target dates are for ground and flight testing (safe to fly by 2035).</p>
                <p>No single aircraft will have all these characteristics, so you will have to decide which of the three criteria (1 — environmental protection; 2 — development of new technologies; 3 — limiting risk of delays and thus cost) is most important to you.</p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                  <h5 class="text-xs font-black uppercase tracking-wider text-slate-700">Agenda for the Meeting</h5>
                  <ol class="list-[upper-roman] pl-5 text-xs text-slate-700 space-y-1.5">
                    <li>Introduce yourselves and the three teams, explain the purpose of the meeting and how it will be conducted, including the rules.</li>
                    <li>Each team has <strong>two to three minutes</strong> to present its design. You may ask questions during this stage, but there is no interaction between the teams at this point.</li>
                    <li><strong>Discussion:</strong> Each team gives more arguments and explains why their design is superior. You may ask questions of any team; teams may respond to each other.</li>
                    <li><strong>Final arguments:</strong> Each team delivers a final statement summing up its best arguments.</li>
                    <li><strong>Conclusion:</strong> Announce which project you have decided to fund and why.</li>
                  </ol>
                </div>
                <div class="p-4 rounded-xl border border-orange-200 bg-orange-50/50 space-y-2">
                  <h5 class="text-xs font-black uppercase tracking-wider text-orange-800">Meeting Rules</h5>
                  <ol class="list-decimal pl-5 text-xs text-slate-800 space-y-1.5">
                    <li>Design team members <strong>cannot interrupt each other</strong>.</li>
                    <li>Design team members <strong>must ask permission from NASA</strong> to speak or ask a question.</li>
                  </ol>
                </div>
              </div>
            </div>

            <!-- TEAM 1 PANE -->
            <div id="role-pane-team1" class="role-pane p-4 sm:p-5 space-y-4 hidden">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                <h4 class="text-base font-black text-slate-900">Team 1: Dassault &amp; MIT "Double Bubble" Design</h4>
                <span class="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">Prep: 15–20 min • Pitch: 2 min</span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div class="md:col-span-2 space-y-3">
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                    <p><strong>During preparation (15–20 minutes):</strong></p>
                    <ul class="list-disc pl-5 space-y-1">
                      <li>Read about NASA's requirements and objectives and your design. Talk with your partner to make sure you both understand everything.</li>
                      <li>Prepare a <strong>2-minute presentation</strong> of your design. Prepare to answer questions and explain why NASA should choose your design.</li>
                    </ul>
                  </div>

                  <div class="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2">
                    <h5 class="text-xs font-black uppercase tracking-wider text-slate-700">Design &amp; Technologies</h5>
                    <ul class="list-disc pl-5 text-xs text-slate-700 space-y-1.5">
                      <li><strong>Three engines positioned on the tail:</strong> take in slower-moving air present in the wake of the fuselage, giving the same thrust as wing-mounted engines while using less fuel.</li>
                      <li><strong>Extra-wide fuselage:</strong> resembles two cylinders placed side-by-side, allowing <strong>two aisles</strong> in the cabin for faster boarding and disembarking. Less time at the gate saves time and fuel: the aircraft can fly more slowly and burn less fuel without changing total travel time.</li>
                    </ul>
                  </div>

                  <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                    <strong>Testing calendar:</strong> Prototype aircraft estimated ready for <strong>ground tests in 2025</strong>.
                  </div>
                </div>

                <div class="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                  <img src="images/aircraft_1_mit_dassault.jpg" alt="Double-bubble D-series" class="w-full h-36 object-cover">
                  <div class="p-3 space-y-1.5 text-xs bg-white border-t border-slate-200">
                    <div class="font-black text-slate-900">Double-bubble D-series</div>
                    <div><strong>Noise reduction:</strong> 60 dB</div>
                    <div><strong>Nitrogen Oxide:</strong> 85% reduction</div>
                    <div><strong>Fuel Burn:</strong> 75% reduction</div>
                    <div><strong>Field length:</strong> 5,000 feet</div>
                  </div>
                </div>
              </div>

              <div>
                <h5 class="text-xs font-black uppercase tracking-wider text-slate-600 mb-2">Vocabulary</h5>
                <div class="border border-slate-200 rounded-xl overflow-hidden text-xs">
                  <table class="w-full border-collapse">
                    <tbody>
                      ${renderVocabRows([
                        ["design", "detailed plan for the construction of an aircraft"],
                        ["to reach / to achieve a goal", "to succeed in doing something that you set as an objective"],
                        ["a delay", "something that makes a flight late"],
                        ["Greenhouse gases", "Gases like CO₂ that cause global warming"],
                        ["NO2 (Nitrogen dioxide)", "gas produced by aircraft and automobile engines"],
                        ["requirements", "list of specifications or performance characteristics"],
                        ["target", "<em>cible</em> — can be for a gun or missile; here a specific performance result — environmental target"],
                        ["aisle (pron.)", "corridor in an aircraft cabin where people can walk"],
                        ["thrust", "force provided by the engine, which pushes the aircraft forward"],
                        ["To take in", "The front of a jet engine <em>takes in</em> air"]
                      ])}
                    </tbody>
                  </table>
                </div>
              </div>

              ${renderNasaObjectivesBox(true)}
            </div>

            <!-- TEAM 2 PANE -->
            <div id="role-pane-team2" class="role-pane p-4 sm:p-5 space-y-4 hidden">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                <h4 class="text-base font-black text-slate-900">Team 2: Northrop-Grumman SELECT Design</h4>
                <span class="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">Prep: 15–20 min • Pitch: 2 min</span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div class="md:col-span-2 space-y-3">
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                    <p><strong>During preparation (15–20 minutes):</strong></p>
                    <ul class="list-disc pl-5 space-y-1">
                      <li>Read about NASA's requirements and objectives and your design. Talk with your partner to make sure you both understand everything.</li>
                      <li>Prepare a <strong>2-minute presentation</strong> of your design. Prepare to answer questions and explain why NASA should choose your design.</li>
                    </ul>
                  </div>

                  <div class="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2">
                    <h5 class="text-xs font-black uppercase tracking-wider text-slate-700">Technologies</h5>
                    <ul class="list-disc pl-5 text-xs text-slate-700 space-y-1.5">
                      <li><strong>Ultra-efficient engine compressor:</strong> needs less air, reducing noise and fuel burn; 3× quieter and more efficient than a current 737 engine. Future versions could use <strong>100% biofuel</strong>.</li>
                      <li><strong>Ultra-smooth wing surface:</strong> made with advanced materials, greatly reduces drag (thus noise and fuel burn).</li>
                      <li><strong>Advanced materials inside engine:</strong> used to construct the inside surface of the engine — reduces noise.</li>
                      <li><strong>Landing gear fairing:</strong> plate covering the front of the landing gear, making it more aerodynamic and reducing noise and fuel burn on takeoff and landing when gear is down.</li>
                    </ul>
                  </div>

                  <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                    <strong>Testing schedule:</strong> Ready for <strong>flight-testing in near-operational conditions by 2030</strong>. Pushes existing technologies further, so technology will be ready quickly.
                  </div>
                </div>

                <div class="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                  <img src="images/aircraft_2_northrop_grumman.jpg" alt="NG silent bird" class="w-full h-36 object-cover">
                  <div class="p-3 space-y-1.5 text-xs bg-white border-t border-slate-200">
                    <div class="font-black text-slate-900">NG Silent Bird</div>
                    <div><strong>Noise reduction:</strong> 70 dB</div>
                    <div><strong>Nitrogen Oxide:</strong> 75% reduction</div>
                    <div><strong>Fuel Burn:</strong> 64% reduction</div>
                    <div><strong>Field length:</strong> 5,000 feet</div>
                  </div>
                </div>
              </div>

              <div>
                <h5 class="text-xs font-black uppercase tracking-wider text-slate-600 mb-2">Vocabulary</h5>
                <div class="border border-slate-200 rounded-xl overflow-hidden text-xs">
                  <table class="w-full border-collapse">
                    <tbody>
                      ${renderVocabRows([
                        ["design", "detailed plan for the construction of an aircraft"],
                        ["to reach / to achieve a goal", "to succeed in doing something that you set as an objective"],
                        ["a delay", "something that makes a flight late"],
                        ["Greenhouse gases", "Gases like CO₂ that cause global warming"],
                        ["NO2 (Nitrogen dioxide)", "gas produced by aircraft and automobile engines"],
                        ["requirements", "list of specifications or performance characteristics"],
                        ["target", "<em>cible</em> — can be for a gun or missile; here a specific performance result — environmental target"],
                        ["drag", "force that slows an aircraft in flight — caused by air resistance"],
                        ["gear (pron.)", "landing gear (pronunciation check)"],
                        ["compressor", "main component of a jet engine"],
                        ["biofuel", "Fuel produced from natural material, usually plants. Pollutes less than kerosene"]
                      ])}
                    </tbody>
                  </table>
                </div>
              </div>

              ${renderNasaObjectivesBox(true)}
            </div>

            <!-- TEAM 3 PANE -->
            <div id="role-pane-team3" class="role-pane p-4 sm:p-5 space-y-4 hidden">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                <h4 class="text-base font-black text-slate-900">Team 3: Boeing SUGAR Volt Design</h4>
                <span class="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">Prep: 10–15 min • Pitch: 2 min</span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div class="md:col-span-2 space-y-3">
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                    <p><strong>During preparation (10–15 minutes):</strong></p>
                    <ul class="list-disc pl-5 space-y-1">
                      <li>Read about NASA's requirements and objectives and your design. Talk with your partner to make sure you both understand everything.</li>
                      <li>Prepare a <strong>2-minute presentation</strong> of your design. Prepare to answer questions and explain why NASA should choose your design.</li>
                    </ul>
                  </div>

                  <div class="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2">
                    <h5 class="text-xs font-black uppercase tracking-wider text-slate-700">Principal Means of Reaching Targets</h5>
                    <ul class="list-disc pl-5 text-xs text-slate-700 space-y-1.5">
                      <li><strong>Hybrid engine system (4 engines):</strong> Two electric engines used for the majority of the flight (batteries charged at the airport before flight) + two traditional jet engines for take-off and landing.</li>
                      <li><strong>Longer wingspan, narrower wings:</strong> provide more lift and reduce fuel burn.</li>
                      <li><strong>Folding wings:</strong> wings fold to fit today's airport taxiways, stands, and terminals.</li>
                    </ul>
                  </div>

                  <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                    <div><strong>Possible problem with electric power:</strong> Electric aircraft engines would need very light and powerful batteries, expected to exist by 2030.</div>
                    <div><strong>Test calendar:</strong> Design estimated ready for <strong>ground tests by 2025</strong>.</div>
                  </div>
                </div>

                <div class="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                  <img src="images/aircraft_3_boeing_sugar.jpg" alt="Boeing SUGAR Volt" class="w-full h-36 object-cover">
                  <div class="p-3 space-y-1.5 text-xs bg-white border-t border-slate-200">
                    <div class="font-black text-slate-900">Boeing SUGAR Volt</div>
                    <div><strong>Noise reduction:</strong> 40 dB</div>
                    <div><strong>Nitrogen Oxide:</strong> 81% reduction</div>
                    <div><strong>Fuel Burn:</strong> 90% reduction</div>
                    <div><strong>Field length:</strong> 5,200 feet</div>
                  </div>
                </div>
              </div>

              <div>
                <h5 class="text-xs font-black uppercase tracking-wider text-slate-600 mb-2">Vocabulary</h5>
                <div class="border border-slate-200 rounded-xl overflow-hidden text-xs">
                  <table class="w-full border-collapse">
                    <tbody>
                      ${renderVocabRows([
                        ["design", "detailed plan for the construction of an aircraft"],
                        ["to reach / to achieve a goal", "to succeed in doing something that you set as an objective"],
                        ["a delay", "something that makes a flight late"],
                        ["Greenhouse gases", "Gases like CO₂ that cause global warming"],
                        ["NO2 (Nitrogen dioxide)", "gas produced by aircraft and automobile engines"],
                        ["requirements", "list of specifications or performance characteristics"],
                        ["target", "<em>cible</em> — can be for a gun or missile; here a specific performance result — environmental target"],
                        ["wingspan", "distance between wingtips"],
                        ["wingtip", "extremity of the wing"],
                        ["power", "type of energy used to turn an engine — electricity, liquid fuel, etc."],
                        ["hybrid (pron.)", "using two different power sources (pronunciation check)"]
                      ])}
                    </tbody>
                  </table>
                </div>
              </div>

              ${renderNasaObjectivesBox(true)}
            </div>
          </div>

          <!-- Revealable Comparison Matrix for Debrief -->
          <div class="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-2xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 class="text-xs font-black uppercase tracking-wider text-slate-700">NASA Decision Debrief — Specs Comparison</h4>
                <p class="text-[11px] text-slate-500">Reveal after presentations to compare all three proposals against NASA's 2035 targets.</p>
              </div>
              <button type="button" onclick="toggleSpecComparison()" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white cursor-pointer transition-all">
                Toggle Comparison Matrix
              </button>
            </div>
            <div id="s5-comparison-matrix" class="hidden overflow-x-auto">
              <table class="w-full text-xs border-collapse border border-slate-200">
                <thead>
                  <tr class="bg-slate-900 text-white">
                    <th class="p-2 text-left border border-slate-700">Criterion</th>
                    <th class="p-2 text-left border border-slate-700">NASA Target</th>
                    <th class="p-2 text-left border border-slate-700">1) MIT / Dassault</th>
                    <th class="p-2 text-left border border-slate-700">2) Northrop-Grumman</th>
                    <th class="p-2 text-left border border-slate-700">3) Boeing SUGAR Volt</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="border-b border-slate-200">
                    <td class="p-2 font-bold bg-slate-50">Noise Reduction</td>
                    <td class="p-2 font-semibold">71 dB</td>
                    <td class="p-2">60 dB</td>
                    <td class="p-2 text-emerald-700 font-semibold">70 dB</td>
                    <td class="p-2">40 dB</td>
                  </tr>
                  <tr class="border-b border-slate-200">
                    <td class="p-2 font-bold bg-slate-50">NO₂ Reduction</td>
                    <td class="p-2 font-semibold">75%</td>
                    <td class="p-2 text-emerald-700 font-semibold">85%</td>
                    <td class="p-2 text-emerald-700 font-semibold">75%</td>
                    <td class="p-2 text-emerald-700 font-semibold">81%</td>
                  </tr>
                  <tr class="border-b border-slate-200">
                    <td class="p-2 font-bold bg-slate-50">Fuel Burn Reduction</td>
                    <td class="p-2 font-semibold">70%</td>
                    <td class="p-2 text-emerald-700 font-semibold">75%</td>
                    <td class="p-2">64%</td>
                    <td class="p-2 text-emerald-700 font-semibold">90%</td>
                  </tr>
                  <tr class="border-b border-slate-200">
                    <td class="p-2 font-bold bg-slate-50">Runway / Field Length</td>
                    <td class="p-2 font-semibold">5,000 ft</td>
                    <td class="p-2 text-emerald-700 font-semibold">5,000 ft</td>
                    <td class="p-2 text-emerald-700 font-semibold">5,000 ft</td>
                    <td class="p-2">5,200 ft</td>
                  </tr>
                  <tr>
                    <td class="p-2 font-bold bg-slate-50">Testing Timeline</td>
                    <td class="p-2 font-semibold">Flight-ready 2035</td>
                    <td class="p-2">Ground tests 2025</td>
                    <td class="p-2">Flight tests 2030</td>
                    <td class="p-2">Ground tests 2025 (2030 batteries)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }
