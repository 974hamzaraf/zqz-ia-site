(() => {
  const SHA256 = "0e541a0e0677c3c6bbfc4e813beec9b61489e37aee55fcd55865829f3b0dc18c";
  const PLANS = {
    1: { price: 3, enLabel: "1 Day", frLabel: "1 Jour", unitEn: "$3.00 / day", unitFr: "3,00 $ / jour" },
    7: { price: 12, enLabel: "7 Days", frLabel: "7 Jours", unitEn: "$1.71 / day", unitFr: "1,71 $ / jour" },
    30: { price: 30, enLabel: "30 Days", frLabel: "30 Jours", unitEn: "$1.00 / day", unitFr: "1,00 $ / jour" },
    90: { price: 75, enLabel: "90 Days", frLabel: "90 Jours", unitEn: "$0.83 / day · Save $15", unitFr: "0,83 $ / jour · -15 $" }
  };

  const I18N = {
    en: {
      navPlans: "Plans", navGuide: "Guide", navPortal: "Portal", navSupport: "Support", navFaq: "FAQ", navJoin: "Join Discord",
      heroTitleA: "Built for", heroTitleB: ".",
      heroLead: "Compare flexible Windows access plans, start with a free 24-hour Discord trial when available, verify every file before opening it, and get direct support inside our secured Discord hub.",
      heroCtaPlans: "Explore Plans", heroCtaDiscord: "Join Discord",
      metaNoRenew: "No auto-renewal", metaVerify: "SHA-256 checksum listed", metaIndep: "Independent project",
      consoleTag: "Transparent Status", stStore: "Storefront & Guides", stLive: "Published",
      stAutomod: "Discord AutoMod (24/7)", stActive: "Active", stBuild: "Build Availability", stCheck: "Confirm in #status",
      stOrders: "Discord Order Bot", stTickets: "Wait for ticket buttons",
      noticeLabel: "Before paying:", noticeBody: "always verify live availability and active order buttons in #status & #licenses. Never pay an unsolicited DM.",
      noticeCta: "Open ZQZ IA Discord",
      plansTitle: "Choose your access duration",
      plansLead: "Every paid plan covers the same Windows download period with zero automatic renewal. Confirm separate launcher activation requirements with the owner before paying.",
      trialTitle: "Free 24-hour trial", trialDesc: "Once per Discord account. Run /trial inside our Discord server when the order bot is online.", copyTrial: "Copy /trial",
      p1Label: "1 Day", p1Unit: "$3.00 / day", p1Desc: "Quick test & evaluation",
      p7Label: "7 Days", p7Unit: "$1.71 / day", p7Desc: "One full week of access",
      p30Label: "30 Days", p30Unit: "$1.00 / day", p30Desc: "Balanced monthly access", badgePopular: "Popular",
      p90Label: "90 Days", p90Unit: "$0.83 / day", p90Desc: "Best value vs. 3× 30 days", badgeSave: "Save $15",
      copyPlan: "Copy summary",
      summarySub: "Same Windows download · No automatic renewal · Manual owner verification inside Discord.",
      summaryCta: (label) => `Order ${label} on Discord`,
      guideTitle: "How ordering & setup work",
      guideLead: "Clear, manual verification protects both buyers and staff — no surprise subscriptions and no unsolicited payment links.",
      showcaseNote: "Demos & previews are published in #showcase on Discord", showcaseLink: "View server",
      s1Title: "Join Discord & check live status", s1Body: "Enter via the official invite link, accept the 5 safety rules, and confirm build availability in #status before opening any order.",
      s2Title: "Open a private ticket in #licenses", s2Body: "Pick your duration (1, 7, 30, or 90 days). All payment checks are handled manually inside your private ticket — never in random DMs.",
      s3Title: "Verify the SHA-256 hash & launch", s3Body: "Once approved, use /download and compare the file checksum against the official hash listed below before opening the Windows executable.",
      portalTitle: "Member portal & file verification",
      portalLead: "Preview how Discord access passes work and verify the official Windows executable checksum directly on your PC.",
      passTitle: "Access pass preview",
      passLead: "Generate your code via /pass inside Discord. Paste a ZQ1.… code to inspect its format locally, or load a synthetic sample.",
      passLabel: "Discord pass code", checkPass: "Inspect code", samplePass: "View sample", clearPass: "Clear",
      psWins: "Sample wins", psRate: "Sample rate", psMode: "Verification",
      hashTitle: "SHA-256 file integrity", hashLead: "The ZQZ IA Windows executable is unsigned. Always verify its SHA-256 hash before launching it.",
      copyHash: "Copy SHA-256", copyPs: "Copy PowerShell check", cmdsLabel: "Quick-copy Discord commands",
      supportTitle: "Prepare a private support request",
      supportLead: "Draft a clean message below, copy it in one click, and paste it inside your private ticket on Discord.",
      topicLabel: "Topic", ticketLangLabel: "Message language",
      optTech: "Technical issue", optAccess: "Activation & access", optPay: "Payment or refund", optOther: "Other question",
      msgLabel: "Describe your request",
      msgPlaceholder: "Include your Windows version, any error message, and what you already tried. Never paste passwords or 2FA codes.",
      copyTicket: "Copy request", openDiscord: "Open Discord",
      safetyTitle: "Stay protected", safetyLead: "Our Discord server runs 24/7 native AutoMod, anti-scam link blocking, and role-gated staff channels.",
      saf1: "Staff will never DM you first asking for payments, passwords, 2FA codes, or Discord tokens.",
      saf2: "Keep license keys, receipts, and personal details strictly inside private tickets.",
      saf3: "Executable attachments (.exe, .bat, .ps1, .scr) and scam domains are blocked automatically.",
      saf4: "Always verify the official Owner role badge before trusting any claim or payment instruction.",
      joinCommunity: "Join protected community",
      faqTitle: "Frequently asked questions", faqLead: "Direct answers on trials, licensing, system checks, and project disclaimers.",
      q1: "How do I start with a free trial or buy a plan?",
      a1: "Join our official Discord server, check live status in #status, and run /trial (once per Discord account when the bot is online) or open a private order ticket in #licenses. No plan renews automatically.",
      q2: "Does a paid plan guarantee automatic activation inside the launcher?",
      a2: "Plans control the period during which you can download the ZQZ IA Windows launcher via Discord. Separate launcher activation requirements should always be confirmed directly with the owner inside your ticket before paying.",
      q3: "Why is a SHA-256 checksum listed on this page?",
      a3: "The ZQZ IA Windows executable is unsigned. Verifying its SHA-256 checksum confirms the file you downloaded matches the expected hash and was not modified in transit. Never run executables sent via unsolicited DMs.",
      q4: "What Windows specs or emulator versions are required?",
      a4: "Minimum RAM, GPU, Windows build, and emulator requirements have not been independently verified, and automatic in-app updates are unconfirmed. Ask inside #support or check #changelog before ordering.",
      q5: "Which Discord commands are available once the bot is online?",
      a5: "Store & access commands include /trial, /orders, /mykey, /remaining, /download, and /pass. Moderation, AutoMod, self-roles, and ticket commands are managed directly inside the ZQZ IA server.",
      q6: "Is ZQZ IA affiliated with Supercell?",
      a6: "No. ZQZ IA is an independent project unaffiliated with Supercell. Automation tools can result in account restrictions or suspension; no rank, win rate, or protection against suspension is guaranteed.",
      footerLegal: "Independent project, unaffiliated with Supercell.", backTop: "Back to top",
      copied: "Copied to clipboard",
      invalidPass: "Invalid format. Expected a ZQ1.… code generated by /pass inside Discord.",
      validFormat: "Format matches ZQ1.… — verify authenticity inside Discord with /pass (no server key loaded offline)."
    },
    fr: {
      navPlans: "Offres", navGuide: "Guide", navPortal: "Portail", navSupport: "Support", navFaq: "FAQ", navJoin: "Rejoindre Discord",
      heroTitleA: "Pensé pour", heroTitleB: ".",
      heroLead: "Compare les durées d’accès Windows, teste gratuitement 24h sur Discord quand disponible, vérifie chaque fichier avant ouverture et profite d’un support privé sécurisé.",
      heroCtaPlans: "Voir les offres", heroCtaDiscord: "Rejoindre Discord",
      metaNoRenew: "Sans renouvellement auto", metaVerify: "Hash SHA-256 publié", metaIndep: "Projet indépendant",
      consoleTag: "Statut transparent", stStore: "Site & guides", stLive: "Publié",
      stAutomod: "AutoMod Discord (24/7)", stActive: "Actif", stBuild: "Disponibilité build", stCheck: "Vérifier dans #status",
      stOrders: "Bot de commande", stTickets: "Attendre les boutons",
      noticeLabel: "Avant de payer :", noticeBody: "vérifie toujours la disponibilité et les boutons actifs dans #status et #licenses. Ne paie jamais un DM non sollicité.",
      noticeCta: "Ouvrir le Discord ZQZ IA",
      plansTitle: "Choisis ta durée d’accès",
      plansLead: "Chaque offre donne accès au même téléchargement Windows, sans renouvellement automatique. Confirme les conditions d’activation avec le fondateur avant tout paiement.",
      trialTitle: "Essai gratuit 24 heures", trialDesc: "Une fois par compte Discord. Utilise /trial sur le serveur quand le bot de commande est en ligne.", copyTrial: "Copier /trial",
      p1Label: "1 Jour", p1Unit: "3,00 $ / jour", p1Desc: "Test rapide",
      p7Label: "7 Jours", p7Unit: "1,71 $ / jour", p7Desc: "Une semaine complète",
      p30Label: "30 Jours", p30Unit: "1,00 $ / jour", p30Desc: "Équilibre mensuel", badgePopular: "Populaire",
      p90Label: "90 Jours", p90Unit: "0,83 $ / jour", p90Desc: "Meilleur tarif vs 3× 30 jours", badgeSave: "−15 $",
      copyPlan: "Copier le résumé",
      summarySub: "Même téléchargement Windows · Sans renouvellement auto · Vérification manuelle sur Discord.",
      summaryCta: (label) => `Commander ${label} sur Discord`,
      guideTitle: "Comment commander & démarrer",
      guideLead: "Une vérification manuelle claire protège acheteurs et staff — aucun abonnement caché et aucun lien de paiement en DM.",
      showcaseNote: "Démos et aperçus publiés dans #showcase sur Discord", showcaseLink: "Voir le serveur",
      s1Title: "Rejoins Discord et vérifie #status", s1Body: "Passe par l’invitation officielle, accepte les 5 règles et vérifie la disponibilité avant d’ouvrir une commande.",
      s2Title: "Ouvre un ticket privé dans #licenses", s2Body: "Choisis ta durée (1, 7, 30 ou 90 jours). Tous les paiements sont vérifiés manuellement dans le ticket — jamais en DM.",
      s3Title: "Vérifie le SHA-256 avant de lancer", s3Body: "Une fois validé, utilise /download et compare l’empreinte du fichier avec le hash officiel ci-dessous avant ouverture.",
      portalTitle: "Portail membre & vérification",
      portalLead: "Prévisualise le format des pass Discord et contrôle l’intégrité du fichier Windows directement sur ton PC.",
      passTitle: "Aperçu du pass d’accès",
      passLead: "Génère ton code via /pass sur Discord. Colle un code ZQ1.… pour vérifier son format localement, ou charge un exemple synthétique.",
      passLabel: "Code pass Discord", checkPass: "Vérifier le format", samplePass: "Voir un exemple", clearPass: "Effacer",
      psWins: "Victoires (ex.)", psRate: "Taux (ex.)", psMode: "Vérification",
      hashTitle: "Intégrité SHA-256", hashLead: "L’exécutable Windows ZQZ IA n’est pas signé. Vérifie toujours son empreinte SHA-256 avant de l’ouvrir.",
      copyHash: "Copier SHA-256", copyPs: "Copier commande PowerShell", cmdsLabel: "Commandes Discord à copier",
      supportTitle: "Préparer un message de support",
      supportLead: "Rédige une demande claire ci-dessous, copie-la en un clic puis colle-la dans ton ticket privé sur Discord.",
      topicLabel: "Sujet", ticketLangLabel: "Langue du message",
      optTech: "Problème technique", optAccess: "Activation & accès", optPay: "Paiement ou remboursement", optOther: "Autre question",
      msgLabel: "Décris ta demande",
      msgPlaceholder: "Indique ta version Windows, le message d’erreur et ce que tu as déjà essayé. Ne partage jamais de mot de passe ni code 2FA.",
      copyTicket: "Copier la demande", openDiscord: "Ouvrir Discord",
      safetyTitle: "Reste protégé", safetyLead: "Notre Discord tourne avec AutoMod natif 24/7, blocage des liens arnaques et salons staff verrouillés.",
      saf1: "Le staff ne te DM jamais en premier pour demander un paiement, mot de passe, code 2FA ou token.",
      saf2: "Garde tes clés, reçus et infos personnelles uniquement dans les tickets privés.",
      saf3: "Les exécutables (.exe, .bat, .ps1, .scr) et domaines d’arnaque sont bloqués automatiquement.",
      saf4: "Vérifie toujours le badge officiel Owner avant de suivre une consigne de paiement.",
      joinCommunity: "Rejoindre la communauté protégée",
      faqTitle: "Questions fréquentes", faqLead: "Réponses claires sur l’essai, les licences, la vérification et les avertissements.",
      q1: "Comment démarrer un essai gratuit ou commander ?",
      a1: "Rejoins le serveur Discord officiel, vérifie #status puis utilise /trial (1 fois par compte quand le bot est en ligne) ou ouvre un ticket dans #licenses. Aucun renouvellement automatique.",
      q2: "Une offre payante garantit-elle l’activation automatique dans le launcher ?",
      a2: "Les offres définissent la période de téléchargement du launcher Windows ZQZ IA via Discord. Vérifie toujours les conditions d’activation séparées auprès du fondateur dans ton ticket avant de payer.",
      q3: "Pourquoi afficher un hash SHA-256 ici ?",
      a3: "L’exécutable Windows ZQZ IA n’est pas signé. Comparer son empreinte SHA-256 garantit que le fichier téléchargé n’a pas été altéré. N’exécute jamais un fichier envoyé en DM.",
      q4: "Quelle configuration Windows ou émulateur faut-il ?",
      a4: "Les prérequis exacts (RAM, GPU, build Windows, émulateur) ne sont pas vérifiés indépendamment, et les mises à jour automatiques ne sont pas confirmées. Demande dans #support ou consulte #changelog.",
      q5: "Quelles commandes Discord existent quand le bot est en ligne ?",
      a5: "Commandes boutique : /trial, /orders, /mykey, /remaining, /download et /pass. AutoMod, sécurité anti-raid, rôles-boutons et tickets sont intégrés directement sur le serveur ZQZ IA.",
      q6: "ZQZ IA est-il affilié à Supercell ?",
      a6: "Non. ZQZ IA est un projet indépendant non affilié à Supercell. L’automatisation peut entraîner des restrictions ou une suspension ; aucun rang, winrate ni protection n’est garanti.",
      footerLegal: "Projet indépendant, non affilié à Supercell.", backTop: "Haut de page",
      copied: "Copié dans le presse-papiers",
      invalidPass: "Format invalide. Attendu : un code ZQ1.… généré via /pass sur Discord.",
      validFormat: "Format ZQ1.… valide — vérifie la signature directement via /pass sur Discord."
    }
  };

  let lang = localStorage.getItem("zqz_lang") === "fr" ? "fr" : "en";
  let selectedPlan = "30";

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(I18N[lang].copied);
  }

  function updatePlanSummary() {
    const p = PLANS[selectedPlan];
    const label = lang === "fr" ? p.frLabel : p.enLabel;
    document.getElementById("summaryTitle").textContent = `${label} — $${p.price} USD`;
    document.getElementById("summarySub").textContent = I18N[lang].summarySub;
    document.getElementById("summaryCta").textContent = I18N[lang].summaryCta(label);
    document.querySelectorAll(".plan-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.plan === selectedPlan ? "true" : "false");
    });
  }

  function applyLang(next) {
    lang = next;
    localStorage.setItem("zqz_lang", lang);
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof dict[key] === "string") el.textContent = dict[key];
    });
    document.getElementById("ticketMsg").placeholder = dict.msgPlaceholder;
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });
    updatePlanSummary();
  }

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.addEventListener("click", () => applyLang(b.dataset.lang));
  });

  document.querySelectorAll(".plan-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPlan = btn.dataset.plan;
      updatePlanSummary();
    });
  });

  document.getElementById("copyTrialBtn").addEventListener("click", () => copyText("/trial"));
  document.getElementById("copyPlanBtn").addEventListener("click", () => {
    const p = PLANS[selectedPlan];
    const label = lang === "fr" ? p.frLabel : p.enLabel;
    copyText(`ZQZ IA order interest: ${label} ($${p.price} USD) — checking #status first.`);
  });
  document.getElementById("copyHashBtn").addEventListener("click", () => copyText(SHA256));
  document.getElementById("copyPsBtn").addEventListener("click", () =>
    copyText('Get-FileHash ".\\ZQZ-IA.exe" -Algorithm SHA256')
  );

  document.querySelectorAll(".cmd-chip").forEach((chip) => {
    chip.addEventListener("click", () => copyText(chip.dataset.cmd));
  });

  // Member pass preview
  const passInput = document.getElementById("passInput");
  const passOutput = document.getElementById("passOutput");
  const passFeedback = document.getElementById("passFeedback");

  document.getElementById("samplePassBtn").addEventListener("click", () => {
    passInput.value = "ZQ1.SAMPLE.PREVIEW";
    document.getElementById("passOrderTitle").textContent =
      lang === "fr" ? "Commande #102 · Active" : "Order #102 · Active";
    document.getElementById("passKindTag").textContent =
      lang === "fr" ? "Aperçu synthétique" : "Synthetic Sample";
    document.getElementById("passMeta").textContent =
      lang === "fr" ? "Fenêtre restante (ex.) : 29j 14h 22m" : "Sample remaining window: 29d 14h 22m";
    passOutput.hidden = false;
    passFeedback.textContent = "";
  });

  document.getElementById("checkPassBtn").addEventListener("click", () => {
    const val = passInput.value.trim();
    if (!val.startsWith("ZQ1.") || val.length < 10) {
      passFeedback.style.color = "#f5b942";
      passFeedback.textContent = I18N[lang].invalidPass;
      passOutput.hidden = true;
      return;
    }
    passFeedback.style.color = "#2ecc71";
    passFeedback.textContent = I18N[lang].validFormat;
    document.getElementById("passOrderTitle").textContent =
      lang === "fr" ? "Format ZQ1 détecté" : "ZQ1 Format Detected";
    document.getElementById("passKindTag").textContent =
      lang === "fr" ? "À vérifier sur Discord" : "Verify on Discord";
    document.getElementById("passMeta").textContent =
      lang === "fr"
        ? "Exécute /pass dans Discord pour la validation cryptographique complète."
        : "Run /pass inside Discord for full cryptographic verification.";
    passOutput.hidden = false;
  });

  document.getElementById("clearPassBtn").addEventListener("click", () => {
    passInput.value = "";
    passFeedback.textContent = "";
    passOutput.hidden = true;
  });

  // Support ticket builder
  const ticketFb = document.getElementById("ticketFeedback");
  document.getElementById("copyTicketBtn").addEventListener("click", () => {
    const topic = document.getElementById("topicSelect").value;
    const tLang = document.getElementById("ticketLangSelect").value;
    const body = document.getElementById("ticketMsg").value.trim() || "(add details)";
    const formatted =
      tLang === "fr"
        ? `[ZQZ IA — Support]\nSujet : ${topic}\nDétails : ${body}`
        : `[ZQZ IA — Support]\nTopic: ${topic}\nDetails: ${body}`;
    copyText(formatted);
    ticketFb.textContent =
      lang === "fr"
        ? "Message copié — colle-le dans ton ticket privé sur Discord."
        : "Copied — paste this into your private ticket on Discord.";
  });

  applyLang(lang);
})();
