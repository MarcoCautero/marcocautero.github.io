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
  let isAuthenticated = false;
  let gameActive = false;

  function setThemeColor(color) {
    if (themeColor) themeColor.content = color;
  }

  function showPage(pageId) {
    const targetPage = pages.find(page => page.dataset.page === pageId);
    if (!targetPage) return;

    siteShell.hidden = false;
    pages.forEach(page => {
      page.hidden = page !== targetPage;
    });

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
    pageCounter.textContent = `${String(pageNumber).padStart(2, '0')} / 04`;
    pageSheet.classList.remove('page-turn');
    void pageSheet.offsetWidth;
    pageSheet.classList.add('page-turn');
    pageSheet.setAttribute('aria-label', `${targetPage.querySelector('h1')?.textContent || 'Page'}, page ${pageNumber} of 4`);
    pageSheet.focus({ preventScroll: true });
  }

  function openGame() {
    if (gameActive) return;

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
    history.replaceState(null, '', '#storia');
    showPage('storia');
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
      showPage('storia');
      openGame();
    } else if (pages.some(page => page.dataset.page === pageId)) {
      setThemeColor('#f7f3e7');
      showPage(pageId);
    }
  });

  window.addEventListener('mim:game-closed', closeGame);

  pageSheet.addEventListener('animationend', event => {
    if (event.animationName === 'paper-turn') {
      pageSheet.classList.remove('page-turn');
    }
  });
});
