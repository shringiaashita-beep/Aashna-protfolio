(() => {
  'use strict';

  const PROPERTIES = [
    {
      id: 'nature',
      name: 'Nature',
      viewsLabel: '975.7K',
      reachLabel: '21.8K',
      viewsVal: 975.7,
      reachVal: 21.8,
      note: 'Flagship viral growth property: 975.7K views and 21.8K reach driven by trend-aligned hospitality Reels and brand-consistent storytelling.'
    },
    {
      id: 'arany',
      name: 'Arany',
      viewsLabel: '199.8K',
      reachLabel: '6.9K',
      viewsVal: 199.8,
      reachVal: 6.9,
      note: 'High-impact resort presence delivering 199.8K views and 6.9K reach via curated Reels, Stories, and visual consistency.'
    },
    {
      id: 'marugh-jaisal',
      name: 'Marugh Jaisal',
      viewsLabel: '55.6K',
      reachLabel: '4.3K',
      viewsVal: 55.6,
      reachVal: 4.3,
      note: 'Desert hospitality storytelling generating 55.6K views and 4.3K reach through destination reels and creator synergy.'
    },
    {
      id: 'dev',
      name: 'Dev',
      viewsLabel: '39.1K',
      reachLabel: '2.6K',
      viewsVal: 39.1,
      reachVal: 2.6,
      note: 'Steady multi-format calendar execution achieving 39.1K views and 2.6K reach across Instagram and Facebook.'
    },
    {
      id: 'saga',
      name: 'Saga',
      viewsLabel: '15.7K',
      reachLabel: '1.7K',
      viewsVal: 15.7,
      reachVal: 1.7,
      note: 'Brand-aligned hospitality posts and reels building 15.7K views and 1.7K reach with booking enquiry support.'
    },
    {
      id: 'sury',
      name: 'Sury',
      viewsLabel: '14.3K',
      reachLabel: '4.2K',
      viewsVal: 14.3,
      reachVal: 4.2,
      note: 'Strong reach-to-view efficiency (4.2K reach across 14.3K views) supported by targeted content and boosting.'
    },
    {
      id: 'marucasa',
      name: 'Marucasa',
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
  if (!prefersReducedMotion) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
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

  /* ---------- Skills Category Filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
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

      const sprite = createTextSprite(prop.name, idx === 0);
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
          const fresh = createTextSprite(PROPERTIES[idx].name, idx === activePropertyIndex);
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
