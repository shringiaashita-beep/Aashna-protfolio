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

  /* ---------- Meta Business Suite 17-Post Case Studies ---------- */
  const META_CASE_STUDIES = [
    // Anopura, A Boutique Stay (Jaipur)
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
    {
      propKey: 'anopura',
      property: 'Anopura, A Boutique Stay',
      handle: '@anopura.jaipur • Jamwa Ramgarh',
      date: '29 August',
      format: 'Boosted Wedding Carousel',
      caption: '“The most memorable moments are the ones shared with the people we call our own…”',
      views: '15.3K',
      viewsNum: 15275,
      igViews: 15096,
      fbViews: 179,
      interactions: '447',
      interactionsNum: 447,
      likes: '419',
      comments: '0',
      shares: '11',
      saves: '14',
      follows: 8,
      adNote: 'Meta Ad (Traffic-Anopura | Wedding): 2,036 visits @ ₹0.50/visit (₹1,017.85 spent)',
      featured: true
    },
    {
      propKey: 'anopura',
      property: 'Anopura, A Boutique Stay',
      handle: '@anopura.jaipur • Jamwa Ramgarh',
      date: '13 August',
      format: 'Monsoon Post',
      caption: '“It dances today, my heart, like a peacock it dances, it dances…”',
      views: '12.9K',
      viewsNum: 12905,
      igViews: 12759,
      fbViews: 146,
      interactions: '161',
      interactionsNum: 161,
      likes: '111',
      comments: '1',
      shares: '19',
      saves: '28',
      follows: 0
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
      all: 'All 5 Hospitality Properties (17 Verified Meta Insights)',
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
     1. AMBIENT HERO 3D WEBGL CONSTELLATION & PRISM STAGE
     ========================================================= */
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
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.2, 9.5);

    const ambient = new THREE.AmbientLight(0xf6f2ea, 0.7);
    scene.add(ambient);

    const goldLight = new THREE.PointLight(0xe8bd70, 2.2, 25);
    goldLight.position.set(5, 4, 5);
    scene.add(goldLight);

    const coralLight = new THREE.PointLight(0xf47c66, 1.8, 22);
    coralLight.position.set(-6, -3, 4);
    scene.add(coralLight);

    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(2.4, 0.15, -1.2);
    scene.add(sculptureGroup);

    // Inner faceted hospitality prism
    const coreGeo = new THREE.IcosahedronGeometry(1.45, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xe8bd70,
      metalness: 0.78,
      roughness: 0.24,
      flatShading: true
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    // Outer wireframe orbital ring
    const knotGeo = new THREE.TorusKnotGeometry(2.35, 0.045, 140, 16, 2, 3);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0xf47c66,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    // Orbiting campaign nodes
    const orbitNodes = [];
    const nodeGeo = new THREE.SphereGeometry(0.14, 16, 16);
    for (let i = 0; i < 7; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x4fd1a5 : 0xe8bd70,
        emissive: i % 2 === 0 ? 0x164e3d : 0x5c4213,
        metalness: 0.5,
        roughness: 0.25
      });
      const sphere = new THREE.Mesh(nodeGeo, mat);
      const angle = (i / 7) * Math.PI * 2;
      orbitNodes.push({ mesh: sphere, angle, radius: 3.1 + (i % 2) * 0.45, speed: 0.28 + i * 0.03 });
      sculptureGroup.add(sphere);
    }

    // 3D Starfield / Champagne Dust Particles
    const count = 260;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe8bd70,
      size: 0.065,
      transparent: true,
      opacity: 0.58
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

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
        coreMesh.rotation.y = t * 0.25 + pointerX * 0.4;
        coreMesh.rotation.x = t * 0.14 - pointerY * 0.3;
        knotMesh.rotation.z = -t * 0.16;
        knotMesh.rotation.x = t * 0.1;

        orbitNodes.forEach((node) => {
          const a = node.angle + t * node.speed;
          node.mesh.position.set(
            Math.cos(a) * node.radius,
            Math.sin(a * 1.4) * 0.85,
            Math.sin(a) * node.radius
          );
        });

        particles.rotation.y = t * 0.025 + pointerX * 0.08;
        sculptureGroup.position.y = 0.15 - scrollFactor * 2.1;
        sculptureGroup.position.x = window.innerWidth < 900 ? 0 : 2.4 - scrollFactor * 1.6;
      }

      camera.position.x += (pointerX * 0.45 - camera.position.x) * 0.04;
      camera.position.y += (-pointerY * 0.35 + 0.2 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, -1);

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
