document.addEventListener('DOMContentLoaded', () => {
  const gate = document.getElementById('access-gate');
  const form = document.getElementById('access-form');
  const keywordInput = document.getElementById('access-keyword');
  const feedback = document.getElementById('access-feedback');
  const siteContent = document.getElementById('site-content');
  const siteShell = document.getElementById('site-shell');
  const pageSheet = document.getElementById('page-sheet');
  const pageCounter = document.getElementById('page-counter');
  const gameLink = document.querySelector('[data-open-game]');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  if (!gate || !form || !keywordInput || !feedback || !siteContent ||
      !siteShell || !pageSheet || !pageCounter || !gameLink) {
    return;
  }

  const pages = Array.from(document.querySelectorAll('[data-page]'));
  const pageLinks = Array.from(document.querySelectorAll('[data-page-link]'));
  const homeLinks = Array.from(document.querySelectorAll('.brand, .home-button'));
  const pageOrder = ['storia', 'contatti', 'galleria'];
  const totalPageCount = pageOrder.length + 1;
  let isAuthenticated = false;
  let gameActive = false;
  let returnPageId = 'storia';
  let currentPageId = pages.find(page => !page.hidden)?.dataset.page || 'storia';
  let swipeStart = null;
  let suppressSwipeClick = false;

  function clearPageTransition() {
    pageSheet.querySelectorAll('.page-transition-card').forEach(card => card.remove());
    pageSheet.classList.remove('arrive-from-left', 'arrive-from-right');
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

    pages.forEach(page => {
      page.hidden = page !== targetPage;
    });
    currentPageId = pageId;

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
    pageCounter.textContent = `${String(pageNumber).padStart(2, '0')} / ${String(totalPageCount).padStart(2, '0')}`;
    pageSheet.setAttribute('aria-label', `${targetPage.querySelector('h1')?.textContent || 'Page'}, page ${pageNumber} of 4`);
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
    pageCounter.textContent = `${String(totalPageCount).padStart(2, '0')} / ${String(totalPageCount).padStart(2, '0')}`;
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
    if (gameActive || event.pointerType !== 'touch' ||
        event.target.closest('a, button, input, textarea, select, [contenteditable="true"]')) {
      swipeStart = null;
      return;
    }
    swipeStart = { x: event.clientX, y: event.clientY };
  });

  pageSheet.addEventListener('pointerup', event => {
    if (!swipeStart || gameActive) return;
    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(deltaX) < 55 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.25) return;

    const currentIndex = pageOrder.indexOf(currentPageId);
    const nextPageId = pageOrder[currentIndex + (deltaX < 0 ? 1 : -1)];
    if (!nextPageId) return;

    suppressSwipeClick = true;
    window.setTimeout(() => {
      suppressSwipeClick = false;
    }, 0);

    if (nextPageId === 'gioco') {
      history.replaceState(null, '', '#gioco');
      setThemeColor('#070914');
      openGame();
    } else {
      history.replaceState(null, '', `#${nextPageId}`);
      setThemeColor('#f7f3e7');
      showPage(nextPageId);
    }
  });

  pageSheet.addEventListener('pointercancel', () => {
    swipeStart = null;
  });

  pageSheet.addEventListener('click', event => {
    if (!suppressSwipeClick) return;
    event.preventDefault();
    event.stopPropagation();
    suppressSwipeClick = false;
  }, true);
});
