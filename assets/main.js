/* ==========================================================================
   Gyeongdeok Kim — Interactive Behaviors
   Restrained, accessible, zero-dependency progressive enhancement
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  /* ------------------------------------------------------------------------
     1. Toast Feedback (accessible aria-live status)
     ------------------------------------------------------------------------ */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function copyToClipboard(text, successMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast(successMessage);
        })
        .catch(function () {
          fallbackCopy(text, successMessage);
        });
    } else {
      fallbackCopy(text, successMessage);
    }
  }

  function fallbackCopy(text, successMessage) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast(successMessage);
    } catch (err) {
      showToast("Could not copy automatically.");
    }
    document.body.removeChild(area);
  }

  /* ------------------------------------------------------------------------
     2. Day / Night Theme Toggle
     ------------------------------------------------------------------------ */
  var themeToggle = document.getElementById("theme-toggle");
  var themeLabel = document.getElementById("theme-label");

  function getUiStrings() {
    if (window.GK_I18N && typeof window.GK_I18N.ui === "function") {
      return window.GK_I18N.ui();
    }
    return {
      themeDay: "Day mode",
      themeNight: "Night mode",
      themeToNightAria: "Switch to night mode",
      themeToDayAria: "Switch to day mode",
      more: "More",
      less: "Less",
      emailCopied: "Email copied: ",
      bibtexCopied: "BibTeX citation copied to clipboard",
      videoFallback: "Demo Video",
      filterCount: function (v, t) {
        return v + " of " + t + " papers";
      }
    };
  }

  function applyTheme(theme) {
    var ui = getUiStrings();
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? ui.themeToDayAria : ui.themeToNightAria
      );
      themeToggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
    if (themeLabel) {
      themeLabel.textContent = theme === "dark" ? ui.themeNight : ui.themeDay;
    }
  }

  var savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("gk-theme");
  } catch (e) {
    savedTheme = null;
  }

  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else {
    applyTheme("light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "dark"
          : "light";
      var next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        window.localStorage.setItem("gk-theme", next);
      } catch (e) {
        /* ignore storage restrictions */
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  var menuToggle = document.getElementById("menu-toggle");
  var navEl = document.getElementById("primary-nav");

  if (menuToggle && navEl) {
    menuToggle.addEventListener("click", function () {
      var isOpen = navEl.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navEl.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navEl.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navEl.classList.contains("is-open")) {
        navEl.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Expandable Snapshot Cards (More / Less)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-expand-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-expand-target");
      var list = document.getElementById(targetId);
      if (!list) return;
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var nextState = !expanded;
      list.querySelectorAll(".is-extra").forEach(function (item) {
        item.hidden = !nextState;
      });
      btn.setAttribute("aria-expanded", nextState ? "true" : "false");
      var ui = getUiStrings();
      btn.textContent = nextState ? ui.less : ui.more;
    });
  });

  function refreshExpandButtons() {
    var ui = getUiStrings();
    document.querySelectorAll("[data-expand-target]").forEach(function (btn) {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.textContent = expanded ? ui.less : ui.more;
    });
  }

  /* ------------------------------------------------------------------------
     5. Copy Email & Copy BibTeX Buttons
     ------------------------------------------------------------------------ */
  var copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      var addr = copyEmailBtn.getAttribute("data-email") || "kimkunduk@gm.gist.ac.kr";
      copyToClipboard(addr, getUiStrings().emailCopied + addr);
    });
  }

  var BIBTEX = {
    "pub-goalball":
      "@article{kim2026goalball,\n  title={Understanding Goalball Training Across Roles and Team Contexts: Practices, Perceptions, Challenges, and Technological Opportunities},\n  author={Kim, Gyeongdeok and Jang, Junhyuk and Kim, Donghyeon and Park, Billy and Park, Gunhyuk},\n  journal={arXiv preprint arXiv:2610.19160},\n  year={2026}\n}",
    "pub-ivamos":
      "@inproceedings{kim2026ivamos,\n  title={I-VAMOS: Independent Voting with an Accessible Multimodal Offline System for Visually Impaired Users},\n  author={Kim, Gyeongdeok and Lim, Chungman and Jin, Gyungmin and Park, Gunhyuk},\n  booktitle={Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems (CHI '26)},\n  year={2026},\n  doi={10.1145/3772318.3791336}\n}",
    "pub-iscratch":
      "@inproceedings{kim2025iscratch,\n  title={I-Scratch: Independent Slide Creation With Auditory Comment and Haptic Interface for the Blind and Visually Impaired},\n  author={Kim, Gyeongdeok and Lim, Chungman and Park, Gunhyuk},\n  booktitle={Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems (CHI '25)},\n  year={2025},\n  doi={10.1145/3706598.3713553}\n}",
    "pub-toh":
      "@article{lim2025vibnet,\n  title={Can a Machine Feel Vibrations?: Predicting Roughness and Emotional Responses to Vibration Tactons via a Neural Network},\n  author={Lim, Chungman and Kim, Gyeongdeok and Kang, Su-Yeon and Seifi, Hasti and Park, Gunhyuk},\n  journal={IEEE Transactions on Haptics},\n  year={2025},\n  doi={10.1109/TOH.2025.3568173}\n}",
    "pub-ijhcs":
      "@article{lim2025tactons,\n  title={Emotional and sensory ratings of vibration Tactons in the lab and crowdsourced settings},\n  author={Lim, Chungman and Kim, Gyeongdeok and Shetty, Yatiraj and McDaniel, Troy and Seifi, Hasti and Park, Gunhyuk},\n  journal={International Journal of Human-Computer Studies},\n  volume={197},\n  pages={103446},\n  year={2025},\n  doi={10.1016/j.ijhcs.2024.103446}\n}",
    "pub-ictc":
      "@inproceedings{kim2020kde,\n  title={Bandwidth Selection of Kernel Density Estimation for GIS-based Crime Occurrence Map Visualization},\n  author={Kim, Yongjin and Kim, Gyeongdeok and Lee, Yongtae and Jang, Kwangho},\n  booktitle={IEEE International Conference on ICT Convergence (ICTC)},\n  year={2020},\n  doi={10.1109/ICTC49870.2020.9289633}\n}"
  };

  document.querySelectorAll("[data-bibtex]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-bibtex");
      if (BIBTEX[key]) {
        copyToClipboard(BIBTEX[key], getUiStrings().bibtexCopied);
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Interactive Research Framework 2x3 Matrix
     ------------------------------------------------------------------------ */
  var MATRIX_DATA = {
    "accessibility:understand": {
      pillar: "accessibility",
      kicker: "01 Accessibility · 1. Understand",
      title: "Everyday Barriers Across Civic, Creative & Sports Contexts",
      desc: "Studying how blind and low-vision people navigate paper voting, slide authoring, and goalball training—and where sighted assistance compromises privacy or autonomy.",
      refs: [
        { id: "P.1", label: "Goalball Study (arXiv '26)", target: "#pub-goalball" },
        { id: "C.1", label: "I-VAMOS (CHI '26)", target: "#pub-ivamos" },
        { id: "C.2", label: "I-Scratch (CHI '25)", target: "#pub-iscratch" }
      ]
    },
    "accessibility:build": {
      pillar: "accessibility",
      kicker: "01 Accessibility · 2. Build",
      title: "Accessible Multimodal Systems & Hardware",
      desc: "Designing tactile displays, physical fixtures, auditory guidance, AI tools, and motor-free training hardware to support independent non-visual interaction.",
      refs: [
        { id: "C.1", label: "I-VAMOS (CHI '26)", target: "#pub-ivamos" },
        { id: "C.2", label: "I-Scratch (CHI '25)", target: "#pub-iscratch" },
        { id: "Proj", label: "Goalba11y", target: "#proj-goalball" },
        { id: "Proto", label: "HapTalk", target: "#proj-haptalk" }
      ]
    },
    "accessibility:evaluate": {
      pillar: "accessibility",
      kicker: "01 Accessibility · 3. Evaluate",
      title: "Autonomous & Field-Grounded Evaluation",
      desc: "Evaluating independence, task confidence, privacy, and practical fit with blind and low-vision participants across voting, authoring, and co-design sessions.",
      refs: [
        { id: "C.1", label: "I-VAMOS (CHI '26)", target: "#pub-ivamos" },
        { id: "C.2", label: "I-Scratch (CHI '25)", target: "#pub-iscratch" },
        { id: "Proj", label: "Goalba11y", target: "#proj-goalball" }
      ]
    },
    "haptics:understand": {
      pillar: "haptics",
      kicker: "02 Haptics · 1. Understand",
      title: "Sensory & Emotional Perception of Tactons",
      desc: "Measuring how vibration Tactons evoke roughness, valence, and arousal across controlled laboratory setups and crowdsourced mobile hardware.",
      refs: [
        { id: "J.2", label: "Lab vs. Crowd Tactons (IJHCS)", target: "#pub-ijhcs" },
        { id: "J.1", label: "VibNet (IEEE ToH)", target: "#pub-toh" }
      ]
    },
    "haptics:build": {
      pillar: "haptics",
      kicker: "02 Haptics · 2. Build",
      title: "Neural Prediction & Force-Vibration Rendering",
      desc: "Building VibNet for rating prediction alongside CHAI3D and wideband actuator systems for force-feedback and vibrotactile rendering.",
      refs: [
        { id: "J.1", label: "VibNet (Best Paper)", target: "#pub-toh" },
        { id: "Proj", label: "Dental XR Simulator", target: "#proj-dental" },
        { id: "Proto", label: "Force-Feedback Drawing", target: "#proj-drawing" },
        { id: "Pat.1", label: "Haptic Rendering Patent", target: "#patent-haptic" }
      ]
    },
    "haptics:evaluate": {
      pillar: "haptics",
      kicker: "02 Haptics · 3. Evaluate",
      title: "Cross-Context Fidelity & Realism",
      desc: "Validating neural predictions against human perceptual bounds and testing synchronized force-tactile realism in dental training simulation.",
      refs: [
        { id: "J.1", label: "VibNet (IEEE ToH)", target: "#pub-toh" },
        { id: "J.2", label: "IJHCS '25", target: "#pub-ijhcs" },
        { id: "Proj", label: "Dental XR Simulator", target: "#proj-dental" }
      ]
    }
  };

  var matrixCells = Array.prototype.slice.call(
    document.querySelectorAll(".matrix-cell")
  );
  var matrixRowBtns = Array.prototype.slice.call(
    document.querySelectorAll(".matrix-row-btn")
  );
  var matrixColBtns = Array.prototype.slice.call(
    document.querySelectorAll(".matrix-col-btn")
  );
  var detailBox = document.getElementById("matrix-detail");
  var detailKicker = document.getElementById("detail-kicker");
  var detailTitle = document.getElementById("detail-title");
  var detailDesc = document.getElementById("detail-desc");
  var detailLinks = document.getElementById("detail-links");

  function flashTarget(selector) {
    var target = document.querySelector(selector);
    if (!target) return;

    // Ensure filtered publication is visible if currently hidden by a filter
    if (target.classList.contains("pub-card") && target.hidden) {
      applyPubFilter("all");
    }

    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.classList.remove("is-flashing");
    // Trigger reflow to restart animation
    void target.offsetWidth;
    target.classList.add("is-flashing");
  }

  function renderMatrixSelection(pillar, stage) {
    var key = pillar + ":" + stage;
    var baseInfo = MATRIX_DATA[key];
    if (!baseInfo || !detailBox) return;
    var isKo = window.GK_I18N && window.GK_I18N.getLang() === "ko";
    var koOverride = isKo && window.GK_I18N.koMatrix ? window.GK_I18N.koMatrix[key] : null;
    var info = koOverride
      ? {
          pillar: baseInfo.pillar,
          kicker: koOverride.kicker,
          title: koOverride.title,
          desc: koOverride.desc,
          refs: koOverride.refs
        }
      : baseInfo;

    matrixCells.forEach(function (cell) {
      var cPillar = cell.getAttribute("data-pillar");
      var cStage = cell.getAttribute("data-stage");
      var isExact = cPillar === pillar && cStage === stage;
      var isRelated = !isExact && (cPillar === pillar || cStage === stage);

      cell.classList.toggle("is-selected", isExact);
      cell.classList.toggle("is-related", isRelated);
      cell.classList.toggle("is-dimmed", !isExact && !isRelated);
      cell.setAttribute("aria-pressed", isExact ? "true" : "false");
    });

    matrixRowBtns.forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-pillar") === pillar ? "true" : "false"
      );
    });

    matrixColBtns.forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-stage") === stage ? "true" : "false"
      );
    });

    detailBox.setAttribute("data-pillar", info.pillar);
    detailKicker.textContent = info.kicker;
    detailTitle.textContent = info.title;
    detailDesc.textContent = info.desc;

    detailLinks.innerHTML = "";
    info.refs.forEach(function (ref) {
      var a = document.createElement("a");
      a.className = "ref-chip";
      a.href = ref.target;

      var idSpan = document.createElement("span");
      idSpan.className = "ref-chip-id";
      idSpan.textContent = "[" + ref.id + "]";

      var lblSpan = document.createElement("span");
      lblSpan.textContent = ref.label;

      a.appendChild(idSpan);
      a.appendChild(lblSpan);
      a.addEventListener("click", function (e) {
        e.preventDefault();
        flashTarget(ref.target);
      });
      detailLinks.appendChild(a);
    });
  }

  var activePillar = "accessibility";
  var activeStage = "build";

  if (matrixCells.length) {
    matrixCells.forEach(function (cell) {
      cell.addEventListener("click", function () {
        activePillar = cell.getAttribute("data-pillar");
        activeStage = cell.getAttribute("data-stage");
        renderMatrixSelection(activePillar, activeStage);
      });
    });

    matrixRowBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activePillar = btn.getAttribute("data-pillar");
        renderMatrixSelection(activePillar, activeStage);
      });
    });

    matrixColBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeStage = btn.getAttribute("data-stage");
        renderMatrixSelection(activePillar, activeStage);
      });
    });

    renderMatrixSelection(activePillar, activeStage);
  }

  /* ------------------------------------------------------------------------
     7. Publications Live Filtering
     ------------------------------------------------------------------------ */
  var filterBtns = Array.prototype.slice.call(
    document.querySelectorAll(".filter-pill")
  );
  var pubCards = Array.prototype.slice.call(
    document.querySelectorAll(".pub-card")
  );
  var filterCountEl = document.getElementById("filter-count");

  var activePubFilter = "all";

  function applyPubFilter(filter) {
    activePubFilter = filter || "all";
    var visible = 0;
    pubCards.forEach(function (card) {
      var tags = (card.getAttribute("data-tags") || "").split(/\s+/);
      var show = activePubFilter === "all" || tags.indexOf(activePubFilter) !== -1;
      card.hidden = !show;
      if (show) visible += 1;
    });

    filterBtns.forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-filter") === activePubFilter ? "true" : "false"
      );
    });

    if (filterCountEl) {
      filterCountEl.textContent = getUiStrings().filterCount(visible, pubCards.length);
    }
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyPubFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  /* ------------------------------------------------------------------------
     8. Accessible Figure Lightbox (<dialog>)
     ------------------------------------------------------------------------ */
  var lightbox = document.getElementById("figure-lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxTitle = document.getElementById("lightbox-title");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxClose = document.getElementById("lightbox-close");
  var lastFocusedEl = null;

  if (lightbox && typeof lightbox.showModal === "function") {
    document.querySelectorAll(".pub-thumb-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        var fullSrc = btn.getAttribute("data-full-src") || (img ? img.src : "");
        if (!fullSrc) return;
        var altText = btn.getAttribute("data-alt") || (img ? img.alt : "");
        lastFocusedEl = btn;
        lightboxImg.src = fullSrc;
        lightboxImg.alt = altText;
        lightboxTitle.textContent =
          btn.getAttribute("data-title") || "Publication Figure";
        lightboxCaption.textContent = altText;
        lightbox.showModal();
      });
    });

    /* Respect prefers-reduced-motion for muted thumbnail loop videos */
    var thumbVideos = document.querySelectorAll(".pub-thumb-video");
    if (thumbVideos.length) {
      var reduceMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      thumbVideos.forEach(function (vid) {
        if (reduceMotion) {
          vid.removeAttribute("autoplay");
          vid.pause();
        } else {
          var p = vid.play();
          if (p && typeof p.catch === "function") p.catch(function () {});
        }
      });
    }

    if (lightboxClose) {
      lightboxClose.addEventListener("click", function () {
        lightbox.close();
      });
    }

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        lightbox.close();
      }
    });

    lightbox.addEventListener("close", function () {
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8b. Accessible In-Browser Video Player Modal (<dialog>)
     Supports local/R2 MP4 (<video controls>) and YouTube embeds (<iframe>)
     ------------------------------------------------------------------------ */
  var videoModal = document.getElementById("video-modal");
  var videoStage = document.getElementById("video-stage");
  var videoTitle = document.getElementById("video-modal-title");
  var videoCaption = document.getElementById("video-modal-caption");
  var videoClose = document.getElementById("video-modal-close");
  var lastVideoTrigger = null;

  function clearVideoStage() {
    if (!videoStage) return;
    videoStage.innerHTML = "";
  }

  if (videoModal && typeof videoModal.showModal === "function") {
    document.querySelectorAll("[data-video-src]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var src = btn.getAttribute("data-video-src");
        var type = btn.getAttribute("data-video-type") || "mp4";
        var vtt = btn.getAttribute("data-video-vtt") || "";
        if (!src) return;

        lastVideoTrigger = btn;
        clearVideoStage();

        var vidId = btn.getAttribute("data-video-id") || "";
        var ui = getUiStrings();
        var localizedVideo =
          vidId && ui.videoMeta && ui.videoMeta[vidId] ? ui.videoMeta[vidId] : null;

        if (videoTitle) {
          videoTitle.textContent =
            (localizedVideo && localizedVideo.title) ||
            btn.getAttribute("data-video-title") ||
            ui.videoFallback;
        }
        if (videoCaption) {
          videoCaption.textContent =
            (localizedVideo && localizedVideo.caption) ||
            btn.getAttribute("data-video-caption") ||
            "";
        }

        if (type === "youtube") {
          var iframe = document.createElement("iframe");
          iframe.src = src;
          iframe.title = videoTitle ? videoTitle.textContent : "Demo Video";
          iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
          iframe.allowFullscreen = true;
          videoStage.appendChild(iframe);
        } else {
          var video = document.createElement("video");
          video.controls = true;
          video.playsInline = true;
          video.autoplay = true;
          video.preload = "metadata";
          var source = document.createElement("source");
          source.src = src;
          source.type = "video/mp4";
          video.appendChild(source);
          if (vtt) {
            var track = document.createElement("track");
            track.kind = "captions";
            track.srclang = "en";
            track.label = "English";
            track.src = vtt;
            track.default = true;
            video.appendChild(track);
          }
          videoStage.appendChild(video);
        }

        videoModal.showModal();
      });
    });

    if (videoClose) {
      videoClose.addEventListener("click", function () {
        videoModal.close();
      });
    }

    videoModal.addEventListener("click", function (e) {
      if (e.target === videoModal) {
        videoModal.close();
      }
    });

    videoModal.addEventListener("close", function () {
      clearVideoStage();
      if (lastVideoTrigger && typeof lastVideoTrigger.focus === "function") {
        lastVideoTrigger.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8c. Lazy-Loaded Interactive Three.js 3D Model Viewer Modal (<dialog>)
     ------------------------------------------------------------------------ */
  var viewer3dModal = document.getElementById("viewer3d-modal");
  var viewer3dClose = document.getElementById("viewer3d-close");
  var viewer3dStatus = document.getElementById("viewer3d-status");
  var viewer3dModule = null;
  var last3dTrigger = null;

  if (viewer3dModal && typeof viewer3dModal.showModal === "function") {
    document.querySelectorAll("[data-open-3d-viewer]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        last3dTrigger = btn;
        viewer3dModal.showModal();
        if (viewer3dStatus) {
          viewer3dStatus.textContent = "Initializing 3D viewer...";
          viewer3dStatus.hidden = false;
        }
        import("./viewer3d.js")
          .then(function (mod) {
            viewer3dModule = mod;
            mod.openIVamos3DViewer(viewer3dModal);
          })
          .catch(function (err) {
            if (viewer3dStatus) {
              viewer3dStatus.textContent =
                "Could not load Three.js 3D viewer (check network/WebGL).";
              viewer3dStatus.hidden = false;
            }
            console.error(err);
          });
      });
    });

    if (viewer3dClose) {
      viewer3dClose.addEventListener("click", function () {
        viewer3dModal.close();
      });
    }

    viewer3dModal.addEventListener("click", function (e) {
      if (e.target === viewer3dModal) {
        viewer3dModal.close();
      }
    });

    viewer3dModal.addEventListener("close", function () {
      if (viewer3dModule) {
        viewer3dModule.closeIVamos3DViewer();
      }
      if (last3dTrigger && typeof last3dTrigger.focus === "function") {
        last3dTrigger.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Scroll-Spy & Gentle Section Reveal
     ------------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav a[href^="#"]')
  );
  if (navLinks.length) {
    var linkById = {};
    var sections = [];

    navLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var target = document.getElementById(id);
      if (target) {
        linkById[id] = link;
        sections.push(target);
      }
    });

    function setActive(id) {
      navLinks.forEach(function (link) {
        if (link === linkById[id]) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    var spyTicking = false;
    function updateActiveSection() {
      spyTicking = false;
      if (!sections.length) return;
      var scrollTop = window.scrollY || window.pageYOffset;
      if (scrollTop < 48) {
        setActive(sections[0].id);
        return;
      }
      var atBottom =
        window.innerHeight + scrollTop >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActive(sections[sections.length - 1].id);
        return;
      }
      var activeId = sections[0].id;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= 140) {
          activeId = sections[i].id;
        }
      }
      setActive(activeId);
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!spyTicking) {
          spyTicking = true;
          window.requestAnimationFrame(updateActiveSection);
        }
      },
      { passive: true }
    );

    window.addEventListener("hashchange", function () {
      var id = window.location.hash.slice(1);
      if (linkById[id]) setActive(id);
    });

    updateActiveSection();
  }

  // Gentle scroll reveal for sections (only when motion allowed)
  var revealTargets = Array.prototype.slice.call(
    document.querySelectorAll(".reveal")
  );
  if (
    revealTargets.length &&
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-revealed");
    });
  }
  // Sync dynamic widgets whenever language changes & boot i18n
  if (window.GK_I18N) {
    window.GK_I18N.onChange(function () {
      var curTheme =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "dark"
          : "light";
      applyTheme(curTheme);
      refreshExpandButtons();
      if (matrixCells.length) {
        renderMatrixSelection(activePillar, activeStage);
      }
      if (pubCards.length) {
        applyPubFilter(activePubFilter);
      }
      if (viewer3dModule && typeof viewer3dModule.refreshLanguage === "function") {
        viewer3dModule.refreshLanguage();
      }
    });
    window.GK_I18N.init();
  }
})();
