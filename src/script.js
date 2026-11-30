document.addEventListener('DOMContentLoaded', () => {
  const gate = document.getElementById('access-gate');
  const form = document.getElementById('access-form');
  const keywordInput = document.getElementById('access-keyword');
  const feedback = document.getElementById('access-feedback');
  const siteContent = document.getElementById('site-content');
  const siteShell = document.getElementById('site-shell');
  const pageSheet = document.getElementById('page-sheet');
  const gameLink = document.querySelector('[data-open-game]');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');
  const contactSubmit = contactForm?.querySelector('button[type="submit"]');

  if (!gate || !form || !keywordInput || !feedback || !siteContent ||
      !siteShell || !pageSheet || !gameLink) {
    return;
  }

  if (contactForm && contactFeedback && contactSubmit) {
    contactForm.addEventListener('submit', async event => {
      event.preventDefault();
      if (contactSubmit.disabled) return;

      contactSubmit.disabled = true;
      contactFeedback.dataset.state = 'pending';
      contactFeedback.textContent = 'Sending your message…';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(Object.fromEntries(new FormData(contactForm)))
        });
        const result = await response.json();
        if (!response.ok || (result.success !== true && result.success !== 'true')) {
          throw new Error(result.message || `Form service returned ${response.status}.`);
        }

        contactForm.reset();
        contactFeedback.dataset.state = 'success';
        contactFeedback.textContent = 'Thanks — your message has been sent.';
      } catch (error) {
        contactFeedback.dataset.state = 'error';
        contactFeedback.textContent = 'Your message could not be sent. Please use the email link below.';
        console.error('Unable to send contact form:', error);
      } finally {
        contactSubmit.disabled = false;
      }
    });
  }

  const pages = Array.from(document.querySelectorAll('[data-page]'));
  const pageLinks = Array.from(document.querySelectorAll('[data-page-link]'));
  const homeLinks = Array.from(document.querySelectorAll('.brand, .home-button'));
  const pageOrder = ['storia', 'contatti', 'galleria'];
  let isAuthenticated = false;
  let gameActive = false;
  let returnPageId = 'storia';
  let currentPageId = pages.find(page => !page.hidden)?.dataset.page || 'storia';
  let swipeStart = null;
  let liveSwipe = null;

  function clearPageTransition() {
    pageSheet.querySelectorAll('.page-transition-card').forEach(card => card.remove());
    pageSheet.classList.remove('arrive-from-left', 'arrive-from-right');
  }

  function updatePageNavigation(pageId) {
    const targetPage = pages.find(page => page.dataset.page === pageId);
    if (!targetPage) return;

    pageLinks.forEach(link => {
      const active = link.dataset.pageLink === pageId;
      link.classList.toggle('active', active);
      if (active) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    const pageNumber = Number(targetPage.dataset.pageNumber);
    pageSheet.setAttribute('aria-label', `${targetPage.querySelector('h1')?.textContent || 'Page'}, page ${pageNumber} of 4`);
  }

  function setVisiblePage(pageId) {
    pages.forEach(page => {
      page.hidden = page.dataset.page !== pageId;
    });
  }

  function setThemeColor(color) {
    if (themeColor) themeColor.content = color;
  }

  function showPage(pageId) {
    const targetPage = pages.find(page => page.dataset.page === pageId);
    if (!targetPage) return;

    const previousPage = pages.find(page => page.dataset.page === currentPageId);
    const previousIndex = pageOrder.indexOf(currentPageId);
    const targetIndex = pageOrder.indexOf(pageId);
    const direction = previousIndex === -1 || targetIndex === -1
      ? 0
      : Math.sign(targetIndex - previousIndex);

    siteShell.hidden = false;
    clearPageTransition();
    if (previousPage && previousPage !== targetPage && direction !== 0) {
      const outgoingCard = pageSheet.cloneNode(true);
      outgoingCard.removeAttribute('id');
      outgoingCard.removeAttribute('tabindex');
      outgoingCard.removeAttribute('aria-live');
      outgoingCard.removeAttribute('aria-label');
      outgoingCard.setAttribute('aria-hidden', 'true');
      outgoingCard.classList.remove('arrive-from-left', 'arrive-from-right');
      outgoingCard.classList.add(
        'page-transition-card',
        direction > 0 ? 'leaving-left' : 'leaving-right'
      );
      outgoingCard.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
      outgoingCard.querySelectorAll('[data-page]').forEach(page => {
        if (page.dataset.page !== currentPageId) page.remove();
        else page.hidden = false;
      });
      pageSheet.append(outgoingCard);
      pageSheet.classList.add(direction > 0 ? 'arrive-from-right' : 'arrive-from-left');
    }

    setVisiblePage(pageId);
    currentPageId = pageId;
    updatePageNavigation(pageId);
    pageSheet.focus({ preventScroll: true });
  }

  function openGame() {
    if (gameActive) return;

    returnPageId = currentPageId;
    gameActive = true;
    siteShell.hidden = false;
    siteShell.inert = true;
    siteContent.classList.add('arcade-mode');
    setThemeColor('#070914');
    gameLink.classList.add('active');
    gameLink.setAttribute('aria-current', 'page');
    window.dispatchEvent(new Event('mim:game-open'));
  }

  function closeGame() {
    gameActive = false;
    siteShell.inert = false;
    siteContent.classList.remove('arcade-mode');
    gameLink.classList.remove('active');
    gameLink.removeAttribute('aria-current');
    setThemeColor('#f7f3e7');
    history.replaceState(null, '', `#${returnPageId}`);
    showPage(returnPageId);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const keyword = keywordInput.value.trim().toLowerCase();
    const destination = keyword === 'mim' ? 'storia' : keyword === 'game' ? 'gioco' : null;

    if (!destination) {
      feedback.textContent = 'Nope, not that one. Give it another try.';
      keywordInput.setAttribute('aria-invalid', 'true');
      keywordInput.value = '';
      keywordInput.focus();
      return;
    }

    isAuthenticated = true;
    feedback.textContent = '';
    keywordInput.removeAttribute('aria-invalid');
    gate.hidden = true;
    siteContent.hidden = false;

    if (destination === 'gioco') {
      setThemeColor('#070914');
      history.replaceState(null, '', '#gioco');
      showPage('storia');
      openGame();
    } else {
      setThemeColor('#f7f3e7');
      history.replaceState(null, '', '#storia');
      showPage('storia');
    }
  });

  keywordInput.addEventListener('input', () => {
    keywordInput.removeAttribute('aria-invalid');
    feedback.textContent = '';
  });

  pageLinks.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const pageId = link.dataset.pageLink;
      setThemeColor('#f7f3e7');
      history.replaceState(null, '', `#${pageId}`);
      showPage(pageId);
    });
  });

  homeLinks.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      setThemeColor('#070914');
      history.replaceState(null, '', '#storia');
      showPage('storia');
    });
  });

  gameLink.addEventListener('click', event => {
    event.preventDefault();
    history.replaceState(null, '', '#gioco');
    openGame();
  });

  window.addEventListener('hashchange', () => {
    if (!isAuthenticated) return;

    const pageId = window.location.hash.slice(1);
    if (gameActive) {
      if (pageId !== 'gioco') {
        history.replaceState(null, '', '#gioco');
      }
      return;
    }

    if (pageId === 'gioco') {
      setThemeColor('#070914');
      openGame();
    } else if (pages.some(page => page.dataset.page === pageId)) {
      setThemeColor('#f7f3e7');
      showPage(pageId);
    }
  });

  window.addEventListener('mim:game-closed', closeGame);

  pageSheet.addEventListener('animationend', event => {
    if (event.target === pageSheet &&
        (event.animationName === 'postcard-arrive-from-left' ||
         event.animationName === 'postcard-arrive-from-right')) {
      clearPageTransition();
    }
  });

  pageSheet.addEventListener('pointerdown', event => {
    if (gameActive || liveSwipe || event.pointerType !== 'touch' ||
        event.target.closest('a, button, input, textarea, select, [contenteditable="true"]')) {
      swipeStart = null;
      return;
    }
    swipeStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  });

  function nextPageForSwipe(deltaX) {
    const currentIndex = pageOrder.indexOf(currentPageId);
    return pageOrder[currentIndex + (deltaX < 0 ? 1 : -1)];
  }

  function createOutgoingCard(pageId) {
    const outgoingCard = pageSheet.cloneNode(true);
    outgoingCard.removeAttribute('id');
    outgoingCard.removeAttribute('tabindex');
    outgoingCard.removeAttribute('aria-live');
    outgoingCard.removeAttribute('aria-label');
    outgoingCard.setAttribute('aria-hidden', 'true');
    outgoingCard.classList.remove('arrive-from-left', 'arrive-from-right', 'is-dragging', 'is-settling');
    outgoingCard.classList.add('page-transition-card');
    outgoingCard.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
    outgoingCard.querySelectorAll('[data-page]').forEach(page => {
      if (page.dataset.page !== pageId) page.remove();
      else page.hidden = false;
    });
    pageSheet.append(outgoingCard);
    return outgoingCard;
  }

  function beginLiveSwipe(nextPageId, direction) {
    const outgoingCard = createOutgoingCard(currentPageId);
    setVisiblePage(nextPageId);
    pageSheet.classList.add('is-dragging');
    liveSwipe = {
      fromPageId: currentPageId,
      toPageId: nextPageId,
      direction,
      progress: 0,
      outgoingCard,
      timeoutId: 0
    };
  }

  function updateLiveSwipe(deltaX, deltaY) {
    if (!swipeStart) return;
    if (!liveSwipe) {
      if (Math.abs(deltaX) < 8 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.25) return;
      const nextPageId = nextPageForSwipe(deltaX);
      if (!nextPageId) return;
      beginLiveSwipe(nextPageId, deltaX < 0 ? -1 : 1);
    }

    const width = pageSheet.getBoundingClientRect().width;
    const progress = Math.min(Math.abs(deltaX) / width, 1);
    liveSwipe.progress = progress;
    pageSheet.style.transform = `translateX(${liveSwipe.direction * (1 - progress) * -9}%) scale(${0.97 + progress * 0.03})`;
    liveSwipe.outgoingCard.style.transform = `translateX(${liveSwipe.direction * progress * 22}%) scale(${1 - progress * 0.12}) rotateY(${liveSwipe.direction * progress * -7}deg)`;
    liveSwipe.outgoingCard.style.opacity = String(1 - progress * 0.35);
  }

  function finishLiveSwipe() {
    if (!liveSwipe) return;
    const completedSwipe = liveSwipe;
    clearTimeout(completedSwipe.timeoutId);
    const committed = completedSwipe.progress >= 0.28;
    pageSheet.classList.remove('is-dragging');
    pageSheet.classList.add('is-settling');
    pageSheet.style.transform = committed
      ? 'translateX(0) scale(1)'
      : `translateX(${completedSwipe.direction * -9}%) scale(0.97)`;
    completedSwipe.outgoingCard.style.transform = committed
      ? `translateX(${completedSwipe.direction * 22}%) scale(0.88) rotateY(${completedSwipe.direction * -7}deg)`
      : 'translateX(0) scale(1) rotateY(0)';
    completedSwipe.outgoingCard.style.opacity = committed ? '0' : '1';
    completedSwipe.timeoutId = window.setTimeout(() => completeLiveSwipe(completedSwipe), 320);
    completedSwipe.outgoingCard.dataset.committed = String(committed);
  }

  function completeLiveSwipe(completedSwipe) {
    if (liveSwipe !== completedSwipe) return;
    clearTimeout(completedSwipe.timeoutId);
    const committed = completedSwipe.outgoingCard.dataset.committed === 'true';
    const pageId = committed ? completedSwipe.toPageId : completedSwipe.fromPageId;
    setVisiblePage(pageId);
    currentPageId = pageId;
    pageSheet.querySelectorAll('.page-transition-card').forEach(card => card.remove());
    pageSheet.classList.remove('is-dragging', 'is-settling');
    pageSheet.style.removeProperty('transform');
    liveSwipe = null;

    if (committed) {
      history.replaceState(null, '', `#${pageId}`);
      setThemeColor('#f7f3e7');
      updatePageNavigation(pageId);
      pageSheet.focus({ preventScroll: true });
    }
  }

  window.addEventListener('pointermove', event => {
    if (!swipeStart || event.pointerId !== swipeStart.pointerId || gameActive) return;
    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    if (!liveSwipe && Math.abs(deltaY) > Math.abs(deltaX) * 1.25) {
      swipeStart = null;
      return;
    }
    updateLiveSwipe(deltaX, deltaY);
    if (liveSwipe) event.preventDefault();
  });

  window.addEventListener('pointerup', event => {
    if (!swipeStart || event.pointerId !== swipeStart.pointerId || gameActive) return;
    swipeStart = null;
    if (!liveSwipe) return;
    finishLiveSwipe();
  });

  window.addEventListener('pointercancel', event => {
    if (!swipeStart || event.pointerId !== swipeStart.pointerId) return;
    swipeStart = null;
    if (liveSwipe) {
      liveSwipe.progress = 0;
      finishLiveSwipe();
    }
  });
});
