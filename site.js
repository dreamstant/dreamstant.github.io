(() => {
  const dictionaries = {
    zh: {
      siteType:"独立创意工作室", homeEyebrow:"灵感的空间", homeLine1:"让", homeLine2:"创意", homeLine3:"连接世界", slogan:"让创意连接世界。", discover:"探索 DREAMSTANT",
      navHome:"首页",navStudio:"工作室",navCreations:"创作",navProjects:"项目",navContact:"联系",footerTag:"让想法成为现实。",
      studioEyebrow:"关于工作室",studioTitleA:"一个",studioTitleB:"没有边界的工作室。",studioLead:"DreamStant 是一个跨领域探索创意与想法的独立工作室。",studioText:"我们将音乐、视觉表达、技术与媒体等创作实践汇集在一起。每个项目都可以拥有自己的形式，同时共享同一种理念：让想法成为现实。",studioNote:"独立于形式，忠于创意。",
      creationsEyebrow:"创作领域",creationsTitleA:"让想法",creationsTitleB:"成为表达。",creationsLead:"通过声音、图像与实验展开创作。",musicDesc:"声音、歌曲与歌声合成",visualDesc:"图像、动态与视觉构想",otherDesc:"跨越分类的各种实验",creationsNote:"准备好与大家分享的作品，将陆续在这里展示。",
      projectsEyebrow:"项目与计划",projectsTitleA:"源于",projectsTitleB:"好奇心。",projectsLead:"以 DreamStant 名义开展的独立项目与工具。",projectTypeStudio:"创意企划",projectTypeTool:"软件 / 工具",futureProjects:"更多项目，敬请期待",futureType:"未来项目",projectsNote:"项目详情与链接将在正式公开后补充。",
      contactEyebrow:"保持联系",contactTitleA:"有一个",contactTitleB:"想法？",contactLead:"如有一般咨询或创意合作意向，欢迎通过电子邮件联系。",contactNote:"目前公开联系渠道为电子邮件。"
    },
    ja: {
      siteType:"インディペンデント・クリエイティブスタジオ",homeEyebrow:"アイデアが生まれる場所",homeLine1:"創造性で",homeLine2:"世界を",homeLine3:"つなぐ。",slogan:"創造性で世界をつなぐ。",discover:"DREAMSTANTについて",
      navHome:"ホーム",navStudio:"スタジオ",navCreations:"作品",navProjects:"プロジェクト",navContact:"お問い合わせ",footerTag:"アイデアを形に。",
      studioEyebrow:"スタジオについて",studioTitleA:"境界のない",studioTitleB:"クリエイティブスタジオ。",studioLead:"DreamStantは、さまざまな分野でアイデアを探求する独立系クリエイティブスタジオです。",studioText:"音楽、ビジュアル表現、テクノロジー、メディアなどの創作活動をつなぎます。それぞれのプロジェクトが独自の形を持ちながら、アイデアを現実にするという精神を共有しています。",studioNote:"独立した発想、創造的なデザイン。",
      creationsEyebrow:"クリエイティブ",creationsTitleA:"アイデアを",creationsTitleB:"表現へ。",creationsLead:"音、映像、実験を通じた創作の場。",musicDesc:"サウンド、楽曲、歌声合成",visualDesc:"画像、モーション、ビジュアル表現",otherDesc:"既存の枠を超えた実験",creationsNote:"公開の準備ができた作品から順次掲載します。",
      projectsEyebrow:"プロジェクト",projectsTitleA:"好奇心から",projectsTitleB:"生まれる。",projectsLead:"DreamStantの名のもとで展開する独立した企画やツール。",projectTypeStudio:"クリエイティブ企画",projectTypeTool:"ソフトウェア / ツール",futureProjects:"今後のプロジェクト",futureType:"近日公開",projectsNote:"詳細やリンクは公開時に追加します。",
      contactEyebrow:"お問い合わせ",contactTitleA:"アイデアを",contactTitleB:"共有しませんか？",contactLead:"一般的なお問い合わせやクリエイティブに関するご連絡は、メールにてお願いいたします。",contactNote:"現在、公開連絡窓口はメールのみです。"
    },
    en: {
      siteType:"INDEPENDENT CREATIVE STUDIO",homeEyebrow:"A SPACE FOR IDEAS",homeLine1:"LET",homeLine2:"CREATIVITY",homeLine3:"CONNECT.",slogan:"Let creativity connect the world.",discover:"DISCOVER DREAMSTANT",
      navHome:"Home",navStudio:"Studio",navCreations:"Creations",navProjects:"Projects",navContact:"Contact",footerTag:"MAKE IDEAS VISIBLE.",
      studioEyebrow:"ABOUT THE STUDIO",studioTitleA:"A STUDIO",studioTitleB:"WITHOUT BORDERS.",studioLead:"DreamStant is an independent creative studio exploring ideas across different fields.",studioText:"We bring together creative practices in music, visual expression, technology and media. Each project can take its own form, while sharing one spirit: making ideas real.",studioNote:"Independent by nature. Creative by design.",
      creationsEyebrow:"CREATIVE FIELDS",creationsTitleA:"IDEAS INTO",creationsTitleB:"EXPRESSION.",creationsLead:"A space for works made through sound, images and experiments.",musicDesc:"Sound, songs & vocal synthesis",visualDesc:"Images, motion & visual ideas",otherDesc:"Experiments beyond categories",creationsNote:"Selected works will appear here as they are ready to be shared.",
      projectsEyebrow:"PROJECTS & INITIATIVES",projectsTitleA:"BUILT FROM",projectsTitleB:"CURIOSITY.",projectsLead:"Independent initiatives and tools developed under the DreamStant name.",projectTypeStudio:"CREATIVE INITIATIVE",projectTypeTool:"SOFTWARE / TOOL",futureProjects:"More to come",futureType:"FUTURE PROJECTS",projectsNote:"Project details and destinations will be added when publicly available.",
      contactEyebrow:"GET IN TOUCH",contactTitleA:"HAVE AN",contactTitleB:"IDEA?",contactLead:"For general enquiries and creative correspondence, reach out by email.",contactNote:"We currently use email as our public contact channel."
    }
  };
  const supported = ["zh","ja","en"];
  const saved = (() => { try { return localStorage.getItem("dreamstant-language"); } catch (_) { return null; } })();
  const browser = (navigator.language || "en").toLowerCase();
  const initial = supported.includes(saved) ? saved : browser.startsWith("zh") ? "zh" : browser.startsWith("ja") ? "ja" : "en";
  function applyLanguage(lang) {
    const selected = supported.includes(lang) ? lang : "en";
    document.documentElement.lang = selected === "zh" ? "zh-CN" : selected === "ja" ? "ja" : "en";
    document.querySelectorAll("[data-i18n]").forEach(node => {
      const value = dictionaries[selected][node.dataset.i18n];
      if (value !== undefined) node.textContent = value;
    });
    document.querySelectorAll("[data-lang]").forEach(button => {
      const active = button.dataset.lang === selected;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem("dreamstant-language", selected); } catch (_) {}
  }
  document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => applyLanguage(button.dataset.lang)));
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
  applyLanguage(initial);
})();