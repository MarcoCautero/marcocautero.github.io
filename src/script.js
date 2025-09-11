// script/script.js
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = Array.from(document.querySelectorAll('nav a[href*="#"]'));
  const sections = Array.from(document.querySelectorAll('section[id]'));

  if (sections.length === 0) return; // niente sezioni: esci

  // Estrae l'id (es: "#about", "index.html#about", o URL completo)
  function extractIdFromHref(href) {
    if (!href) return null;
    const i = href.indexOf('#');
    if (i === -1) return null;
    return href.slice(i + 1);
  }

  // Mostra la sezione target e nasconde le altre
  function showSection(targetId, updateHistory = true) {
    if (!targetId) return;
    let found = false;

    sections.forEach(sec => {
      const active = sec.id === targetId;
      sec.classList.toggle('active', active);
      sec.setAttribute('aria-hidden', active ? 'false' : 'true');
      if (active) found = true;
    });

    // Aggiorna stato "active" nel menu
    navLinks.forEach(link => {
      const id = extractIdFromHref(link.getAttribute('href') || link.href);
      link.classList.toggle('active', id === targetId);
    });

    if (found && updateHistory) {
      // Aggiorna hash senza aggiungere una nuova voce nella history
      history.replaceState(null, '', '#' + targetId);

      // Porta il focus sulla sezione (utile per accessibilità)
      const activeSection = document.getElementById(targetId);
      if (activeSection) {
        if (!activeSection.hasAttribute('tabindex')) {
          activeSection.setAttribute('tabindex', '-1'); // rende focusabile
        }
        activeSection.focus();
      }
    }
  }

  // Click sui link del menu
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const id = extractIdFromHref(link.getAttribute('href') || link.href);
      if (id) showSection(id);
    });
  });

  // All'avvio: se c'è un hash valido nella URL mostra quella sezione, altrimenti mostra la prima
  const initialHash = window.location.hash ? window.location.hash.slice(1) : null;
  if (initialHash && sections.some(s => s.id === initialHash)) {
    showSection(initialHash, false);
  } else {
    showSection(sections[0].id, false);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const pic = document.querySelector('.profile-pic');
  if (!pic) return;
  pic.style.cursor = 'pointer';

  pic.addEventListener('click', (e) => {
    // evita comportamento predefinito se l'immagine è dentro un <a>
    if (e && typeof e.preventDefault === 'function') e.preventDefault();

    const targetId = 'about';
    const about = document.getElementById(targetId);

    // 1) Prova a "cliccare" il link del menu relativo (se esiste)
    const navLink = document.querySelector(`nav a[href*="#${targetId}"]`);
    if (navLink) {
      // dispatch di un MouseEvent per attivare eventuali listener già registrati
      navLink.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      // piccolo delay per permettere al handler di mostrare la sezione, poi focus
      setTimeout(() => {
        if (about) {
          if (!about.hasAttribute('tabindex')) about.setAttribute('tabindex', '-1');
          about.focus();
        }
      }, 80);
      return;
    }

    // 2) Se c'è una funzione globale showSection -> usala
    if (typeof window.showSection === 'function') {
      window.showSection(targetId);
      if (about) {
        setTimeout(() => {
          if (!about.hasAttribute('tabindex')) about.setAttribute('tabindex', '-1');
          about.focus();
        }, 50);
      }
      return;
    }

    // 3) Fallback: mostra manualmente la sezione (se usi .active per mostrare)
    if (about) {
      document.querySelectorAll('section[id]').forEach(s => {
        const isActive = s.id === targetId;
        s.classList.toggle('active', isActive);
        s.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      });
      try { history.replaceState(null, '', '#' + targetId); } catch (err) {}
      about.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (!about.hasAttribute('tabindex')) about.setAttribute('tabindex', '-1');
      about.focus();
      return;
    }

    // 4) Ultima risorsa: cambia l'anchor (causerà comunque reload in alcuni casi)
    location.hash = '#' + targetId;
  });
});


// Expand pubblication abstract
document.addEventListener('DOMContentLoaded', () => {
    const publications = document.querySelectorAll('.publication');

    publications.forEach(pub => {
        const btn = pub.querySelector('.read-more');
        const abstract = pub.querySelector('.pub-abstract');
        if (!btn || !abstract) return;

        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // non chiudere subito col click globale

            const isExpanded = pub.classList.contains('expanded');

            // Chiudi tutte le pubblicazioni prima
            publications.forEach(p => {
                p.classList.remove('expanded');
                const abs = p.querySelector('.pub-abstract');
                if (abs) abs.style.maxHeight = null;
            });

            // Se non era già aperta → aprila
            if (!isExpanded) {
                pub.classList.add('expanded');
                abstract.style.maxHeight = abstract.scrollHeight + "px";
            }
        });
    });

    // Click ovunque sulla pagina → chiudi tutte
    document.addEventListener('click', () => {
        publications.forEach(pub => {
            pub.classList.remove('expanded');
            const abstract = pub.querySelector('.pub-abstract');
            if (abstract) abstract.style.maxHeight = null;
        });
    });
});
