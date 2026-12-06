document.addEventListener("DOMContentLoaded", () => {
  const data = window.CLAN_DATA || { radioCampoNews: [], attivita: [], pagine: [] };

  // 1. Navbar scroll state (trasparente sull'hero, scura allo scroll)
  const header = document.querySelector(".site-header");
  if (header && !header.classList.contains("solid")) {
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 2. Menu mobile
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Radio Campo ticker (home page)
  const tickerTag = document.getElementById("radioTickerTag");
  const tickerText = document.getElementById("radioTickerText");
  if (tickerTag && tickerText && data.radioCampoNews.length > 0) {
    let idx = 0;
    const renderNews = (item) => {
      tickerTag.textContent = item.tag;
      tickerText.textContent = item.text;
    };
    renderNews(data.radioCampoNews[0]);

    if (data.radioCampoNews.length > 1) {
      setInterval(() => {
        idx = (idx + 1) % data.radioCampoNews.length;
        renderNews(data.radioCampoNews[idx]);
      }, 4500);
    }
  }

  // Helper per creare card attività
  const createActivityCard = (item) => {
    const catClass = `cat-${item.categoria}`;
    const card = document.createElement("article");
    card.className = "activity-card";
    card.innerHTML = `
      <div class="activity-card-top">
        <span class="date-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          ${escapeHtml(item.data)}
        </span>
        <span class="cat-chip ${escapeHtml(catClass)}">${escapeHtml(item.categoriaLabel)}</span>
      </div>
      <div class="activity-card-body">
        <h3>${escapeHtml(item.titolo)}</h3>
        <p>${escapeHtml(item.descrizione)}</p>
        <div class="activity-meta">
          <span>📍 ${escapeHtml(item.luogo)}</span>
          <span class="activity-link" title="${escapeHtml(item.note)}">🎒 Info</span>
        </div>
      </div>
    `;
    return card;
  };

  // 4. Anteprima ultime 3 attività in Home
  const homeGrid = document.getElementById("homeActivitiesGrid");
  if (homeGrid) {
    data.attivita.slice(0, 3).forEach((item) => {
      homeGrid.appendChild(createActivityCard(item));
    });
  }

  // 5. Elenco completo + filtri nella pagina Attività
  const fullGrid = document.getElementById("allActivitiesGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  if (fullGrid) {
    const renderFiltered = (filter) => {
      fullGrid.innerHTML = "";
      const items =
        filter === "tutte"
          ? data.attivita
          : data.attivita.filter((a) => a.categoria === filter);

      if (items.length === 0) {
        fullGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);">Nessuna attività trovata in questa categoria.</p>`;
        return;
      }

      items.forEach((item) => {
        const card = createActivityCard(item);
        // Aggiunge la riga con cosa portare nella pagina completa
        const body = card.querySelector(".activity-card-body");
        const noteEl = document.createElement("p");
        noteEl.style.fontSize = "0.83rem";
        noteEl.style.color = "var(--green-deep)";
        noteEl.style.fontWeight = "600";
        noteEl.style.marginBottom = "0.75rem";
        noteEl.textContent = `Da portare: ${item.note}`;
        body.insertBefore(noteEl, body.querySelector(".activity-meta"));
        fullGrid.appendChild(card);
      });
    };

    renderFiltered("tutte");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderFiltered(btn.dataset.filter || "tutte");
      });
    });
  }

  // 5b. Render elenco Servizi dell'anno (attivita.html)
  const servicesGrid = document.getElementById("servicesGrid");
  if (servicesGrid && Array.isArray(data.servizi)) {
    data.servizi.forEach((srv) => {
      const item = document.createElement("div");
      item.className = "service-item";
      item.innerHTML = `
        <span class="service-icon" aria-hidden="true">${escapeHtml(srv.icon)}</span>
        <span>${escapeHtml(srv.nome)}</span>
      `;
      servicesGrid.appendChild(item);
    });
  }

  // 5c. Link Google Forms e iframe Google Calendar configurabili da js/data.js
  const calendarIframe = document.getElementById("googleCalendarIframe");
  if (calendarIframe && data.links && data.links.googleCalendarEmbed) {
    calendarIframe.src = data.links.googleCalendarEmbed;
  }

  const bindFormButton = (btnId, url) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    if (url && url.trim() !== "") {
      btn.href = url;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
    } else {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const prev = btn.textContent;
        btn.textContent = "Inserisci URL in js/data.js";
        setTimeout(() => {
          btn.textContent = prev;
        }, 2500);
      });
    }
  };

  if (data.links) {
    bindFormButton("btnFormBabboNatale", data.links.formBabboNatale);
    bindFormButton("btnFormCenaNatale", data.links.formCenaNatale);
  }

  // 5d. Pulsanti "Copia" per IBAN e PayPal
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy || "";
      if (!value) return;
      const originalText = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = "Copiato!";
      } catch {
        btn.textContent = "Seleziona e copia";
      }
      setTimeout(() => {
        btn.textContent = originalText;
      }, 2000);
    });
  });

  // 6. Modale di ricerca globale
  const searchOpenBtn = document.getElementById("searchOpenBtn");
  const searchModal = document.getElementById("searchModal");
  const searchCloseBtn = document.getElementById("searchCloseBtn");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  if (searchModal && searchInput && searchResults) {
    const renderResults = (query) => {
      const q = query.trim().toLowerCase();
      const matches = [];

      data.pagine.forEach((p) => {
        if (!q || p.titolo.toLowerCase().includes(q) || p.descrizione.toLowerCase().includes(q)) {
          matches.push({ title: p.titolo, desc: p.descrizione, url: p.url });
        }
      });

      data.attivita.forEach((a) => {
        if (
          !q ||
          a.titolo.toLowerCase().includes(q) ||
          a.descrizione.toLowerCase().includes(q) ||
          a.luogo.toLowerCase().includes(q)
        ) {
          matches.push({
            title: `${a.titolo} (${a.data})`,
            desc: `${a.luogo} · ${a.descrizione}`,
            url: "attivita.html"
          });
        }
      });

      if (matches.length === 0) {
        searchResults.innerHTML = `<p style="padding:1rem;color:var(--text-muted);text-align:center;">Nessun risultato per "${escapeHtml(query)}".</p>`;
        return;
      }

      searchResults.innerHTML = matches
        .slice(0, 8)
        .map(
          (m) => `
          <a class="search-item" href="${escapeHtml(m.url)}">
            <strong>${escapeHtml(m.title)}</strong>
            <span>${escapeHtml(m.desc)}</span>
          </a>
        `
        )
        .join("");
    };

    const openSearch = () => {
      searchModal.classList.add("open");
      renderResults(searchInput.value);
      setTimeout(() => searchInput.focus(), 50);
    };

    const closeSearch = () => {
      searchModal.classList.remove("open");
    };

    if (searchOpenBtn) searchOpenBtn.addEventListener("click", openSearch);
    if (searchCloseBtn) searchCloseBtn.addEventListener("click", closeSearch);

    searchModal.addEventListener("click", (e) => {
      if (e.target === searchModal) closeSearch();
    });

    searchInput.addEventListener("input", () => renderResults(searchInput.value));

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      } else if (e.key === "Escape" && searchModal.classList.contains("open")) {
        closeSearch();
      }
    });
  }

  // 7. Anno dinamico nel footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
