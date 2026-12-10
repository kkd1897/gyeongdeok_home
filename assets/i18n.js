/**
 * Bilingual EN / KO i18n engine for Gyeongdeok Kim's academic homepage.
 * Captures the authored English DOM text on startup so English stays the single
 * source of truth in index.html, and swaps cleanly to natural Korean on toggle.
 */
(function () {
  "use strict";

  var KO_TEXT = {
    "meta.title": "김경덕 — HCI · 접근성 · 햅틱스 연구자",
    "skip": "본문으로 바로가기",
    "brand": "김경덕",
    "nav.home": "홈",
    "nav.research": "연구 비전",
    "nav.publications": "논문",
    "nav.projects": "프로젝트",
    "nav.honors": "수상·멘토링",

    "hero.status": "UW Make4All Group 방문연구원",
    "hero.name": "김경덕",
    "hero.role": "GIST (HAMLab) 박사과정 · 워싱턴대 (UW Make4All) 방문연구원",
    "tag.hci": "인간-컴퓨터 상호작용 (HCI)",
    "tag.accessibility": "접근성 (Accessibility)",
    "tag.haptics": "햅틱스 (Haptics)",
    "tag.multimodal": "멀티모달 시스템",
    "btn.cv": "최신 CV",
    "btn.copy_email": "이메일 복사",

    "snap.edu.title": "학력",
    "snap.edu.gist_org": "GIST (광주과학기술원)",
    "snap.edu.gist_role": "AI대학원 박사과정 (인간-컴퓨터 상호작용)",
    "snap.edu.gist_period": "2020.09 – 현재",
    "snap.edu.ktech_org": "한국기술교육대학교 (KOREATECH)",
    "snap.edu.ktech_role": "기계공학 · 컴퓨터공학 복수전공 학사",
    "snap.edu.ktech_period": "2014.02 – 2020.08",

    "snap.exp.title": "연구 경력",
    "snap.exp.uw_org": "UW Make4All Group (워싱턴대학교)",
    "snap.exp.uw_role": "방문연구원 (지도: Jennifer Mankoff 교수)",
    "snap.exp.uw_period": "2026 – 현재",
    "snap.exp.gist_org": "GIST HAMLab",
    "snap.exp.gist_role": "대학원 연구원 (지도: 박건혁 교수)",
    "snap.exp.gist_period": "2020.09 – 현재",
    "snap.exp.etri_org": "ETRI 스마트미디어연구그룹",
    "snap.exp.etri_role": "연구연수생 — 범죄 위험도 시각화 (IEEE ICTC '20 게재)",
    "snap.exp.etri_period": "2019.07 – 2019.08",

    "snap.news.title": "최근 소식",
    "snap.news.goalball_org": "Goalba11y 코디자인 & 피칭 머신 @ UW Seattle",
    "snap.news.goalball_period": "2026.12 – 2027.03",
    "snap.news.preprint_org": "골볼 훈련 현장 연구 프리프린트 공개",
    "snap.news.preprint_period": "2026.10",
    "snap.news.chi_org": "ACM CHI '26 게재 & IEEE ToH 최우수 논문상",
    "snap.news.chi_role": "I-VAMOS (CHI '26), VibNet 최우수 논문상 (IEEE ToH), I-Scratch (CHI '25)",
    "snap.news.chi_period": "2025 – 2026",

    "research.eyebrow": "독립적 접근성을 향한 연구 방향",
    "research.title": "연구 비전",
    "research.pill": "멀티모달 독립성",
    "research.quote": "보조 시스템은 시각·공간 정보를 촉각과 청각 단서로 전환하여, 프라이버시와 실제 사용 맥락을 해치지 않으면서 시각장애인이 독립적으로 행동할 수 있도록 도와야 합니다.",
    "matrix.topbar_left": "각 연구 영역은 동일한 인간 중심 연구 순환을 거칩니다.",
    "matrix.topbar_hint": "영역, 단계 또는 카드를 선택해 관련 연구를 확인하세요",
    "matrix.col1_title": "이해 (Understand)",
    "matrix.col1_sub": "장벽 · 정신물리 · 현장",
    "matrix.col2_title": "구현 (Build)",
    "matrix.col2_sub": "햅틱 · 오디오 · 하드웨어 · ML",
    "matrix.col3_title": "평가 (Evaluate)",
    "matrix.col3_sub": "독립성 · 프라이버시 · 현장 적합성",
    "matrix.row1_name": "접근성",
    "matrix.row1_sub": "시민·창작·스포츠 접근성",
    "matrix.row2_name": "햅틱스",
    "matrix.row2_sub": "촉각 지각 및 렌더링",
    "matrix.cell_stage_1": "1. 이해",
    "matrix.cell_stage_2": "2. 구현",
    "matrix.cell_stage_3": "3. 평가",
    "matrix.cell_a1": "장벽과 현장 이해",
    "matrix.cell_a2": "접근성 시스템 구현",
    "matrix.cell_a3": "독립성·현장 평가",
    "matrix.cell_h1": "진동 지각 정신물리",
    "matrix.cell_h2": "VibNet · 힘-진동 렌더링",
    "matrix.cell_h3": "환경 간 충실도 검증",

    "pubs.eyebrow": "국제 학술대회·저널 논문 및 프리프린트",
    "pubs.title": "논문 (Publications)",
    "pubs.scholar": "Google Scholar 프로필 ↗",
    "filter.all": "전체",
    "filter.first": "1저자",
    "filter.access": "접근성",
    "filter.haptics": "햅틱스",
    "filter.demo": "데모 영상",
    "filter.award": "수상",
    "badge.preprint": "프리프린트",
    "badge.full_paper": "정규 논문",
    "badge.best_paper": "최우수 논문상",
    "badge.journal": "저널 논문",
    "badge.conf": "학회 논문",
    "pub.zoom": "확대",
    "pub.goalball_kicker": "접근성 · 골볼 프리프린트",
    "pub.goalball_stat": "7개 팀 선수 18명 & 코치 12명",
    "pub.goalball_sub": "Goalba11y 코디자인 포털 열기 ↗",
    "pub.btn_portal": "Goalba11y 코디자인 포털 ↗",
    "pub.btn_demo": "데모 재생",
    "pub.btn_code": "GitHub 코드",
    "pub.btn_3d": "3D 모델 (인터랙티브)",
    "pub.btn_suppl": "보충 자료",

    "proj.eyebrow": "시스템 · 현장 연구 · 프로토타입 · 지식재산권",
    "proj.title": "프로젝트, 프로토타입 및 특허",
    "proj.active_heading": "진행 중 및 수행 연구",
    "proj.goalball.badge1": "진행 중 · UW Make4All × GIST",
    "proj.goalball.badge2": "접근성 · 골볼",
    "proj.goalball.title": "Goalba11y: 접근성 높은 골볼 훈련 도구 및 하드웨어",
    "proj.goalball.desc": "국내 7개 팀 골볼 선수 18명·코치 12명 대상 현장 연구를 바탕으로, 참여형 코디자인 훈련 도구와 UW 시애틀의 무동력 수비 연습용 피칭 머신 프로토타입을 개발하고 있습니다.",
    "proj.goalball.meta": "UW Make4All × GIST · 코디자인 & 무동력 피칭 머신",
    "proj.goalball.btn_portal": "코디자인 포털 ↗",
    "proj.goalball.btn_hub": "프로토타입 허브 ↗",

    "proj.dental.badge2": "햅틱스 & XR",
    "proj.dental.title": "디지털 트윈·AI/XR 기반 초실감 치과 훈련 시뮬레이터",
    "proj.dental.desc": "Phantom Touch X로 복셀 기반 3D 치아를 렌더링하는 CHAI3D 햅틱 라이브러리와 사실적인 치과 시술 감각을 위한 연속 진동 라이브러리를 설계·구현했습니다.",
    "proj.dental.meta": "범부처전주기의료기기연구개발사업단(KMDF) · C++ / CHAI3D / Phantom Touch X",
    "proj.dental.btn_github": "GitHub (비공개 · 상용화)",
    "proj.dental.btn_patent": "관련 특허 [Pat.1]",

    "proj.proto_heading": "탐색적 프로토타입",
    "proj.proto_note": "출판 논문 및 주요 수행 과제와 분리하여 정리한 초기 탐색 프로토타입입니다.",
    "proj.drawing.badge": "2023 · 힘 피드백",
    "proj.drawing.title": "힘 피드백 기반 비시각적 드로잉",
    "proj.drawing.desc": "CHAI3D와 Phantom Touch X를 활용해 피벗 당김 힘 기반 다각형 드로잉과 음각 복셀 외곽선 탐색을 실험한 초기 프로토타입입니다.",
    "proj.drawing.btn_poly": "다각형",
    "proj.drawing.btn_edge": "외곽선",

    "proj.haptalk.badge": "햅틱스 × 접근성",
    "proj.haptalk.title": "HapTalk: 대화형 진동 패턴 에디터",
    "proj.haptalk.desc": "시각장애인이 텍스트·음성 대화로 VibViz·HapticGen·NI-DAQ 기반 진동 패턴을 제작할 수 있는 스크린리더 접근성 에디터입니다.",

    "proj.ipresenter.badge": "I-Scratch 후속 탐색",
    "proj.ipresenter.title": "I-Presenter: 발표 보조 시스템",
    "proj.ipresenter.desc": "리허설 핵심 메시지 점검, 발화 속도 피드백, Q&A 슬라이드 이동을 통해 시각장애인 발표자를 돕는 초기 설계 연구입니다.",
    "proj.ipresenter.meta": "2024 – 2025 · 형성적 설계",

    "proj.patents_heading": "특허",
    "patent.kr": "국내 등록",
    "patent.us": "미국 출원",
    "patent.meta": "대한민국 특허 KR102885148B1 (등록) · 미국 특허 출원 US20240108977A1 (2024.04.04 공개 · 심사 중)",

    "honors.eyebrow": "수상 · 장학 · 멘토링",
    "honors.title": "수상, 장학 및 멘토링",
    "honors.awards_heading": "수상 및 장학",
    "honors.a1_meta": "IEEE Transactions on Haptics",
    "honors.a2_meta": "광주과학기술원 (GIST)",
    "honors.a3_period": "2020 – 현재",
    "honors.a3_title": "GIST 전액 국비 장학금",
    "honors.a3_meta": "광주과학기술원 (GIST)",
    "honors.a4_title": "국가이공계장학금",
    "honors.a4_meta": "한국장학재단 (KOSAF)",
    "honors.mentoring_heading": "멘토링",
    "honors.m1_period": "2025.12 – 현재",
    "honors.m1_name": "장준혁 (Junhyeok Jang)",
    "honors.m1_meta": "연구 멘토링 · 골볼 연구 (arXiv '26) 공저자",

    "footer.copy": "© 2026 김경덕 (Gyeongdeok Kim)",
    "footer.email": "이메일",
    "footer.top": "맨 위로 ↑",

    "modal.figure": "논문 그림 확대",
    "modal.video": "데모 영상",
    "modal.3d_title": "I-VAMOS (CHI '26) — 인터랙티브 3D 하드웨어 모델",
    "modal.3d_orig": "기본형 (7)",
    "modal.3d_ext": "확장형 (6)",
    "modal.3d_dl": "선택 STL 다운로드",
    "modal.3d_all": "ACM DL 전체 모델 (.zip)",
    "modal.3d_autorotate": "자동 회전",
    "modal.3d_wireframe": "와이어프레임",
    "modal.3d_reset": "시점 초기화",
    "modal.3d_hint": "드래그: 회전 · 스크롤: 확대/축소"
  };

  var KO_HTML = {
    "hero.bio1":
      '광주과학기술원(GIST) AI대학원 박사과정에 재학 중이며, <strong>박건혁 교수님</strong> 지도 아래 ' +
      '<a href="https://sites.google.com/view/gist-hamlab/home" target="_blank" rel="noopener noreferrer">HAMLab</a>에서 연구하고 있습니다. ' +
      '현재 <strong>워싱턴대학교(University of Washington)</strong> ' +
      '<a href="https://make4all.org/portfolio/gyeongdeok-kim/" target="_blank" rel="noopener noreferrer">Make4All Group</a>에서 ' +
      '<strong>Jennifer Mankoff 교수님</strong>과 함께 방문연구를 수행 중입니다.',
    "hero.bio2":
      '인간-컴퓨터 상호작용(HCI), 접근성, 햅틱스의 교차점에서 연구합니다. 시각장애인의 독립적인 슬라이드 제작을 돕는 ' +
      '<a href="#pub-iscratch">I-Scratch</a>와 프라이버시가 보장되는 오프라인 투표 시스템 ' +
      '<a href="#pub-ivamos">I-VAMOS</a> 등 멀티모달 보조 시스템을 설계·평가해 왔습니다. 현재 UW에서는 ' +
      '<a href="https://goalba11y-codesign.kimkunduk.workers.dev/" target="_blank" rel="noopener noreferrer">Goalba11y</a> 프로젝트를 통해 ' +
      '접근성 높은 골볼 훈련 도구와 무동력 ' +
      '<a href="https://goalba11y-pitching-machine.kimkunduk.workers.dev/" target="_blank" rel="noopener noreferrer">수비 연습용 피칭 머신</a>을 연구하고 있습니다.',
    "hero.bio3":
      '연구 협업이나 문의는 <a href="mailto:kimkunduk@gm.gist.ac.kr">kimkunduk@gm.gist.ac.kr</a>로 편하게 연락해 주세요.',
    "snap.news.goalball_role":
      '골볼 참여형 코디자인 (<a href="https://goalba11y-codesign.kimkunduk.workers.dev/" target="_blank" rel="noopener noreferrer">코디자인 포털</a>) 및 무동력 피칭 머신 (<a href="https://goalba11y-pitching-machine.kimkunduk.workers.dev/" target="_blank" rel="noopener noreferrer">런처 허브</a>)',
    "snap.news.preprint_role":
      '국내 7개 팀 선수 18명·코치 12명 대상 실증 연구 (<a href="https://arxiv.org/abs/2610.19160" target="_blank" rel="noopener noreferrer">arXiv:2610.19160</a>)',
    "honors.a1_title": 'IEEE ToH 최우수 논문상 <span class="record-note">(~0.5k USD)</span>',
    "honors.a2_title": '연구실적 우수 장학금 <span class="record-note">(~0.5k USD)</span>'
  };

  var KO_MATRIX = {
    "accessibility:understand": {
      kicker: "01 접근성 · 1. 이해",
      title: "시민·창작·스포츠 영역의 비시각적 장벽 이해",
      desc: "시각장애인이 종이 투표, 슬라이드 제작, 골볼 훈련 과정에서 겪는 일상적 장벽과 조력자 의존으로 인한 프라이버시·자율성 한계를 분석합니다.",
      refs: [
        { id: "P.1", label: "골볼 현장 연구 (arXiv '26)", target: "#pub-goalball" },
        { id: "C.1", label: "I-VAMOS (CHI '26)", target: "#pub-ivamos" },
        { id: "C.2", label: "I-Scratch (CHI '25)", target: "#pub-iscratch" }
      ]
    },
    "accessibility:build": {
      kicker: "01 접근성 · 2. 구현",
      title: "접근성 멀티모달 시스템 및 하드웨어 구현",
      desc: "촉각 그래픽 디스플레이, 물리적 가이드 기구, 음성 안내, AI 보조, 무동력 훈련 하드웨어를 결합해 독립적인 비시각 상호작용 시스템을 설계합니다.",
      refs: [
        { id: "C.1", label: "I-VAMOS (CHI '26)", target: "#pub-ivamos" },
        { id: "C.2", label: "I-Scratch (CHI '25)", target: "#pub-iscratch" },
        { id: "Proj", label: "Goalba11y", target: "#proj-goalball" },
        { id: "Proto", label: "HapTalk", target: "#proj-haptalk" }
      ]
    },
    "accessibility:evaluate": {
      kicker: "01 접근성 · 3. 평가",
      title: "독립성 및 현장 기반 사용자 평가",
      desc: "실제 투표, 문서 제작, 골볼 코디자인 맥락에서 시각장애인 참여자와 함께 독립성, 과제 자신감, 프라이버시, 현장 적합성을 검증합니다.",
      refs: [
        { id: "C.1", label: "I-VAMOS (CHI '26)", target: "#pub-ivamos" },
        { id: "C.2", label: "I-Scratch (CHI '25)", target: "#pub-iscratch" },
        { id: "Proj", label: "Goalba11y", target: "#proj-goalball" }
      ]
    },
    "haptics:understand": {
      kicker: "02 햅틱스 · 1. 이해",
      title: "진동 택톤의 감각·감성 지각 연구",
      desc: "통제된 실험실 환경과 크라우드소싱 모바일 환경에서 진동 택톤이 유발하는 거칠기(roughness), 정서가(valence), 각성도(arousal) 지각 특성을 규명합니다.",
      refs: [
        { id: "J.2", label: "실험실 vs 크라우드 (IJHCS)", target: "#pub-ijhcs" },
        { id: "J.1", label: "VibNet (IEEE ToH)", target: "#pub-toh" }
      ]
    },
    "haptics:build": {
      kicker: "02 햅틱스 · 2. 구현",
      title: "신경망 지각 예측 및 힘-진동 렌더링",
      desc: "진동 지각 예측 모델 VibNet과 CHAI3D 및 광대역 공진 액추에이터 기반의 동기화 힘·진동 렌더링 시스템을 개발합니다.",
      refs: [
        { id: "J.1", label: "VibNet (최우수 논문상)", target: "#pub-toh" },
        { id: "Proj", label: "치과 XR 시뮬레이터", target: "#proj-dental" },
        { id: "Proto", label: "힘 피드백 드로잉", target: "#proj-drawing" },
        { id: "Pat.1", label: "햅틱 렌더링 특허", target: "#patent-haptic" }
      ]
    },
    "haptics:evaluate": {
      kicker: "02 햅틱스 · 3. 평가",
      title: "환경 간 지각 충실도 및 실감도 검증",
      desc: "인간 지각 한계 대비 신경망 예측 정확도를 검증하고, 고정밀 치과 훈련 시뮬레이션에서 동기화 힘-촉각 피드백의 사실감을 평가합니다.",
      refs: [
        { id: "J.1", label: "VibNet (IEEE ToH)", target: "#pub-toh" },
        { id: "J.2", label: "IJHCS '25", target: "#pub-ijhcs" },
        { id: "Proj", label: "치과 XR 시뮬레이터", target: "#proj-dental" }
      ]
    }
  };

  var KO_UI = {
    themeDay: "라이트",
    themeNight: "다크",
    themeToNightAria: "다크 모드로 전환",
    themeToDayAria: "라이트 모드로 전환",
    more: "더보기",
    less: "접기",
    emailCopied: "이메일 주소가 복사되었습니다: ",
    bibtexCopied: "BibTeX 인용 정보가 복사되었습니다",
    videoFallback: "데모 영상",
    filterCount: function (visible, total) {
      return "총 " + total + "편 중 " + visible + "편";
    },
    videoMeta: {
      "i-vamos": {
        title: "I-VAMOS (CHI '26) — 데모 영상",
        caption: "I-VAMOS 시스템 소개 및 오프라인 멀티모달 투표지 인식·기표 안내 시연 영상입니다."
      },
      "i-scratch": {
        title: "I-Scratch (CHI '25) — 데모 영상",
        caption: "DotPad 320 촉각 그래픽, 음성 안내, AI 보조를 활용한 독립적 PowerPoint 슬라이드 제작 시연 영상입니다."
      },
      "drawing-polygon": {
        title: "힘 피드백 기반 비시각적 드로잉 — 다각형 안내 데모",
        caption: "CHAI3D + Phantom Touch X 프로토타입: 꼭짓점 피벗을 배치하고 실시간 당김 힘 안내로 사각형을 그리는 시연입니다."
      },
      "drawing-edge": {
        title: "힘 피드백 기반 비시각적 드로잉 — 외곽선 탐색 데모",
        caption: "그려진 도형의 경계를 음각 복셀 촉각 가이드로 따라 탐색하는 모드 시연입니다."
      }
    }
  };

  var EN_UI = {
    themeDay: "Day mode",
    themeNight: "Night mode",
    themeToNightAria: "Switch to night mode",
    themeToDayAria: "Switch to day mode",
    more: "More",
    less: "Less",
    emailCopied: "Email copied: ",
    bibtexCopied: "BibTeX citation copied to clipboard",
    videoFallback: "Demo Video",
    filterCount: function (visible, total) {
      return visible + " of " + total + " papers";
    }
  };

  var originalTitle = document.title;
  var enTextCache = {};
  var enHtmlCache = {};
  var currentLang = "en";
  var listeners = [];

  function cacheOriginals() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key && !(key in enTextCache)) {
        enTextCache[key] = el.textContent;
      }
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (key && !(key in enHtmlCache)) {
        enHtmlCache[key] = el.innerHTML;
      }
    });
  }

  function applyLang(lang, persist) {
    var normalized = lang === "ko" ? "ko" : "en";
    currentLang = normalized;
    document.documentElement.lang = normalized;
    document.documentElement.setAttribute("data-lang", normalized);

    document.title = normalized === "ko" ? KO_TEXT["meta.title"] : originalTitle;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!key) return;
      if (normalized === "ko" && Object.prototype.hasOwnProperty.call(KO_TEXT, key)) {
        el.textContent = KO_TEXT[key];
      } else if (Object.prototype.hasOwnProperty.call(enTextCache, key)) {
        el.textContent = enTextCache[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (!key) return;
      if (normalized === "ko" && Object.prototype.hasOwnProperty.call(KO_HTML, key)) {
        el.innerHTML = KO_HTML[key];
      } else if (Object.prototype.hasOwnProperty.call(enHtmlCache, key)) {
        el.innerHTML = enHtmlCache[key];
      }
    });

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.setAttribute(
        "aria-label",
        normalized === "ko" ? "Switch language to English" : "한국어로 전환"
      );
      langBtn.setAttribute("aria-pressed", normalized === "ko" ? "true" : "false");
      langBtn.querySelectorAll("[data-lang-opt]").forEach(function (span) {
        var isActive = span.getAttribute("data-lang-opt") === normalized;
        span.classList.toggle("is-active", isActive);
      });
    }

    if (persist) {
      try {
        window.localStorage.setItem("gk-lang", normalized);
      } catch (e) {
        /* ignore storage restrictions */
      }
    }

    listeners.forEach(function (fn) {
      try {
        fn(normalized);
      } catch (err) {
        /* ignore listener error */
      }
    });
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = params.get("lang");
      if (qLang === "ko" || qLang === "en") return qLang;
    } catch (e) {
      /* ignore URLSearchParams error */
    }
    try {
      var saved = window.localStorage.getItem("gk-lang");
      if (saved === "ko" || saved === "en") return saved;
    } catch (e) {
      /* ignore storage error */
    }
    return "en";
  }

  window.GK_I18N = {
    getLang: function () {
      return currentLang;
    },
    setLang: function (lang) {
      applyLang(lang, true);
    },
    toggle: function () {
      applyLang(currentLang === "ko" ? "en" : "ko", true);
    },
    ui: function () {
      return currentLang === "ko" ? KO_UI : EN_UI;
    },
    koMatrix: KO_MATRIX,
    onChange: function (fn) {
      if (typeof fn === "function") listeners.push(fn);
    },
    init: function () {
      cacheOriginals();
      var langBtn = document.getElementById("lang-toggle");
      if (langBtn) {
        langBtn.addEventListener("click", function () {
          window.GK_I18N.toggle();
        });
      }
      applyLang(detectInitialLang(), false);
    }
  };
})();
