(() => {
  'use strict';

  const PROPERTIES = [
    {
      id: 'nature',
      name: 'Nature Village Resort Pushkar',
      shortName: 'Nature Village',
      viewsLabel: '975.7K',
      reachLabel: '21.8K',
      viewsVal: 975.7,
      reachVal: 21.8,
      note: 'Flagship viral growth property: 975.7K views and 21.8K reach driven by trend-aligned hospitality Reels, wedding carousels, and brand-consistent storytelling.'
    },
    {
      id: 'arany',
      name: 'Aranya by Stories, Jaipur',
      shortName: 'Aranya',
      viewsLabel: '199.8K',
      reachLabel: '6.9K',
      viewsVal: 199.8,
      reachVal: 6.9,
      note: 'High-impact resort presence delivering 199.8K views and 6.9K reach via curated wellness & nature Reels, Stories, and visual consistency.'
    },
    {
      id: 'marugh-jaisal',
      name: 'Marugarh Jaisalmer',
      shortName: 'Marugarh',
      viewsLabel: '55.6K',
      reachLabel: '4.3K',
      viewsVal: 55.6,
      reachVal: 4.3,
      note: 'Desert hospitality storytelling generating 55.6K views and 4.3K reach through destination reels and creator synergy.'
    },
    {
      id: 'dev',
      name: 'Devraj Niwas Udaipur',
      shortName: 'Devraj Niwas',
      viewsLabel: '39.1K',
      reachLabel: '2.6K',
      viewsVal: 39.1,
      reachVal: 2.6,
      note: 'Steady multi-format calendar execution achieving 39.1K views and 2.6K reach across Lake Pichola & heritage Reels on Instagram and Facebook.'
    },
    {
      id: 'saga',
      name: 'Sunflower Saga Jaipur',
      shortName: 'Sunflower Saga',
      viewsLabel: '15.7K',
      reachLabel: '1.7K',
      viewsVal: 15.7,
      reachVal: 1.7,
      note: 'Brand-aligned hospitality posts and reels building 15.7K views and 1.7K reach with booking enquiry support.'
    },
    {
      id: 'sury',
      name: 'Suryaansh Jaisalmer',
      shortName: 'Suryaansh',
      viewsLabel: '14.3K',
      reachLabel: '4.2K',
      viewsVal: 14.3,
      reachVal: 4.2,
      note: 'Strong reach-to-view efficiency (4.2K reach across 14.3K views) supported by targeted content and boosting.'
    },
    {
      id: 'marucasa',
      name: 'Marucasa',
      shortName: 'Marucasa',
      viewsLabel: '9.1K',
      reachLabel: '1.1K',
      viewsVal: 9.1,
      reachVal: 1.1,
      note: 'Boutique property visibility with 9.1K views and 1.1K reach maintained through consistent monthly publishing.'
    }
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activePropertyIndex = 0;
  let activeMetric = 'views';

  /* ---------- Toast Utility ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ---------- Copy Buttons ---------- */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  /* ---------- Mobile Menu ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.setAttribute('aria-hidden', 'true');
      });
    });
  }

  /* ---------- 3D Pointer Tilt Cards ---------- */
  function bindTiltCards(root = document) {
    if (prefersReducedMotion) return;
    root.querySelectorAll('[data-tilt]').forEach((card) => {
      if (card.dataset.tiltBound === '1') return;
      card.dataset.tiltBound = '1';

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 9;
        const ry = (px - 0.5) * 10;
        card.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(4px)`;
        card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      });
    });
  }
  bindTiltCards();

  /* ---------- Meta Business Suite 15-Post Case Studies ---------- */
  const META_CASE_STUDIES = [
    // Anopura, A Boutique Stay (Jaipur) — #1 Best Performing Post
    {
      propKey: 'anopura',
      property: 'Anopura, A Boutique Stay',
      handle: '@anopura.jaipur • Jamwa Ramgarh',
      date: '19 August',
      format: 'Monsoon Post',
      caption: '“Somewhere between the rain and the quiet, you find yourself. Anopura in the monsoon…”',
      views: '86.0K',
      viewsNum: 86044,
      igViews: 85898,
      fbViews: 146,
      interactions: '9.6K',
      interactionsNum: 9643,
      likes: '4.7K',
      comments: '8',
      shares: '3.1K',
      saves: '1.8K',
      follows: 886,
      featured: true
    },
    // Nature Village Resort Pushkar
    {
      propKey: 'nature',
      property: 'Nature Village Resort Pushkar',
      handle: '@naturevillageresort • Ajmer',
      date: '6 October',
      format: 'Instagram Post',
      caption: '“Because every venue earns the word unforgettable…” (7.4K unique viewers)',
      views: '13.6K',
      viewsNum: 13600,
      igViews: 13600,
      fbViews: 0,
      interactions: '200',
      interactionsNum: 200,
      likes: '192',
      comments: '0',
      shares: '1',
      saves: '4',
      follows: 0
    },
    {
      propKey: 'nature',
      property: 'Nature Village Resort Pushkar',
      handle: '@naturevillageresort • Ajmer',
      date: '28 November',
      format: 'Wedding Carousel',
      caption: '“A wedding like no other — swipe through the moments…”',
      views: '8.6K',
      viewsNum: 8595,
      igViews: 8366,
      fbViews: 229,
      interactions: '163',
      interactionsNum: 163,
      likes: '152',
      comments: '0',
      shares: '8',
      saves: '2',
      follows: 0
    },
    {
      propKey: 'nature',
      property: 'Nature Village Resort Pushkar',
      handle: '@naturevillageresort • Ajmer',
      date: '26 November',
      format: 'Carousel Post',
      caption: '“Some mornings begin slowly. Some paths are lit just enough…”',
      views: '6.0K',
      viewsNum: 5957,
      igViews: 5768,
      fbViews: 189,
      interactions: '104',
      interactionsNum: 104,
      likes: '72',
      comments: '0',
      shares: '14',
      saves: '16',
      follows: 2
    },
    {
      propKey: 'nature',
      property: 'Nature Village Resort Pushkar',
      handle: '@naturevillageresort • Ajmer',
      date: '7 October',
      format: 'Monsoon Reel',
      caption: '“A resort where every moment feels like home. Escape the crowds and settle into calm…”',
      views: '4.4K',
      viewsNum: 4385,
      igViews: 3891,
      fbViews: 494,
      interactions: '100',
      interactionsNum: 100,
      likes: '76',
      comments: '0',
      shares: '12',
      saves: '12',
      follows: 3
    },
    {
      propKey: 'nature',
      property: 'Nature Village Resort Pushkar',
      handle: '@naturevillageresort • Ajmer',
      date: '20 October',
      format: 'Poolside Reel',
      caption: '“This is exactly the getaway you and your loved ones deserve. Sun-drenched courtyards…”',
      views: '3.3K',
      viewsNum: 3331,
      igViews: 3145,
      fbViews: 186,
      interactions: '86',
      interactionsNum: 86,
      likes: '56',
      comments: '1',
      shares: '15',
      saves: '12',
      follows: 0
    },
    // Aranya by Stories (Jaipur)
    {
      propKey: 'aranya',
      property: 'Aranya by Stories',
      handle: '@aranyabystories • Jaipur',
      date: '22 September',
      format: 'Wellness Reel',
      caption: '“Slow down, disconnect, and let your mind catch up with your body…”',
      views: '3.5K',
      viewsNum: 3497,
      igViews: 3287,
      fbViews: 210,
      interactions: '233',
      interactionsNum: 233,
      likes: '182',
      comments: '1',
      shares: '21',
      saves: '26',
      follows: 2
    },
    {
      propKey: 'aranya',
      property: 'Aranya by Stories',
      handle: '@aranyabystories • Jaipur',
      date: '16 August',
      format: 'Nature Reel',
      caption: '“Some places remind you that slowing down is also a way of living…”',
      views: '1.2K',
      viewsNum: 1204,
      igViews: 983,
      fbViews: 221,
      interactions: '32',
      interactionsNum: 32,
      likes: '19',
      comments: '2',
      shares: '5',
      saves: '4',
      follows: 3
    },
    {
      propKey: 'aranya',
      property: 'Aranya by Stories',
      handle: '@aranyabystories • Jaipur',
      date: '18 August',
      format: 'Retreat Reel',
      caption: '“Leaving the noise of the city behind for some quiet time!”',
      views: '956',
      viewsNum: 956,
      igViews: 945,
      fbViews: 11,
      interactions: '31',
      interactionsNum: 31,
      likes: '17',
      comments: '9',
      shares: '2',
      saves: '2',
      follows: 0
    },
    // Hotel Devraj Niwas Udaipur
    {
      propKey: 'devraj',
      property: 'Hotel Devraj Niwas Udaipur',
      handle: 'Udaipur, Rajasthan',
      date: '19 August',
      format: 'Monsoon Reel',
      caption: '“Monsoon magic over the City of Lakes. When the skies turn moody and the palace stands timeless…”',
      views: '1.7K',
      viewsNum: 1729,
      igViews: 1264,
      fbViews: 465,
      interactions: '81',
      interactionsNum: 81,
      likes: '71',
      comments: '0',
      shares: '4',
      saves: '6',
      follows: 1
    },
    {
      propKey: 'devraj',
      property: 'Hotel Devraj Niwas Udaipur',
      handle: 'Udaipur, Rajasthan',
      date: '17 June',
      format: 'Heritage Reel',
      caption: '“A blend of heritage, comfort, and timeless charm…”',
      views: '1.4K',
      viewsNum: 1362,
      igViews: 989,
      fbViews: 373,
      interactions: '39',
      interactionsNum: 39,
      likes: '28',
      comments: '0',
      shares: '7',
      saves: '4',
      follows: 0
    },
    {
      propKey: 'devraj',
      property: 'Hotel Devraj Niwas Udaipur',
      handle: 'Udaipur, Rajasthan',
      date: '22 May',
      format: 'Lake Pichola Reel',
      caption: '“10 minutes from your room to this. The Lake Pichola boat ride — some things you just have to see…”',
      views: '1.1K',
      viewsNum: 1103,
      igViews: 721,
      fbViews: 382,
      interactions: '40',
      interactionsNum: 40,
      likes: '24',
      comments: '0',
      shares: '12',
      saves: '4',
      follows: 0
    },
    // The Kablan Resort Ranthambore
    {
      propKey: 'kablan',
      property: 'The Kablan Resort Ranthambore',
      handle: '@kablanresortranthambore',
      date: '24 October',
      format: 'Evening Bonfire Reel',
      caption: '“Some places just hit different. Chilling under the Ranthambore sky, cozying up around a bonfire…”',
      views: '1.5K',
      viewsNum: 1464,
      igViews: 1177,
      fbViews: 287,
      interactions: '48',
      interactionsNum: 48,
      likes: '21',
      comments: '0',
      shares: '21',
      saves: '6',
      follows: 1
    },
    {
      propKey: 'kablan',
      property: 'The Kablan Resort Ranthambore',
      handle: '@kablanresortranthambore',
      date: '2 December',
      format: 'New Year Post',
      caption: '“Still figuring out your New Year plan? Stay • Celebrate • Experience…”',
      views: '1.5K',
      viewsNum: 1454,
      igViews: 1382,
      fbViews: 72,
      interactions: '33',
      interactionsNum: 33,
      likes: '20',
      comments: '0',
      shares: '10',
      saves: '3',
      follows: 1
    },
    {
      propKey: 'kablan',
      property: 'The Kablan Resort Ranthambore',
      handle: '@kablanresortranthambore',
      date: '7 October',
      format: 'Jungle Retreat Reel',
      caption: '“Offline here. Leave the network behind and hold on to the calm of the jungle…”',
      views: '990',
      viewsNum: 990,
      igViews: 924,
      fbViews: 66,
      interactions: '29',
      interactionsNum: 29,
      likes: '21',
      comments: '0',
      shares: '4',
      saves: '4',
      follows: 2
    }
  ];

  const caseGrid = document.getElementById('case-cards-grid');
  const caseSummary = document.getElementById('case-summary-strip');
  const caseFilterBtns = document.querySelectorAll('#case-filter-bar .filter-btn');

  function formatCompact(num) {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return String(num);
  }

  function renderCaseStudies(propFilter = 'all') {
    if (!caseGrid || !caseSummary) return;
    const filtered = propFilter === 'all'
      ? META_CASE_STUDIES
      : META_CASE_STUDIES.filter((item) => item.propKey === propFilter);

    const totalViews = filtered.reduce((sum, item) => sum + item.viewsNum, 0);
    const totalInteractions = filtered.reduce((sum, item) => sum + item.interactionsNum, 0);
    const totalFollows = filtered.reduce((sum, item) => sum + item.follows, 0);

    const labelMap = {
      all: 'All 5 Hospitality Properties (15 Verified Meta Insights)',
      anopura: 'Anopura, A Boutique Stay (Jamwa Ramgarh, Jaipur)',
      nature: 'Nature Village Resort Pushkar (Ajmer)',
      aranya: 'Aranya by Stories (Jaipur, Rajasthan)',
      devraj: 'Hotel Devraj Niwas Udaipur',
      kablan: 'The Kablan Resort Ranthambore'
    };

    caseSummary.innerHTML = `
      <div><strong>${labelMap[propFilter] || 'Filtered Portfolio'}</strong></div>
      <div class="case-summary-stats">
        <span>Posts Shown: <b>${filtered.length}</b></span>
        <span>Combined Views: <b>${formatCompact(totalViews)}</b></span>
        <span>Interactions: <b>${formatCompact(totalInteractions)}</b></span>
        <span>New Follows: <b>+${totalFollows}</b></span>
      </div>
    `;

    caseGrid.innerHTML = '';
    filtered.forEach((item) => {
      const totalPlat = Math.max(1, item.igViews + item.fbViews);
      const igPct = (item.igViews / totalPlat) * 100;

      const card = document.createElement('article');
      card.className = `case-card tilt-card ${item.featured ? 'featured' : ''}`;
      card.setAttribute('data-tilt', '');
      card.innerHTML = `
        <div class="case-card-head">
          <div>
            <div class="case-prop-name">${item.property}</div>
            <div class="case-prop-meta">${item.format} • ${item.date}</div>
          </div>
          <span class="case-views-badge">${item.views} Views</span>
        </div>
        <p class="case-caption">${item.caption}</p>
        <div class="split-bar-wrap">
          <div class="split-bar-labels">
            <span>IG: ${item.igViews.toLocaleString('en-IN')}</span>
            <span>FB: ${item.fbViews.toLocaleString('en-IN')}</span>
          </div>
          <div class="split-bar-track" aria-hidden="true">
            <div class="split-bar-ig" style="width: ${igPct.toFixed(1)}%"></div>
          </div>
        </div>
        ${item.adNote ? `<div class="case-ad-tag">${item.adNote}</div>` : ''}
        <div class="case-metrics-mini">
          <div><strong>${item.interactions}</strong><span>Interact.</span></div>
          <div><strong>${item.likes}</strong><span>Likes</span></div>
          <div><strong>${item.shares}</strong><span>Shares</span></div>
          <div><strong>${item.saves}</strong><span>Saves${item.follows ? ` (+${item.follows}F)` : ''}</span></div>
        </div>
      `;
      caseGrid.appendChild(card);
    });

    bindTiltCards(caseGrid);
  }

  caseFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const prop = btn.getAttribute('data-prop');
      caseFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCaseStudies(prop);
    });
  });

  renderCaseStudies('all');

  /* ---------- Skills Category Filter ---------- */
  const skillFilterBtns = document.querySelectorAll('#skills .filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      skillFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      skillCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        card.classList.toggle('hidden', filter !== 'all' && cat !== filter);
      });
    });
  });

  /* ---------- Property Cards & HUD Sync ---------- */
  const propertyListContainer = document.getElementById('property-cards');
  const hudName = document.getElementById('hud-name');
  const hudViews = document.getElementById('hud-views');
  const hudReach = document.getElementById('hud-reach');
  const hudNote = document.getElementById('hud-note');

  function renderPropertyCards() {
    if (!propertyListContainer) return;
    const maxViews = Math.max(...PROPERTIES.map((p) => p.viewsVal));
    const maxReach = Math.max(...PROPERTIES.map((p) => p.reachVal));

    propertyListContainer.innerHTML = '';
    PROPERTIES.forEach((prop, idx) => {
      const pct = activeMetric === 'views'
        ? Math.max(6, (prop.viewsVal / maxViews) * 100)
        : Math.max(8, (prop.reachVal / maxReach) * 100);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `prop-item ${idx === activePropertyIndex ? 'active' : ''}`;
      btn.innerHTML = `
        <div>
          <div class="prop-name">${prop.name}</div>
          <div class="prop-bar-track">
            <div class="prop-bar-fill" style="width: ${pct.toFixed(1)}%"></div>
          </div>
        </div>
        <div class="prop-metrics">
          <strong>${prop.viewsLabel} Views</strong>
          <span>${prop.reachLabel} Reach</span>
        </div>
      `;
      btn.addEventListener('click', () => selectProperty(idx));
      propertyListContainer.appendChild(btn);
    });
  }

  function selectProperty(idx) {
    activePropertyIndex = idx;
    const prop = PROPERTIES[idx];
    if (hudName) hudName.textContent = prop.name;
    if (hudViews) hudViews.textContent = prop.viewsLabel;
    if (hudReach) hudReach.textContent = prop.reachLabel;
    if (hudNote) hudNote.textContent = prop.note;

    document.querySelectorAll('.prop-item').forEach((el, i) => {
      el.classList.toggle('active', i === idx);
    });
  }

  document.querySelectorAll('.toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeMetric = btn.getAttribute('data-metric');
      document.querySelectorAll('.toggle-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderPropertyCards();
    });
  });

  renderPropertyCards();
  selectProperty(0);

  /* ---------- Recruiter Form (Direct Inbox Delivery + Gmail Web + Mailto) ---------- */
  const OWNER_EMAIL = 'aashnashringi2803@gmail.com';
  const recruiterForm = document.getElementById('recruiter-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('recruiter-submit');
  const gmailBtn = document.getElementById('send-gmail-btn');
  const mailtoBtn = document.getElementById('send-mailto-btn');

  function getInquiryPayload() {
    const name = (document.getElementById('recruiter-name')?.value || '').trim();
    const email = (document.getElementById('recruiter-email')?.value || '').trim();
    const role = (document.getElementById('recruiter-role')?.value || '').trim();
    const msg = (document.getElementById('recruiter-msg')?.value || '').trim();
    const subject = `Interview / Role Inquiry: ${role || 'Digital Marketing Role'}${name ? ` (${name})` : ''}`;
    const body =
      `Hi Aashna,\n\nI reviewed your 3D Digital Marketing portfolio and resume.\n\n` +
      `Sender: ${name || 'Hiring Team'}\n` +
      `Reply Email: ${email || 'Not provided'}\n` +
      `Role: ${role || 'Not specified'}\n\n` +
      `Message:\n${msg || 'We would like to discuss an opportunity with you.'}\n\n` +
      `Best regards,\n${name || 'Hiring Team'}`;
    return { name, email, role, msg, subject, body };
  }

  if (gmailBtn) {
    gmailBtn.addEventListener('click', () => {
      const { subject, body } = getInquiryPayload();
      const gmailUrl =
        `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(OWNER_EMAIL)}` +
        `&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, '_blank', 'noopener');
      showToast('Opening Gmail compose...');
    });
  }

  if (mailtoBtn) {
    mailtoBtn.addEventListener('click', () => {
      const { subject, body } = getInquiryPayload();
      window.location.href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast('Opening your default mail app...');
    });
  }

  if (recruiterForm) {
    recruiterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const { name, email, role, msg, subject } = getInquiryPayload();
      if (formStatus) {
        formStatus.classList.remove('error');
        formStatus.textContent = 'Sending inquiry...';
      }
      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(OWNER_EMAIL)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            role,
            message: msg || 'We would like to discuss an opportunity with you.',
            _subject: subject,
            _replyto: email,
            _template: 'table'
          })
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === 'false' || result.success === false) {
          throw new Error(result.message || 'Direct form endpoint unavailable.');
        }

        recruiterForm.reset();
        if (formStatus) {
          formStatus.textContent =
            'Inquiry sent! Note: On the very first message, check aashnashringi2803@gmail.com to confirm FormSubmit activation.';
        }
        showToast('Inquiry sent to Aashna’s email!');
      } catch {
        if (formStatus) {
          formStatus.classList.add('error');
          formStatus.textContent =
            'Could not send directly right now — click "Open in Gmail Web" or "Default Mail App" above.';
        }
        showToast('Use "Open in Gmail Web" to send immediately.');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* ---------- Three.js Helper: Sprite Label ---------- */
  function createTextSprite(text, highlighted) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 80;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = highlighted ? 'rgba(232, 189, 112, 0.95)' : 'rgba(11, 28, 35, 0.85)';
    ctx.strokeStyle = highlighted ? '#f47c66' : 'rgba(232, 189, 112, 0.45)';
    ctx.lineWidth = 3;

    const r = 16;
    const w = 236;
    const h = 56;
    const x = 10;
    const y = 12;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = highlighted ? '#071318' : '#f6f2ea';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    const mat = new THREE.SpriteMaterial({ map: texture, transparent: true });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(2.15, 0.67, 1);
    return sprite;
  }

  /* ---------- WebGL Availability Check ---------- */
  if (typeof THREE === 'undefined') {
    return;
  }

  /* =========================================================
     1. AMBIENT HERO 3D SOCIAL MEDIA EXECUTIVE STUDIO STAGE
     ========================================================= */
  function createReelPhoneTexture() {
    const c = document.createElement('canvas');
    c.width = 400;
    c.height = 800;
    const ctx = c.getContext('2d');

    // Deep midnight-plum gradient background
    const bg = ctx.createLinearGradient(0, 0, 400, 800);
    bg.addColorStop(0, '#102833');
    bg.addColorStop(0.5, '#192231');
    bg.addColorStop(1, '#09151b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 400, 800);

    // Subtle Instagram/sunset glow inside screen
    const glow = ctx.createRadialGradient(200, 310, 20, 200, 310, 220);
    glow.addColorStop(0, 'rgba(244, 124, 102, 0.42)');
    glow.addColorStop(0.55, 'rgba(232, 189, 112, 0.18)');
    glow.addColorStop(1, 'rgba(16, 40, 51, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 400, 800);

    // Top notch & header
    ctx.fillStyle = '#071318';
    ctx.fillRect(140, 18, 120, 22);

    ctx.fillStyle = '#e8bd70';
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillText('REELS STUDIO • LIVE', 32, 82);

    ctx.fillStyle = '#9db1b8';
    ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('@anopura.jaipur  •  @naturevillageresort', 32, 108);

    // Central Reel play circle
    ctx.strokeStyle = 'rgba(232, 189, 112, 0.85)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(200, 300, 62, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(244, 124, 102, 0.9)';
    ctx.beginPath();
    ctx.moveTo(182, 268);
    ctx.lineTo(234, 300);
    ctx.lineTo(182, 332);
    ctx.closePath();
    ctx.fill();

    // Live KPI pills on reel screen
    const drawMetricRow = (y, label, val, color) => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.fillRect(32, y, 336, 54);
      ctx.fillStyle = color;
      ctx.fillRect(32, y, 6, 54);
      ctx.fillStyle = '#9db1b8';
      ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(label, 54, y + 33);
      ctx.fillStyle = '#f6f2ea';
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(val, 348, y + 34);
      ctx.textAlign = 'left';
    };

    drawMetricRow(420, 'PORTFOLIO VIEWS', '1.4M+', '#e8bd70');
    drawMetricRow(490, 'QUALIFIED LEADS', '130+', '#4fd1a5');
    drawMetricRow(560, 'MONTHLY REELS & POSTS', '150+', '#f47c66');
    drawMetricRow(630, 'META AD COST / VISIT', '₹0.50', '#e8bd70');

    // Bottom engagement bar
    ctx.fillStyle = '#9db1b8';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('IG + FB  •  9.6K INTERACTIONS  •  +886 FOLLOWS', 32, 742);

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createSocialBadgeSprite(title, sub, accentHex) {
    const c = document.createElement('canvas');
    c.width = 320;
    c.height = 112;
    const ctx = c.getContext('2d');

    ctx.fillStyle = 'rgba(8, 22, 29, 0.86)';
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 3;

    const r = 18;
    const x = 8;
    const y = 8;
    const w = 304;
    const h = 96;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accentHex;
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillText(title, 26, 48);

    ctx.fillStyle = '#d3dfe3';
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(sub, 26, 80);

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.92 });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(2.35, 0.82, 1);
    return sprite;
  }

  function createHeartMesh() {
    const s = new THREE.Shape();
    s.moveTo(0, 0.25);
    s.bezierCurveTo(0, 0.25, -0.05, 0.5, -0.32, 0.5);
    s.bezierCurveTo(-0.68, 0.5, -0.68, 0.05, -0.68, 0.05);
    s.bezierCurveTo(-0.68, -0.25, -0.35, -0.52, 0, -0.78);
    s.bezierCurveTo(0.35, -0.52, 0.68, -0.25, 0.68, 0.05);
    s.bezierCurveTo(0.68, 0.05, 0.68, 0.5, 0.32, 0.5);
    s.bezierCurveTo(0.05, 0.5, 0, 0.25, 0, 0.25);

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.16,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.04
    });
    geo.center();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xf47c66,
      emissive: 0x5c1f16,
      metalness: 0.45,
      roughness: 0.25
    });
    return new THREE.Mesh(geo, mat);
  }

  function createPlayButtonMesh() {
    const s = new THREE.Shape();
    s.moveTo(-0.34, 0.42);
    s.lineTo(0.46, 0);
    s.lineTo(-0.34, -0.42);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.14,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.04
    });
    geo.center();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xe8bd70,
      emissive: 0x4d370e,
      metalness: 0.65,
      roughness: 0.22
    });
    return new THREE.Mesh(geo, mat);
  }

  function createHashtagMesh() {
    const group = new THREE.Group();
    const barGeo = new THREE.BoxGeometry(0.11, 0.95, 0.11);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0e3b54,
      metalness: 0.6,
      roughness: 0.22
    });
    const v1 = new THREE.Mesh(barGeo, mat);
    v1.position.x = -0.18;
    v1.rotation.z = -0.16;
    const v2 = new THREE.Mesh(barGeo, mat);
    v2.position.x = 0.18;
    v2.rotation.z = -0.16;
    const h1 = new THREE.Mesh(barGeo, mat);
    h1.rotation.z = Math.PI / 2;
    h1.position.y = 0.18;
    const h2 = new THREE.Mesh(barGeo, mat);
    h2.rotation.z = Math.PI / 2;
    h2.position.y = -0.18;
    group.add(v1, v2, h1, h2);
    return group;
  }

  function createCommentBubbleMesh() {
    const s = new THREE.Shape();
    s.moveTo(-0.45, -0.25);
    s.lineTo(0.45, -0.25);
    s.quadraticCurveTo(0.55, -0.25, 0.55, -0.15);
    s.lineTo(0.55, 0.32);
    s.quadraticCurveTo(0.55, 0.42, 0.45, 0.42);
    s.lineTo(-0.45, 0.42);
    s.quadraticCurveTo(-0.55, 0.42, -0.55, 0.32);
    s.lineTo(-0.55, -0.15);
    s.quadraticCurveTo(-0.55, -0.25, -0.45, -0.25);
    s.lineTo(-0.35, -0.48);
    s.lineTo(-0.15, -0.25);

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.14,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.03,
      bevelThickness: 0.03
    });
    geo.center();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x3b1263,
      metalness: 0.5,
      roughness: 0.25
    });
    return new THREE.Mesh(geo, mat);
  }

  function initAmbientHero3D() {
    const canvas = document.getElementById('hero-3d-canvas');
    if (!canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.15, 10.2);

    scene.add(new THREE.AmbientLight(0xf8f7fc, 0.85));

    const roseLight = new THREE.PointLight(0xfb7185, 2.5, 28);
    roseLight.position.set(6, 5, 6);
    scene.add(roseLight);

    const violetLight = new THREE.PointLight(0xa855f7, 2.2, 26);
    violetLight.position.set(-6, -2, 5);
    scene.add(violetLight);

    const studioGroup = new THREE.Group();
    studioGroup.position.set(0, 0.15, -2.0);
    scene.add(studioGroup);

    // 1. Central 3D Vertical Reel Smartphone (placed in visible gap between hero copy & right deck)
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(-0.35, 0.15, 0.4);
    const bodyGeo = new THREE.BoxGeometry(1.75, 3.45, 0.16);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1a133d,
      metalness: 0.75,
      roughness: 0.2
    });
    const phoneBody = new THREE.Mesh(bodyGeo, bodyMat);
    phoneGroup.add(phoneBody);

    // Instagram-gradient neon rim around smartphone
    const rimEdges = new THREE.EdgesGeometry(bodyGeo);
    const rimLine = new THREE.LineSegments(
      rimEdges,
      new THREE.LineBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.95 })
    );
    phoneGroup.add(rimLine);

    // Glowing 9:16 Reels Studio screen (front & back so rotation always shows content)
    const screenTex = createReelPhoneTexture();
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
    const frontScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.25), screenMat);
    frontScreen.position.z = 0.085;
    phoneGroup.add(frontScreen);

    const backScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.25), screenMat);
    backScreen.position.z = -0.085;
    backScreen.rotation.y = Math.PI;
    phoneGroup.add(backScreen);

    studioGroup.add(phoneGroup);

    // 2. Wide Orbiting Signal Rings spanning the visible viewport
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.028, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0xe1306c, transparent: true, opacity: 0.42 })
    );
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = 0.18;
    studioGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(5.5, 0.024, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.34 })
    );
    ring2.rotation.x = -Math.PI * 0.36;
    ring2.rotation.y = -0.24;
    studioGroup.add(ring2);

    // 3. Extruded 3D Social Media Executive Icons (Heart, Play Reel, Hashtag #, Comment DM, Analytics Bars)
    const heartMesh = createHeartMesh();
    heartMesh.scale.setScalar(0.85);
    studioGroup.add(heartMesh);

    const playMesh = createPlayButtonMesh();
    playMesh.scale.setScalar(0.88);
    studioGroup.add(playMesh);

    const hashtagMesh = createHashtagMesh();
    hashtagMesh.scale.setScalar(1.05);
    studioGroup.add(hashtagMesh);

    const commentMesh = createCommentBubbleMesh();
    commentMesh.scale.setScalar(0.92);
    studioGroup.add(commentMesh);

    const chartGroup = new THREE.Group();
    [0.5, 0.9, 1.35].forEach((h, i) => {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, h, 0.22),
        new THREE.MeshStandardMaterial({
          color: i === 2 ? 0x34d399 : 0xfbbf24,
          emissive: i === 2 ? 0x125e43 : 0x6b4b09,
          metalness: 0.55,
          roughness: 0.22
        })
      );
      bar.position.set((i - 1) * 0.3, h / 2 - 0.45, 0);
      chartGroup.add(bar);
    });
    studioGroup.add(chartGroup);

    // 4. Wide Orbiting Social Media Executive KPI Badges (visible around margins & open areas)
    const badges = [
      { sprite: createSocialBadgeSprite('SOCIAL MEDIA EXEC', 'Instagram & Facebook', '#fb7185'), angle: 0.25, rx: 5.4, ry: 2.3, speed: 0.16 },
      { sprite: createSocialBadgeSprite('1.4M+ VIEWS', 'Reels & Content Strategy', '#fbbf24'), angle: 1.5, rx: 5.8, ry: 2.6, speed: 0.14 },
      { sprite: createSocialBadgeSprite('META ADS MANAGER', '₹0.50 / Profile Visit', '#38bdf8'), angle: 2.8, rx: 5.5, ry: 2.2, speed: 0.17 },
      { sprite: createSocialBadgeSprite('150+ REELS / MO', 'Content Calendars', '#a855f7'), angle: 4.1, rx: 5.9, ry: 2.4, speed: 0.15 },
      { sprite: createSocialBadgeSprite('130+ LEADS', 'Influencers & ROI', '#34d399'), angle: 5.3, rx: 5.2, ry: 2.5, speed: 0.18 }
    ];
    badges.forEach((b) => studioGroup.add(b.sprite));

    // 5. Floating Social Signal Nodes (Instagram Rose, Reels Violet, Meta Blue)
    const signalColors = [0xfb7185, 0xa855f7, 0x38bdf8];
    const signalGroups = signalColors.map((hex) => {
      const count = 65;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 26;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pts = new THREE.Points(
        geo,
        new THREE.PointsMaterial({ color: hex, size: 0.10, transparent: true, opacity: 0.62 })
      );
      scene.add(pts);
      return pts;
    });

    let pointerX = 0;
    let pointerY = 0;

    window.addEventListener('pointermove', (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const scrollFactor = Math.min(1, window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight));

      if (!prefersReducedMotion) {
        phoneGroup.rotation.y = Math.sin(t * 0.45) * 0.55 + pointerX * 0.35;
        phoneGroup.rotation.x = Math.cos(t * 0.35) * 0.1 - pointerY * 0.2;
        phoneGroup.position.y = 0.15 + Math.sin(t * 0.9) * 0.18;

        ring1.rotation.z = t * 0.15;
        ring2.rotation.z = -t * 0.12;

        // Orbit extruded 3D social icons widely across visible screen space
        heartMesh.position.set(Math.cos(t * 0.42) * 4.9, Math.sin(t * 0.65) * 2.2, Math.sin(t * 0.42) * 1.8);
        heartMesh.rotation.y = t * 0.9;

        playMesh.position.set(Math.cos(t * 0.38 + 1.3) * 5.2, Math.sin(t * 0.55 + 1.1) * 2.1, Math.sin(t * 0.38 + 1.3) * 1.8);
        playMesh.rotation.y = -t * 0.75;

        hashtagMesh.position.set(Math.cos(t * 0.36 + 2.7) * 5.0, Math.sin(t * 0.6 + 0.5) * 2.3, Math.sin(t * 0.36 + 2.7) * 1.8);
        hashtagMesh.rotation.y = t * 0.65;
        hashtagMesh.rotation.x = Math.sin(t * 0.5) * 0.25;

        commentMesh.position.set(Math.cos(t * 0.4 + 4.0) * 5.1, Math.sin(t * 0.52 + 2.4) * 2.0, Math.sin(t * 0.4 + 4.0) * 1.8);
        commentMesh.rotation.y = -t * 0.6;

        chartGroup.position.set(Math.cos(t * 0.35 + 5.2) * 4.8, Math.sin(t * 0.48 + 2.0) * 2.1, Math.sin(t * 0.35 + 5.2) * 1.8);
        chartGroup.rotation.y = t * 0.55;

        badges.forEach((b) => {
          const a = b.angle + t * b.speed;
          b.sprite.position.set(
            Math.cos(a) * b.rx,
            Math.sin(a * 1.2) * b.ry,
            Math.sin(a) * 1.5 - 0.5
          );
        });

        signalGroups.forEach((pts, idx) => {
          pts.rotation.y = t * (0.018 + idx * 0.006) + pointerX * 0.05;
        });

        // Subtle vertical parallax on scroll while staying centered across sections
        studioGroup.position.y = 0.15 - Math.sin(scrollFactor * Math.PI) * 0.5;
        studioGroup.position.x = window.innerWidth < 900 ? 0 : Math.sin(scrollFactor * Math.PI) * 0.5;
      }

      camera.position.x += (pointerX * 0.5 - camera.position.x) * 0.04;
      camera.position.y += (-pointerY * 0.35 + 0.15 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, -1.5);

      renderer.render(scene, camera);
    }

    animate();
  }

  /* =========================================================
     2. INTERACTIVE 3D PROPERTY CAMPAIGN MONOLITH STAGE
     ========================================================= */
  function initPropertyStage3D() {
    const canvas = document.getElementById('property-3d-canvas');
    if (!canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return;
    }

    const box = canvas.parentElement;
    const width = box.clientWidth || 640;
    const height = box.clientHeight || 430;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 4.6, 11.2);
    camera.lookAt(0, 1.3, 0);

    scene.add(new THREE.AmbientLight(0xf6f2ea, 0.8));

    const keyLight = new THREE.DirectionalLight(0xe8bd70, 1.4);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xf47c66, 1.6, 25);
    rimLight.position.set(-7, 5, -4);
    scene.add(rimLight);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Architectural base grid & glowing pedestal disc
    const gridHelper = new THREE.GridHelper(13, 18, 0x3b606e, 0x152c36);
    gridHelper.position.y = 0;
    stageGroup.add(gridHelper);

    const ringGeo = new THREE.RingGeometry(4.4, 4.55, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xe8bd70,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = 0.02;
    stageGroup.add(ringMesh);

    const barMeshes = [];
    const labelSprites = [];
    const maxViews = Math.max(...PROPERTIES.map((p) => p.viewsVal));
    const maxReach = Math.max(...PROPERTIES.map((p) => p.reachVal));

    PROPERTIES.forEach((prop, idx) => {
      const spread = (idx - (PROPERTIES.length - 1) / 2) * 1.45;
      const zCurve = Math.abs(idx - 3) * 0.35;

      const geo = new THREE.BoxGeometry(0.86, 1, 0.86);
      // Shift geometry origin to bottom so scaling grows upward cleanly
      geo.translate(0, 0.5, 0);

      const mat = new THREE.MeshStandardMaterial({
        color: idx === 0 ? 0xe8bd70 : 0x255162,
        emissive: idx === 0 ? 0x614412 : 0x0b1f27,
        metalness: 0.55,
        roughness: 0.25,
        transparent: true,
        opacity: 0.92
      });

      const bar = new THREE.Mesh(geo, mat);
      bar.position.set(spread, 0, zCurve);
      bar.userData = { index: idx };
      stageGroup.add(bar);
      barMeshes.push(bar);

      const sprite = createTextSprite(prop.shortName || prop.name, idx === 0);
      sprite.position.set(spread, 1.5, zCurve);
      stageGroup.add(sprite);
      labelSprites.push(sprite);
    });

    // Orbit Drag & Raycaster Click
    let isDragging = false;
    let prevX = 0;
    let targetRotY = -0.15;
    let currentRotY = -0.15;
    let pointerDownPos = { x: 0, y: 0 };

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    canvas.addEventListener('pointerdown', (e) => {
      isDragging = true;
      prevX = e.clientX;
      pointerDownPos = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;

      // Detect clean click (not drag) to select 3D bar
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist < 6) {
        const rect = canvas.getBoundingClientRect();
        if (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        ) {
          mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(mouse, camera);
          const hits = raycaster.intersectObjects(barMeshes);
          if (hits.length > 0) {
            selectProperty(hits[0].object.userData.index);
          }
        }
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      prevX = e.clientX;
      targetRotY += dx * 0.008;
      targetRotY = Math.max(-0.95, Math.min(0.95, targetRotY));
    });

    function handleResize() {
      const w = box.clientWidth;
      const h = Math.max(400, box.clientHeight);
      if (!w) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let lastSelected = -1;

    function animateStage() {
      requestAnimationFrame(animateStage);
      const t = clock.getElapsedTime();

      if (!isDragging && !prefersReducedMotion) {
        targetRotY += Math.sin(t * 0.35) * 0.00055;
      }

      currentRotY += (targetRotY - currentRotY) * 0.08;
      stageGroup.rotation.y = currentRotY;

      barMeshes.forEach((bar, idx) => {
        const prop = PROPERTIES[idx];
        // Use a balanced sqrt scale so 975.7K is dramatic while smaller bars remain clearly clickable
        const rawRatio = activeMetric === 'views'
          ? Math.sqrt(prop.viewsVal / maxViews)
          : Math.sqrt(prop.reachVal / maxReach);

        const targetHeight = Math.max(0.55, rawRatio * 4.35);
        bar.scale.y += (targetHeight - bar.scale.y) * 0.1;

        const isSelected = idx === activePropertyIndex;
        const targetColor = isSelected ? 0xe8bd70 : 0x2a6175;
        const targetEmissive = isSelected ? 0x6b4b13 : 0x0b222b;

        bar.material.color.lerp(new THREE.Color(targetColor), 0.12);
        bar.material.emissive.lerp(new THREE.Color(targetEmissive), 0.12);

        const sprite = labelSprites[idx];
        sprite.position.y = bar.scale.y + 0.55;
      });

      if (lastSelected !== activePropertyIndex) {
        lastSelected = activePropertyIndex;
        labelSprites.forEach((oldSprite, idx) => {
          const fresh = createTextSprite(PROPERTIES[idx].shortName || PROPERTIES[idx].name, idx === activePropertyIndex);
          fresh.position.copy(oldSprite.position);
          stageGroup.remove(oldSprite);
          oldSprite.material.map.dispose();
          oldSprite.material.dispose();
          stageGroup.add(fresh);
          labelSprites[idx] = fresh;
        });
      }

      renderer.render(scene, camera);
    }

    animateStage();
  }

  initAmbientHero3D();
  initPropertyStage3D();
})();
