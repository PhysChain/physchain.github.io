(function () {
  "use strict";

  const demosData = window.PHYSCHAIN_DEMOS || { real: [], robodojo: [], calvin: [] };

  // Optional asset resolver hook for standalone offline HTML bundling
  function resolveVideo(key) {
    return window.__PHYSCHAIN_RESOLVE_VIDEO__ ? window.__PHYSCHAIN_RESOLVE_VIDEO__(key) : key;
  }
  function resolveImage(key) {
    return window.__PHYSCHAIN_RESOLVE_IMAGE__ ? window.__PHYSCHAIN_RESOLVE_IMAGE__(key) : key;
  }

  // =========================================================================
  // 1. Full-Bleed Real-World Hero Video Play/Pause
  // =========================================================================
  const heroVid = document.getElementById("hero-stage-video");
  const heroToggle = document.getElementById("hero-toggle");

  if (heroVid) {
    // Only assign src if missing or when running in standalone offline Blob mode
    if (!heroVid.getAttribute("src") || window.__PHYSCHAIN_RESOLVE_VIDEO__) {
      heroVid.src = resolveVideo("assets/videos/real/real_house_assembly.mp4");
    }
    if (!heroVid.getAttribute("poster") || window.__PHYSCHAIN_RESOLVE_IMAGE__) {
      heroVid.poster = resolveImage("assets/posters/real_house_assembly.jpg");
    }
    heroVid.play().then(() => {
      if (heroToggle) {
        heroToggle.classList.remove("is-paused");
        heroToggle.setAttribute("aria-pressed", "false");
      }
    }).catch(() => {
      if (heroToggle) {
        heroToggle.classList.add("is-paused");
        heroToggle.setAttribute("aria-pressed", "true");
      }
    });
  }
  if (heroToggle && heroVid) {
    heroToggle.addEventListener("click", () => {
      if (heroVid.paused) {
        heroVid.play().catch(() => {});
        heroToggle.classList.remove("is-paused");
        heroToggle.setAttribute("aria-pressed", "false");
        heroToggle.setAttribute("aria-label", "Pause background video");
      } else {
        heroVid.pause();
        heroToggle.classList.add("is-paused");
        heroToggle.setAttribute("aria-pressed", "true");
        heroToggle.setAttribute("aria-label", "Play background video");
      }
    });
  }

  // =========================================================================
  // 2. Signature Interactive Widget: Side-by-Side Video Causal Inspector
  // =========================================================================
  const causalCases = {
    calvin: {
      domain: "CALVIN BENCHMARK · EPISODE #0262 (SLIDING-DOOR CLEARANCE)",
      aspectClass: "calvin-aspect",
      failTag: "Cycle 1 · Blocked",
      succTag: "Cycle 2 · 5/5 Complete",
      failVideo: "assets/videos/cases/calvin_fail.mp4",
      succVideo: "assets/videos/cases/calvin_succ.mp4",
      failPoster: "assets/posters/case_calvin_fail.jpg",
      succPoster: "assets/posters/case_calvin_succ.jpg",
      failCap: '<strong class="fail">Before PhysChain (Cycle 1):</strong> The partially open cabinet door (~4 cm gap) blocks the gripper; repeated oblique reach and tilt retries still collide with the door.',
      succCap: '<strong class="succ">With PhysChain (Cycle 2):</strong> PhysChain grasps the handle to widen the sliding door first, clearing the opening so the arm smoothly grasps and lifts the pink block.',
      context: '<strong>Object:</strong> pink block inside cabinet shelf &middot; <strong>Environment:</strong> lateral sliding door (~20 cm travel) &middot; <strong>Goal:</strong> lift block &gt;3 cm with gripper-only contact.',
      pairs: [
        { ok: false, text: 'Reach obliquely (8 cm) &rarr; Door blocks gripper.' },
        { ok: false, text: 'Back 0.5 cm, tilt 15°, retry &rarr; Gap still ~4 cm, too narrow.' },
        { ok: true, text: 'Slide door laterally to 7+ cm clearance &rarr; Block grasped &amp; lifted.' }
      ],
      rule: 'Ensure lateral cabinet opening width exceeds gripper width before entering the shelf to grasp.',
      chain: [
        'Slide cabinet door laterally until the gripper can pass cleanly',
        'Approach the pink block straight through the cleared opening',
        'Grasp and lift the block over 3 cm clear of the shelf'
      ]
    },
    pen: {
      domain: "ROBODOJO SIMULATION · FILL PEN HOLDER (PRECISION)",
      aspectClass: "",
      failTag: "Before RSI · Score 40/100",
      succTag: "With PhysChain · Score 100/100",
      failVideo: "assets/videos/cases/pen_fail.mp4",
      succVideo: "assets/videos/cases/pen_succ.mp4",
      failPoster: "assets/posters/case_pen_fail.jpg",
      succPoster: "assets/posters/case_pen_succ.jpg",
      failCap: '<strong class="fail">Before RSI (40/100):</strong> Off-center lowering clips the rim of the lightweight pen holder and leaves remaining pens uninserted.',
      succCap: '<strong class="succ">With PhysChain (100/100):</strong> Stabilizes the holder with one arm, aligns each pen shaft vertically above the mouth, lowers past the rim, and releases cleanly.',
      context: '<strong>Object:</strong> slender pens &amp; narrow-mouth cylindrical holder &middot; <strong>Environment:</strong> free-standing holder prone to tipping &middot; <strong>Goal:</strong> insert all pens upright.',
      pairs: [
        { ok: false, text: 'Lower pen diagonally near rim without bracing &rarr; Clips rim / fails insertion.' },
        { ok: true, text: 'Stabilize holder, center pen vertically above mouth, lower &amp; release &rarr; 100/100.' }
      ],
      rule: 'Stabilize the container body, align the slender object vertically above the opening centroid, and clear the rim before release.',
      chain: [
        'Keep the pen holder steady and lift each pen above rim height',
        'Center pen shaft vertically directly above the holder mouth',
        'Lower vertically into the opening and release without lateral contact'
      ]
    },
    mugs: {
      domain: "ROBODOJO SIMULATION · HANG MUGS ON RACK (LONG-HORIZON)",
      aspectClass: "",
      failTag: "Before RSI · Score 40/100",
      succTag: "With PhysChain · Score 100/100",
      failVideo: "assets/videos/cases/mugs_fail.mp4",
      succVideo: "assets/videos/cases/mugs_succ.mp4",
      failPoster: "assets/posters/case_mugs_fail.jpg",
      succPoster: "assets/posters/case_mugs_succ.jpg",
      failCap: '<strong class="fail">Before RSI (40/100):</strong> Mug handle misses the upward-angled peg or drops during premature release before hook engagement.',
      succCap: '<strong class="succ">With PhysChain (100/100):</strong> Orients the mug handle perpendicular to the peg axis, threads onto the hook with clearance, and verifies hang before opening the gripper.',
      context: '<strong>Object:</strong> ceramic mugs with side handles &amp; branched mug tree &middot; <strong>Environment:</strong> angled rack pegs requiring handle-loop alignment &middot; <strong>Goal:</strong> hang both mugs securely.',
      pairs: [
        { ok: false, text: 'Approach peg without rotating handle opening toward tip &rarr; Mug slips off.' },
        { ok: true, text: 'Orient handle loop to peg axis, slide past tip, settle &amp; release &rarr; Both hung (100/100).' }
      ],
      rule: 'Align the handle opening orthogonal to the hook axis and advance past the peg tip before releasing the mug body.',
      chain: [
        'Grasp mug body cleanly while keeping the handle loop unobstructed',
        'Rotate wrist so handle opening faces the rack peg axis',
        'Thread handle over peg tip, lower gently to seat, then release'
      ]
    },
    dolls: {
      domain: "ROBODOJO SIMULATION · SORT NESTING DOLLS BY SIZE (MEMORY)",
      aspectClass: "",
      failTag: "Before RSI · Score 0/100",
      succTag: "With PhysChain · Score 100/100",
      failVideo: "assets/videos/cases/dolls_fail.mp4",
      succVideo: "assets/videos/cases/dolls_succ.mp4",
      failPoster: "assets/posters/case_dolls_fail.jpg",
      succPoster: "assets/posters/case_dolls_succ.jpg",
      failCap: '<strong class="fail">Before RSI (0/100):</strong> Misjudges relative doll heights and knocks over neighboring dolls when placing out of size order.',
      succCap: '<strong class="succ">With PhysChain (100/100):</strong> Compares doll dimensions across viewpoints first, then sequences placements along the line with lateral spacing clearance.',
      context: '<strong>Object:</strong> four nesting dolls of graduated sizes &middot; <strong>Environment:</strong> linear tabletop ordering zone &middot; <strong>Goal:</strong> arrange dolls monotonically by size.',
      pairs: [
        { ok: false, text: 'Place dolls without comparing relative heights &amp; tight spacing &rarr; Wrong order / topples.' },
        { ok: true, text: 'Rank doll sizes first, lift high over neighbors, place sequentially &rarr; 100/100.' }
      ],
      rule: 'Establish global size ranking from visual context before grasping and maintain vertical clearance when sequencing upright objects.',
      chain: [
        'Rank all nesting dolls by height from overhead &amp; head observations',
        'Pick and place dolls strictly in ordered slot sequence',
        'Lift above adjacent doll heights during transit to prevent collisions'
      ]
    }
  };

  let curCaseKey = "calvin";

  const inspCaseBtns = document.querySelectorAll("#inspector-case-tabs button");
  const inspDomain = document.getElementById("insp-domain");
  const inspFailTag = document.getElementById("insp-fail-tag");
  const inspSuccTag = document.getElementById("insp-succ-tag");
  const inspFailBox = document.getElementById("insp-fail-box");
  const inspSuccBox = document.getElementById("insp-succ-box");
  const inspVidFail = document.getElementById("insp-vid-fail");
  const inspVidSucc = document.getElementById("insp-vid-succ");
  const inspCapFail = document.getElementById("insp-cap-fail");
  const inspCapSucc = document.getElementById("insp-cap-succ");
  const inspSyncBtn = document.getElementById("insp-sync-replay");
  const inspFlow = document.getElementById("insp-flow");

  let inspMediaLoaded = false;

  function loadInspectorVideos(shouldPlay = false) {
    const c = causalCases[curCaseKey];
    if (!c) return;
    inspMediaLoaded = true;
    [
      [inspVidFail, c.failVideo, c.failPoster],
      [inspVidSucc, c.succVideo, c.succPoster]
    ].forEach(([el, vid, pos]) => {
      if (!el) return;
      const targetSrc = resolveVideo(vid);
      if (el.dataset.loadedKey !== vid) {
        el.preload = "auto";
        el.poster = resolveImage(pos);
        el.src = targetSrc;
        el.dataset.loadedKey = vid;
      } else {
        try { el.currentTime = 0; } catch (_) {}
      }
      if (shouldPlay) el.play().catch(() => {});
    });
  }

  function renderInspector(shouldPlay = false) {
    const c = causalCases[curCaseKey];
    if (!c) return;
    inspCaseBtns.forEach((b) => b.classList.toggle("active", b.dataset.case === curCaseKey));
    if (inspDomain) inspDomain.textContent = c.domain;
    if (inspFailTag) inspFailTag.textContent = c.failTag;
    if (inspSuccTag) inspSuccTag.textContent = c.succTag;

    if (inspFailBox) inspFailBox.className = "compare-video-box " + (c.aspectClass || "");
    if (inspSuccBox) inspSuccBox.className = "compare-video-box " + (c.aspectClass || "");

    if (inspVidFail) inspVidFail.poster = resolveImage(c.failPoster);
    if (inspVidSucc) inspVidSucc.poster = resolveImage(c.succPoster);
    if (inspMediaLoaded || shouldPlay) {
      loadInspectorVideos(shouldPlay);
    }
    if (inspCapFail) inspCapFail.innerHTML = c.failCap;
    if (inspCapSucc) inspCapSucc.innerHTML = c.succCap;

    if (inspFlow) {
      inspFlow.innerHTML = `
        <div class="flow-box">
          <span class="flow-tag">1 · Shared Physical Context (C)</span>
          <p>${c.context}</p>
        </div>
        <div class="flow-box">
          <span class="flow-tag">2 · Compressed Action–Effect Pairs (P)</span>
          <ul class="ae-list">
            ${c.pairs
              .map(
                (p) =>
                  `<li><span class="ae-badge ${p.ok ? "succ" : "fail"}">${p.ok ? "SUCC" : "FAIL"}</span><span>${p.text}</span></li>`
              )
              .join("")}
          </ul>
        </div>
        <div class="flow-box rule-box">
          <span class="flow-tag">3 · Induced Physical Knowledge (K)</span>
          <p><strong>${c.rule}</strong></p>
        </div>
        <div class="flow-box chain-box">
          <span class="flow-tag">4 · Scene-Grounded Action Chain (A)</span>
          <ol class="chain-ol">
            ${c.chain.map((s) => `<li>${s}</li>`).join("")}
          </ol>
        </div>
      `;
    }
  }

  inspCaseBtns.forEach((b) => {
    b.addEventListener("click", () => {
      curCaseKey = b.dataset.case;
      renderInspector(true);
    });
  });
  if (inspSyncBtn) {
    inspSyncBtn.addEventListener("click", () => {
      loadInspectorVideos(true);
    });
  }
  renderInspector(false);

  const inspectorSection = document.getElementById("inspector");
  if (inspectorSection && "IntersectionObserver" in window) {
    const inspObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadInspectorVideos(true);
          } else if (inspMediaLoaded) {
            if (inspVidFail) inspVidFail.pause();
            if (inspVidSucc) inspVidSucc.pause();
          }
        });
      },
      { rootMargin: "200px 0px" }
    );
    inspObserver.observe(inspectorSection);
  } else {
    loadInspectorVideos(false);
  }

  // =========================================================================
  // 3. Method 4-Stage Interactive Stepper
  // =========================================================================
  const methodStages = [
    {
      title: "01 · Episode Compression",
      desc: "Every rollout episode is distilled into two compact, complementary structures: cross-task Physical Context (Object appearance/geometry, Environment constraints/clearances, Goal criteria) and task-specific Action–Effect (A–E) Pairs that pair each executed operation with its observed physical consequence and episode outcome.",
      formulaTitle: "Structured Records",
      formula: "C = Context(I, O) = (c_obj, c_env, c_goal)\nP = [(a_1, e_1), ..., (a_r, e_r)]\nR = (C, P)"
    },
    {
      title: "02 · Physical Knowledge Inspiration",
      desc: "During memory updates between RSI cycles, PhysChain runs two parallel reasoning streams: Context Reasoning retrieves relevant contexts, locates interactable regions Z, and infers physical preconditions H; Outcome Reasoning contrasts successful and failed A–E Pairs to extract causal evidence F. Synthesizing H and F yields refined knowledge ΔK.",
      formulaTitle: "Dual-Stream Induction",
      formula: "Z = Locate(C_rel)   →   H = Infer(Z, C_rel)\nF = Compare(P, y)\nΔK = Induce(H, F)   →   K ← Refine(K, ΔK)"
    },
    {
      title: "03 · Action Chain Execution",
      desc: "At rollout time, memory stays frozen. Given task instruction I and current visual observation o, PhysChain retrieves relevant physical knowledge K_rel and constructs an ordered textual Action Chain A where earlier actions explicitly establish the physical preconditions required by downstream grasps or placements.",
      formulaTitle: "Scene-Grounded Chain",
      formula: "K_rel = Retrieve(I, o, K)\nA = Construct(I, o, K_rel)\n  = [step_1 (precondition) → ... → step_m]"
    },
    {
      title: "04 · Knowledge Generalization",
      desc: "To transfer beyond source tasks and simulators, PhysChain analyzes successful A–E Pairs P_succ alongside their Physical Context C, stripping concrete object identities and absolute coordinates into functional roles, relative spatial relations, and applicability conditions K_gen.",
      formulaTitle: "Cross-Domain Abstraction",
      formula: "K_gen = Generalize(K, P_succ, C)\n\nCALVIN ↔ RoboDojo → Real Franka Arm"
    }
  ];

  const stepBtns = document.querySelectorAll("#method-stepper button");
  const stepDetail = document.getElementById("step-detail");

  function renderStage(idx) {
    const st = methodStages[idx];
    if (!st || !stepDetail) return;
    stepBtns.forEach((b, i) => b.classList.toggle("active", i === idx));
    stepDetail.innerHTML = `
      <div>
        <h3>${st.title}</h3>
        <p>${st.desc}</p>
      </div>
      <div class="formula-card">
        <small>${st.formulaTitle}</small>
        <div style="white-space:pre-wrap;">${st.formula}</div>
      </div>
    `;
  }
  stepBtns.forEach((b) => b.addEventListener("click", () => renderStage(Number(b.dataset.step))));
  renderStage(0);

  // =========================================================================
  // 4. Dark Studio Rollout Theater (Order: RoboDojo -> CALVIN -> Real World)
  // =========================================================================
  let theaterDomain = "robodojo";
  let theaterDim = "All";
  let theaterIndex = 0;
  let theaterActivated = false;

  const domainBtns = document.querySelectorAll("#theater-domain-tabs button");
  const dimWrap = document.getElementById("theater-dim-pills");
  const dimBtns = document.querySelectorAll("#theater-dim-pills button");
  const playlistEl = document.getElementById("theater-playlist");
  const sidebarTitle = document.getElementById("sidebar-title");

  const tVideo = document.getElementById("theater-video");
  const tBadge = document.getElementById("theater-badge");
  const tTitle = document.getElementById("theater-title");
  const tChain = document.getElementById("theater-chain");
  const tDesc = document.getElementById("theater-desc");
  const tCounter = document.getElementById("theater-counter");
  const tPrev = document.getElementById("theater-prev");
  const tNext = document.getElementById("theater-next");

  function getTheaterList() {
    const raw = demosData[theaterDomain] || [];
    if (theaterDomain === "robodojo" && theaterDim !== "All") {
      return raw.filter((d) => d.dimension === theaterDim);
    }
    return raw;
  }

  function renderTheater(autoplay = false) {
    const list = getTheaterList();
    if (!list.length) return;
    if (theaterIndex >= list.length) theaterIndex = 0;

    domainBtns.forEach((b) => b.classList.toggle("active", b.dataset.domain === theaterDomain));
    if (dimWrap) dimWrap.hidden = theaterDomain !== "robodojo";
    dimBtns.forEach((b) => b.classList.toggle("active", b.dataset.dim === theaterDim));

    const labels = {
      real: "Real-World Franka Episodes",
      robodojo: `RoboDojo Episodes (${list.length})`,
      calvin: `CALVIN 5/5 Chains (${list.length})`
    };
    if (sidebarTitle) sidebarTitle.textContent = labels[theaterDomain] || "Episodes";

    const item = list[theaterIndex];
    if (tVideo) {
      tVideo.poster = resolveImage(item.poster || "");
      if (theaterActivated || autoplay) {
        theaterActivated = true;
        if (tVideo.dataset.loadedKey !== item.video) {
          tVideo.preload = "auto";
          tVideo.src = resolveVideo(item.video);
          tVideo.dataset.loadedKey = item.video;
        } else {
          try { tVideo.currentTime = 0; } catch (_) {}
        }
        if (autoplay) tVideo.play().catch(() => {});
      }
    }
    if (tBadge) tBadge.textContent = item.badge || "";
    if (tTitle) tTitle.textContent = item.title;
    if (tDesc) tDesc.textContent = item.detail || "";
    if (tChain) {
      if (item.chain) {
        tChain.hidden = false;
        tChain.textContent = `5-Step Chain: ${item.chain}`;
      } else {
        tChain.hidden = true;
      }
    }
    if (tCounter) tCounter.textContent = `${theaterIndex + 1} / ${list.length}`;

    if (playlistEl) {
      playlistEl.innerHTML = "";
      list.forEach((ep, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "play-item" + (i === theaterIndex ? " active" : "");
        btn.innerHTML = `
          <span class="play-thumb"><img src="${resolveImage(ep.poster)}" alt="${ep.title}" loading="lazy"></span>
          <span class="play-info">
            <strong>${ep.title}</strong>
            <span>${ep.badge || ""}</span>
          </span>
        `;
        btn.addEventListener("click", () => {
          theaterIndex = i;
          renderTheater(true);
        });
        playlistEl.appendChild(btn);
      });
    }
  }

  domainBtns.forEach((b) => {
    b.addEventListener("click", () => {
      theaterDomain = b.dataset.domain;
      theaterDim = "All";
      theaterIndex = 0;
      renderTheater(true);
    });
  });
  dimBtns.forEach((b) => {
    b.addEventListener("click", () => {
      theaterDim = b.dataset.dim;
      theaterIndex = 0;
      renderTheater(true);
    });
  });
  if (tPrev) {
    tPrev.addEventListener("click", () => {
      const len = getTheaterList().length;
      if (!len) return;
      theaterIndex = (theaterIndex - 1 + len) % len;
      renderTheater(true);
    });
  }
  if (tNext) {
    tNext.addEventListener("click", () => {
      const len = getTheaterList().length;
      if (!len) return;
      theaterIndex = (theaterIndex + 1) % len;
      renderTheater(true);
    });
  }
  renderTheater(false);

  const theaterSection = document.getElementById("theater");
  if (theaterSection && "IntersectionObserver" in window) {
    const theaterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !theaterActivated) {
            theaterActivated = true;
            renderTheater(false);
          } else if (!entry.isIntersecting && tVideo && !tVideo.paused) {
            tVideo.pause();
          }
        });
      },
      { rootMargin: "250px 0px" }
    );
    theaterObserver.observe(theaterSection);
  } else {
    theaterActivated = true;
    renderTheater(false);
  }

  // =========================================================================
  // 4.5. Standalone Contact-Rich Wire Insertion 3-Camera + Fz Telemetry Studio
  // =========================================================================
  const wireData = window.PHYSCHAIN_WIRE_TELEMETRY;
  const wExt = document.getElementById("wire-vid-ext");
  const wWrist = document.getElementById("wire-vid-wrist");
  const wPhone = document.getElementById("wire-vid-phone");
  const wCanvas = document.getElementById("wire-scope-canvas");
  const wWrap = document.getElementById("wire-scope-wrap");
  const wFzVal = document.getElementById("wire-fz-val");
  const wClock = document.getElementById("wire-clock");
  const wPlayBtn = document.getElementById("wire-play-btn");
  const wSpeedBtns = document.querySelectorAll("#wire-speed-group button");
  const wEventsWrap = document.getElementById("wire-event-chips");
  const wStatusBanner = document.getElementById("wire-status-banner");
  const wStatusTag = document.getElementById("wire-status-tag");
  const wStatusText = document.getElementById("wire-status-text");

  if (wireData && wExt && wWrist && wPhone && wCanvas) {
    const wireVids = [wExt, wWrist, wPhone];
    const wireSources = [
      { el: wExt, vid: "assets/videos/wire/wire_external.mp4", pos: "assets/posters/wire_external.jpg" },
      { el: wWrist, vid: "assets/videos/wire/wire_wrist.mp4", pos: "assets/posters/wire_wrist.jpg" },
      { el: wPhone, vid: "assets/videos/wire/wire_phone.mp4", pos: "assets/posters/wire_phone.jpg" }
    ];
    let wireLoaded = false;
    wireSources.forEach((s) => {
      s.el.poster = resolveImage(s.pos);
    });
    function ensureWireLoaded() {
      if (wireLoaded) return;
      wireLoaded = true;
      wireSources.forEach((s) => {
        s.el.preload = "auto";
        s.el.src = resolveVideo(s.vid);
      });
    }

    const realDur = wireData.realDuration;
    const speedFactor = wireData.speedFactor || 4;
    const forcePts = wireData.force || [];
    const events = wireData.events || [];
    const minF = -3.4;
    const maxF = 4.2;

    function fmtClock(sec) {
      const s = Math.max(0, Math.floor(sec));
      const mm = String(Math.floor(s / 60)).padStart(2, "0");
      const ss = String(s % 60).padStart(2, "0");
      return `${mm}:${ss}`;
    }

    function forceAt(realT) {
      if (!forcePts.length) return 0;
      let lo = 0, hi = forcePts.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (forcePts[mid][0] < realT) lo = mid + 1;
        else hi = mid;
      }
      return forcePts[lo][1];
    }

    let wirePlaying = false;

    function setWirePlayUI(playing) {
      wirePlaying = playing;
      if (wPlayBtn) wPlayBtn.innerHTML = playing ? "&#10074;&#10074; Pause" : "&#9654; Play Sync";
    }

    function seekWire(realT, autoPlay = false) {
      ensureWireLoaded();
      const clampedReal = Math.max(0, Math.min(realDur - 0.1, realT));
      const vidT = clampedReal / speedFactor;
      wireVids.forEach((v) => {
        if (v.readyState >= 1) {
          try { v.currentTime = vidT; } catch (_) {}
        } else {
          v.addEventListener("loadedmetadata", () => {
            try { v.currentTime = vidT; } catch (_) {}
          }, { once: true });
        }
      });
      drawScope(clampedReal);
      if (autoPlay) {
        Promise.all(wireVids.map((v) => v.play().catch(() => {}))).then(() => setWirePlayUI(true));
      }
    }

    // Build event jump chips
    const chipEls = [];
    if (wEventsWrap) {
      events.forEach((ev, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "event-chip" + (ev.kind === "fail" ? " fail" : "");
        btn.textContent = ev.short;
        btn.addEventListener("click", () => {
          // Jump 3.5 real seconds before the contact dip so user sees descent -> valley -> verification
          seekWire(Math.max(0, ev.t - 3.5), true);
        });
        wEventsWrap.appendChild(btn);
        chipEls.push({ el: btn, ev });
      });
    }

    function drawScope(realT) {
      const rect = wWrap.getBoundingClientRect();
      if (rect.width < 10) return;
      const dpr = window.devicePixelRatio || 1;
      const W = Math.round(rect.width);
      const H = Math.round(rect.height);
      if (wCanvas.width !== W * dpr || wCanvas.height !== H * dpr) {
        wCanvas.width = W * dpr;
        wCanvas.height = H * dpr;
      }
      const ctx = wCanvas.getContext("2d");
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, W, H);

      const padL = 8, padR = 8, padT = 12, padB = 14;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;
      const xOf = (t) => padL + (t / realDur) * plotW;
      const yOf = (f) => padT + ((maxF - f) / (maxF - minF)) * plotH;

      // Subtle grid & 0 N line
      const y0 = yOf(0);
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(padL, y0);
      ctx.lineTo(W - padR, y0);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "rgba(155,168,185,0.65)";
      ctx.font = "10px ui-monospace, Menlo, monospace";
      ctx.fillText("0 N", padL + 4, y0 - 4);

      // Shade contact valleys (Fz < 0)
      ctx.fillStyle = "rgba(200, 75, 36, 0.14)";
      ctx.fillRect(padL, y0, plotW, H - padB - y0);

      // Draw Fz waveform
      if (forcePts.length > 1) {
        ctx.beginPath();
        for (let i = 0; i < forcePts.length; i++) {
          const x = xOf(forcePts[i][0]);
          const y = yOf(forcePts[i][1]);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "#62b0e8";
        ctx.lineWidth = 1.65;
        ctx.stroke();
      }

      // Draw event markers
      events.forEach((ev) => {
        const ex = xOf(ev.t);
        const ey = yOf(ev.force);
        ctx.strokeStyle = ev.kind === "fail" ? "rgba(239,100,87,0.5)" : "rgba(59,209,152,0.5)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ex, padT);
        ctx.lineTo(ex, H - padB);
        ctx.stroke();

        ctx.fillStyle = ev.kind === "fail" ? "#ef6457" : "#3bd198";
        ctx.beginPath();
        ctx.arc(ex, ey, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      // Playhead
      const px = xOf(realT);
      ctx.strokeStyle = "#f49b7d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, H);
      ctx.stroke();

      const curF = forceAt(realT);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(px, yOf(curF), 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Update numeric readout & active event note
      if (wFzVal) {
        const sign = curF >= 0 ? "+" : "";
        wFzVal.innerHTML = `${sign}${curF.toFixed(2)}<small>N (Fz)</small>`;
        wFzVal.classList.toggle("valley", curF < -0.5);
      }
      if (wClock) wClock.textContent = `${fmtClock(realT)} / ${fmtClock(realDur)}`;

      let activeEv = null;
      chipEls.forEach(({ el, ev }) => {
        const near = Math.abs(realT - ev.t) <= 6.0;
        el.classList.toggle("active", near);
        if (near) activeEv = ev;
      });
      if (wStatusBanner && wStatusTag && wStatusText) {
        if (activeEv) {
          wStatusBanner.classList.toggle("is-fail", activeEv.kind === "fail");
          wStatusTag.textContent = activeEv.label;
          wStatusText.textContent = activeEv.note;
        } else if (curF < -0.5) {
          wStatusBanner.classList.remove("is-fail");
          wStatusTag.textContent = "FORCE VALLEY DETECTED (Fz < 0)";
          wStatusText.textContent = "Downward insertion contact detected — triggering visual verification.";
        } else {
          wStatusBanner.classList.remove("is-fail");
          wStatusTag.textContent = "ACTION–EFFECT TELEMETRY";
          wStatusText.textContent = "Click any contact event pill or scrub the Fz curve to inspect misaligned recovery and all 3 seated insertions.";
        }
      }
    }

    if (wPlayBtn) {
      wPlayBtn.addEventListener("click", () => {
        if (wirePlaying) {
          wireVids.forEach((v) => v.pause());
          setWirePlayUI(false);
        } else {
          ensureWireLoaded();
          const masterT = wExt.currentTime || 0;
          [wWrist, wPhone].forEach((v) => {
            if (v.readyState >= 1 && Math.abs((v.currentTime || 0) - masterT) > 0.35) {
              try { v.currentTime = masterT; } catch (_) {}
            }
          });
          Promise.all(wireVids.map((v) => v.play().catch(() => {}))).then(() => setWirePlayUI(true));
        }
      });
    }

    wSpeedBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const rate = Number(btn.dataset.rate || 1);
        wSpeedBtns.forEach((b) => b.classList.toggle("active", b === btn));
        wireVids.forEach((v) => { v.playbackRate = rate; });
      });
    });

    // Click & drag scrubbing on oscilloscope
    let scrubbing = false;
    function scrubFromClientX(clientX) {
      const rect = wWrap.getBoundingClientRect();
      const frac = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      seekWire(frac * realDur, false);
    }
    wWrap.addEventListener("pointerdown", (e) => {
      scrubbing = true;
      wWrap.setPointerCapture(e.pointerId);
      scrubFromClientX(e.clientX);
    });
    wWrap.addEventListener("pointermove", (e) => {
      if (scrubbing) scrubFromClientX(e.clientX);
    });
    wWrap.addEventListener("pointerup", () => { scrubbing = false; });

    // Animation loop + throttled drift correction (only when readyState >= 3 and not seeking!)
    let lastDriftSync = 0;
    function tickWire(now) {
      const masterT = wExt.currentTime || 0;
      if (wirePlaying && wExt.readyState >= 3 && !wExt.seeking && now - lastDriftSync > 1500) {
        [wWrist, wPhone].forEach((v) => {
          if (v.readyState >= 3 && !v.seeking && Math.abs((v.currentTime || 0) - masterT) > 0.35) {
            try { v.currentTime = masterT; } catch (_) {}
          }
        });
        lastDriftSync = now;
      }
      drawScope(masterT * speedFactor);
      requestAnimationFrame(tickWire);
    }

    const wireSection = document.getElementById("wire-studio");
    if (wireSection && "IntersectionObserver" in window) {
      const wireObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              ensureWireLoaded();
            } else if (wirePlaying) {
              wireVids.forEach((v) => v.pause());
              setWirePlayUI(false);
            }
          });
        },
        { rootMargin: "250px 0px" }
      );
      wireObserver.observe(wireSection);
    }

    window.addEventListener("resize", () => drawScope((wExt.currentTime || 0) * speedFactor));
    requestAnimationFrame(tickWire);
  }

  // =========================================================================
  // 5. Visual Benchmark Explorer (Bar Chart <-> Exact Table)
  // =========================================================================
  const benchCharts = {
    robodojo: {
      title: "RoboDojo Benchmark — Overall Score (42 Tasks)",
      sub: "Higher is better · Max 100",
      max: 70,
      rows: [
        { name: "PhysChain (Ours)", type: "Agent", val: 61.73, fmt: "61.73", cls: "ours" },
        { name: "PhyAgentOS", type: "Agent", val: 55.43, fmt: "55.43", cls: "agent" },
        { name: "PyRUA-Lean", type: "Agent", val: 55.26, fmt: "55.26", cls: "agent" },
        { name: "WorldScape-R²SI", type: "WAM+Ag", val: 46.58, fmt: "46.58", cls: "" },
        { name: "EmbodiedEvo", type: "Agent", val: 45.08, fmt: "45.08", cls: "agent" },
        { name: "VPP2", type: "WAM", val: 39.26, fmt: "39.26", cls: "" },
        { name: "PhysicalRSI", type: "VLA+Ag", val: 36.27, fmt: "36.27", cls: "" },
        { name: "InternW0-Δ", type: "WAM", val: 30.77, fmt: "30.77", cls: "" },
        { name: "GPT-6 Astra", type: "Agent", val: 28.97, fmt: "28.97", cls: "agent" },
        { name: "GalaxeaVLA", type: "VLA", val: 20.23, fmt: "20.23", cls: "" },
        { name: "π0.5", type: "VLA", val: 11.44, fmt: "11.44", cls: "" }
      ]
    },
    calvin: {
      title: "CALVIN ABC→D — Mean Consecutive Chain Length (1,000 Chains)",
      sub: "Higher is better · Max 5.00",
      max: 5.0,
      rows: [
        { name: "PhysChain (Ours)", type: "π0.5+Ag", val: 4.79, fmt: "4.79", cls: "ours" },
        { name: "FLOWER", type: "VLA", val: 4.49, fmt: "4.49", cls: "" },
        { name: "PhyAgentOS", type: "π0.5+Ag", val: 4.48, fmt: "4.48", cls: "agent" },
        { name: "AtomicVLA*", type: "VLA", val: 4.27, fmt: "4.27", cls: "" },
        { name: "π0.5 (no RSI)", type: "VLA", val: 3.73, fmt: "3.73", cls: "" },
        { name: "GR-1", type: "VLA", val: 3.06, fmt: "3.06", cls: "" },
        { name: "DeeR-VLA", type: "VLA", val: 2.90, fmt: "2.90", cls: "" }
      ]
    },
    ablation: {
      title: "CALVIN Component Ablation — Mean Chain Length",
      sub: "Impact of removing each PhysChain module",
      max: 5.0,
      rows: [
        { name: "Full PhysChain", type: "Full", val: 4.79, fmt: "4.79", cls: "ours" },
        { name: "w/o Action Chain", type: "-0.21", val: 4.58, fmt: "4.58", cls: "agent" },
        { name: "w/o Physical Context", type: "-0.50", val: 4.29, fmt: "4.29", cls: "agent" },
        { name: "w/o Knowledge", type: "-0.58", val: 4.21, fmt: "4.21", cls: "" },
        { name: "w/o A–E Pairs", type: "-0.74", val: 4.05, fmt: "4.05", cls: "" },
        { name: "π0.5 (no RSI)", type: "-1.06", val: 3.73, fmt: "3.73", cls: "" }
      ]
    },
    real: {
      title: "Real-World Franka Four-Layer House Assembly (50 Trials / Cycle)",
      sub: "Mean consecutively stacked layers · Max 4.0",
      max: 4.0,
      rows: [
        { name: "PhysChain + Sim Knowledge (Cycle 4)", type: "Adapted", val: 3.1, fmt: "3.1 / 4", cls: "ours" },
        { name: "PhysChain (No Transfer, Cycle 4)", type: "Adapted", val: 3.0, fmt: "3.0 / 4", cls: "agent" },
        { name: "PhysChain + Sim Knowledge (Cycle 0)", type: "Zero-Shot", val: 2.5, fmt: "2.5 / 4", cls: "ours" },
        { name: "PhyAgentOS + Sim Memory (Cycle 0)", type: "Zero-Shot", val: 1.6, fmt: "1.6 / 4", cls: "" },
        { name: "Astra-only Baseline (Cycle 0)", type: "No Update", val: 1.2, fmt: "1.2 / 4", cls: "" }
      ]
    }
  };

  let activeBench = "robodojo";
  let activeView = "chart";

  const benchBtns = document.querySelectorAll("#bench-tabs button");
  const viewBtns = document.querySelectorAll("#bench-view-switch button");
  const chartView = document.getElementById("bench-chart-view");
  const tableView = document.getElementById("bench-table-view");
  const chartTitle = document.getElementById("chart-title");
  const chartSub = document.getElementById("chart-sub");
  const chartBars = document.getElementById("chart-bars");

  function renderBench() {
    benchBtns.forEach((b) => b.classList.toggle("active", b.dataset.bench === activeBench));
    viewBtns.forEach((b) => b.classList.toggle("active", b.dataset.view === activeView));

    if (chartView) chartView.hidden = activeView !== "chart";
    if (tableView) tableView.hidden = activeView !== "table";

    ["robodojo", "calvin", "ablation", "real"].forEach((k) => {
      const el = document.getElementById("table-" + k);
      if (el) el.hidden = k !== activeBench;
    });

    const data = benchCharts[activeBench];
    if (data && chartBars) {
      if (chartTitle) chartTitle.textContent = data.title;
      if (chartSub) chartSub.textContent = data.sub;
      chartBars.innerHTML = data.rows
        .map((r) => {
          const pct = Math.max(4, Math.min(100, (r.val / data.max) * 100));
          return `
            <div class="bar-row ${r.cls}">
              <div class="bar-label"><span>${r.name}</span><span class="bar-type">${r.type}</span></div>
              <div class="bar-track"><div class="bar-fill" style="width:${pct.toFixed(1)}%"></div></div>
              <div class="bar-val">${r.fmt}</div>
            </div>
          `;
        })
        .join("");
    }
  }

  benchBtns.forEach((b) => {
    b.addEventListener("click", () => {
      activeBench = b.dataset.bench;
      renderBench();
    });
  });
  viewBtns.forEach((b) => {
    b.addEventListener("click", () => {
      activeView = b.dataset.view;
      renderBench();
    });
  });
  renderBench();

  // =========================================================================
  // 6. Copy BibTeX
  // =========================================================================
  const copyBtn = document.getElementById("copy-bibtex");
  const bibtexEl = document.getElementById("bibtex-code");
  if (copyBtn && bibtexEl) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bibtexEl.textContent.trim());
        copyBtn.classList.add("copied");
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.classList.remove("copied");
          copyBtn.textContent = "Copy BibTeX";
        }, 2000);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(bibtexEl);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  }
})();
