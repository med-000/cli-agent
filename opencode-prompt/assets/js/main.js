/* =========================================================
   Kaito Sato — portfolio interactions
   Vanilla JS, no dependencies.
   ========================================================= */
(() => {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  /* -------------------------------------------------------
     Data for case-study dialog
     ------------------------------------------------------- */
  const PROJECTS = {
    aster: {
      kicker: 'Case study — 01 / SaaS',
      title: 'Aster',
      sub: '複雑なデータを、判断できる体験に。マルチテナントの分析 SaaS で、フロントエンド基盤とデザインシステムをゼロから設計しました。',
      year: '2025',
      role: 'Lead Frontend Engineer',
      duration: '8 months',
      letter: 'A.',
      chip: 'Analytics / 2025',
      challenge:
        '複数のデータソースを横断する分析画面は、情報量の多さがそのまま認知負荷になっていました。新規顧客のオンボーディング離脱が課題で、初回セッションでの離脱率は 41%。「機能が多いのに、使い方が分からない」という声が届いていました。',
      approach:
        'まずは 12 名のユーザーインタビューと既存ダッシュボードのヒートマップ分析から開始。情報の優先順位を再定義し、デザインシステムとデータ取得層を同時に再設計しました。ストリーミング SSR とクエリのプリフェッチで、体感速度を大きく改善しています。',
      results: [
        { value: '1.2s', label: 'LCP' },
        { value: '+38%', label: 'Activation' },
        { value: '-64%', label: '問い合わせ' }
      ],
      stack: ['Next.js', 'TypeScript', 'Go', 'BigQuery', 'Terraform', 'Radix UI'],
      note: 'NDA の範囲内で、設計資料の一部を共有できます。'
    },
    kome: {
      kicker: 'Case study — 02 / Streaming',
      title: 'Kome',
      sub: '5 万人が同時に集まるライブ配信プラットフォーム。低遅延と安定性を両立するため、配信パイプラインを再設計しました。',
      year: '2024',
      role: 'Backend / Infrastructure',
      duration: '10 months',
      letter: 'K.',
      chip: 'Live / 2024',
      challenge:
        '同時接続数の増加に伴い、配信開始時の遅延とチャットの取りこぼしが発生。ピーク時の 5 万人接続に耐える構成が急務でした。既存のモノリスなシグナリング処理がボトルネックになっていました。',
      approach:
        'WebRTC の SFU を再選定し、Go 製のシグナリングサーバーを水平スケール可能な形に再実装。Kubernetes の HPA と独自の負荷試験基盤を整備し、ピーク前の自動スケールを実現しました。',
      results: [
        { value: '50k', label: '同時接続' },
        { value: '180ms', label: '平均遅延' },
        { value: '99.98%', label: '稼働率' }
      ],
      stack: ['Go', 'WebRTC', 'Kubernetes', 'Redis', 'Prometheus', 'AWS'],
      note: '負荷試験の設計書と障害対応フローも整備しました。'
    },
    lumen: {
      kicker: 'Case study — 03 / Healthcare',
      title: 'Lumen',
      sub: '予約の不安を取り除く医療予約アプリ。体験を再設計し、離脱の原因を一つずつ削りました。',
      year: '2024',
      role: 'Lead Mobile / Product Design',
      duration: '6 months',
      letter: 'L.',
      chip: 'Healthcare / 2024',
      challenge:
        '医療予約アプリの予約完了率が伸びず、特に初回予約の離脱が課題でした。専門用語と入力ステップの多さが、利用者の不安を増幅させていました。',
      approach:
        '予約フローを 7 ステップから 3 ステップに再設計。React Native で共通 UI を構築し、入力の途中保存と明確なバリデーションを実装しました。デザイナーと週次でユーザビリティテストを回しています。',
      results: [
        { value: '+22%', label: '予約完了' },
        { value: '4.8', label: 'App rating' },
        { value: '-35%', label: '入力時間' }
      ],
      stack: ['React Native', 'TypeScript', 'Node.js', 'Expo', 'Figma'],
      note: '医療系プロダクトのアクセシビリティ要件に対応。'
    },
    atlas: {
      kicker: 'Open source — 04 / Design System',
      title: 'Atlas',
      sub: 'チームの速度を上げる、小さなデザインシステム。アクセシブルなコンポーネント群を OSS で公開しています。',
      year: '2023 —',
      role: 'Creator & Maintainer',
      duration: 'Ongoing',
      letter: '{ }',
      chip: 'Open source / 2023',
      challenge:
        'プロダクトごとに UI が分散し、アクセシビリティの品質もばらついていました。デザイナーとエンジニアが同じ言葉で UI を語れる基盤が必要でした。',
      approach:
        'Radix UI を土台に、トークン、コンポーネント、ドキュメントを一つのリポジトリで管理。Storybook と Vitest による自動テストを整備し、30 名のコントリビューターと運用しています。',
      results: [
        { value: '1.2k', label: 'GitHub stars' },
        { value: '30', label: 'contributors' },
        { value: '98%', label: 'a11y score' }
      ],
      stack: ['TypeScript', 'React', 'Radix UI', 'Storybook', 'Vitest'],
      note: 'MIT ライセンスで公開中。導入相談も歓迎です。'
    }
  };

  /* -------------------------------------------------------
     Header: scroll state + reading progress
     ------------------------------------------------------- */
  const header = doc.getElementById('site-header');
  const progressBar = doc.querySelector('.scroll-progress span');

  const onScroll = () => {
    const y = window.scrollY || 0;
    if (header) header.classList.toggle('is-scrolled', y > 14);
    if (progressBar) {
      const max = doc.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(y / max, 1) : 0;
      progressBar.style.width = (pct * 100).toFixed(2) + '%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------- */
  const menuToggle = doc.querySelector('.menu-toggle');
  const nav = doc.getElementById('nav');

  const setMenu = (open) => {
    if (!menuToggle || !nav) return;
    nav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    doc.body.classList.toggle('menu-open', open);
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      setMenu(!nav.classList.contains('is-open'));
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 960) setMenu(false);
    });
    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });
  }

  /* -------------------------------------------------------
     Active navigation link
     ------------------------------------------------------- */
  const navLinks = Array.from(doc.querySelectorAll('.nav a[href^="#"]'))
    .filter((link) => !link.classList.contains('nav-mobile-cta'));
  const navSections = navLinks
    .map((link) => doc.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);

  if ('IntersectionObserver' in window && navSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-42% 0px -50% 0px', threshold: 0 }
    );
    navSections.forEach((section) => navObserver.observe(section));
  }

  /* -------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------- */
  const revealEls = Array.from(doc.querySelectorAll('[data-reveal]'));

  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -7% 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* -------------------------------------------------------
     Animated counters
     ------------------------------------------------------- */
  const statValues = Array.from(doc.querySelectorAll('.stat-value'));

  const runCounter = (el) => {
    const target = parseFloat(el.dataset.count || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const finalText = target.toFixed(decimals) + suffix;

    if (reduceMotion) {
      el.textContent = finalText;
      return;
    }

    const duration = 1500;
    let start = null;

    const tick = (ts) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(2, -10 * p);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = finalText;
      }
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );
    statValues.forEach((el) => counterObserver.observe(el));
  } else {
    statValues.forEach(runCounter);
  }

  /* -------------------------------------------------------
     Skill tabs
     ------------------------------------------------------- */
  const tabs = Array.from(doc.querySelectorAll('.tab'));

  const activateTab = (tab, focus = false) => {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.classList.toggle('is-active', selected);
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;

      const panel = doc.getElementById(t.getAttribute('aria-controls'));
      if (!panel) return;
      if (selected) {
        panel.hidden = false;
        panel.classList.remove('is-on');
        // force reflow so the bars animate from zero on every switch
        void panel.offsetWidth;
        panel.classList.add('is-on');
      } else {
        panel.hidden = true;
        panel.classList.remove('is-on');
      }
    });
    if (focus) tab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') nextIndex = 0;
      if (e.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex === null) return;
      e.preventDefault();
      activateTab(tabs[nextIndex], true);
    });
  });

  /* -------------------------------------------------------
     Case study dialog
     ------------------------------------------------------- */
  const dialog = doc.getElementById('project-dialog');
  const dialogContent = dialog ? dialog.querySelector('.dialog-content') : null;
  const closeButton = dialog ? dialog.querySelector('.dialog-close') : null;
  let lastTrigger = null;

  const projectTemplate = (project) => `
    <div class="dialog-art art-${project.art}">
      <span class="art-letter">${project.letter}</span>
      <span class="art-chip">${project.chip}</span>
    </div>
    <div class="dialog-body">
      <p class="dialog-kicker">${project.kicker}</p>
      <h3 class="dialog-title" id="dialog-title">${project.title}</h3>
      <p class="dialog-sub">${project.sub}</p>
      <dl class="dialog-meta">
        <div><dt>Year</dt><dd>${project.year}</dd></div>
        <div><dt>Role</dt><dd>${project.role}</dd></div>
        <div><dt>Duration</dt><dd>${project.duration}</dd></div>
      </dl>
      <div class="dialog-section">
        <h4>Challenge</h4>
        <p>${project.challenge}</p>
      </div>
      <div class="dialog-section">
        <h4>Approach</h4>
        <p>${project.approach}</p>
      </div>
      <div class="dialog-results">
        ${project.results
          .map((r) => `<div><b>${r.value}</b><span>${r.label}</span></div>`)
          .join('')}
      </div>
      <div class="dialog-section">
        <h4>Stack</h4>
        <div class="dialog-stack">
          ${project.stack.map((s) => `<span>${s}</span>`).join('')}
        </div>
      </div>
      <div class="dialog-footer">
        <a class="btn btn-primary" href="#contact" data-close-dialog>この話をする <span aria-hidden="true">↗</span></a>
        <p>${project.note}</p>
      </div>
    </div>
  `;

  const openProject = (id, trigger) => {
    const project = PROJECTS[id];
    if (!dialog || !dialogContent || !project) return;

    lastTrigger = trigger || doc.activeElement;
    dialogContent.innerHTML = projectTemplate({ ...project, art: id });
    dialog.scrollTop = 0;
    doc.body.classList.add('dialog-open');

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  };

  const closeDialog = () => {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      doc.body.classList.remove('dialog-open');
    }
  };

  doc.querySelectorAll('[data-project]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      setMenu(false);
      openProject(trigger.dataset.project, trigger);
    });
  });

  if (dialog) {
    if (closeButton) closeButton.addEventListener('click', closeDialog);

    dialog.addEventListener('click', (e) => {
      const closer = e.target.closest('[data-close-dialog]');
      if (closer) {
        closeDialog();
        return;
      }
      // clicking the backdrop (the dialog element itself) closes the modal
      if (e.target === dialog) closeDialog();
    });

    dialog.addEventListener('close', () => {
      doc.body.classList.remove('dialog-open');
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus({ preventScroll: true });
      }
    });
  }

  /* -------------------------------------------------------
     Spotlight follow on cards
     ------------------------------------------------------- */
  if (finePointer) {
    doc.querySelectorAll('.work-card, .principle').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        el.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* -------------------------------------------------------
     Magnetic buttons
     ------------------------------------------------------- */
  if (finePointer && !reduceMotion) {
    doc.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.1}px, ${y * 0.18}px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* -------------------------------------------------------
     Custom cursor (desktop, motion allowed)
     ------------------------------------------------------- */
  if (finePointer && !reduceMotion) {
    const dot = doc.querySelector('.cursor-dot');
    const ring = doc.querySelector('.cursor-ring');

    if (dot && ring) {
      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let ringX = mouseX;
      let ringY = mouseY;
      let started = false;

      doc.addEventListener(
        'pointermove',
        (e) => {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          mouseX = e.clientX;
          mouseY = e.clientY;
          dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
          if (!started) {
            started = true;
            ringX = mouseX;
            ringY = mouseY;
            root.classList.add('has-cursor');
          }
        },
        { passive: true }
      );

      const renderCursor = () => {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        requestAnimationFrame(renderCursor);
      };
      requestAnimationFrame(renderCursor);

      doc.addEventListener('pointerover', (e) => {
        const interactive = e.target.closest('a, button, [role="tab"], .work-card');
        ring.classList.toggle('is-hover', Boolean(interactive));
      });

      doc.addEventListener('mouseleave', () => {
        root.classList.remove('has-cursor');
      });
      doc.addEventListener('mouseenter', () => {
        if (started) root.classList.add('has-cursor');
      });
    }
  }

  /* -------------------------------------------------------
     Tokyo clock
     ------------------------------------------------------- */
  const clock = doc.getElementById('jst-clock');
  if (clock) {
    const formatter = new Intl.DateTimeFormat('ja-JP', {
      timeZone: 'Asia/Tokyo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const updateClock = () => {
      clock.textContent = formatter.format(new Date());
    };
    updateClock();
    window.setInterval(updateClock, 10000);
  }

  /* -------------------------------------------------------
     Copy e-mail
     ------------------------------------------------------- */
  const copyBtn = doc.querySelector('[data-copy]');
  const copyStatus = doc.querySelector('.copy-status');
  let copyTimer = null;

  const writeClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = doc.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    doc.body.appendChild(textarea);
    textarea.select();
    doc.execCommand('copy');
    textarea.remove();
  };

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const value = copyBtn.getAttribute('data-copy');
      window.clearTimeout(copyTimer);
      try {
        await writeClipboard(value);
        copyBtn.textContent = 'コピーしました';
        if (copyStatus) copyStatus.textContent = `${value} をクリップボードにコピーしました。`;
      } catch (error) {
        if (copyStatus) copyStatus.textContent = 'コピーできませんでした。メールアドレスを選択してコピーしてください。';
      }
      copyTimer = window.setTimeout(() => {
        copyBtn.textContent = 'コピー';
      }, 2200);
    });
  }

  /* -------------------------------------------------------
     Footer year
     ------------------------------------------------------- */
  const year = doc.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
