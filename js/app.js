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

  // 5c. Calendario nativo sincronizzato via Netlify Function + toggle Google Embed
  const calendarIframe = document.getElementById("googleCalendarIframe");
  if (calendarIframe && data.links && data.links.googleCalendarEmbed) {
    calendarIframe.src = data.links.googleCalendarEmbed;
  }

   const calDaysGrid = document.getElementById("calDaysGrid");
  const calEventsList = document.getElementById("calEventsList");
  const calMonthLabel = document.getElementById("calMonthLabel");
  const calSidebarTitle = document.getElementById("calSidebarTitle");
  const calSyncStatus = document.getElementById("calSyncStatus");
  const calPrevBtn = document.getElementById("calPrevBtn");
  const calNextBtn = document.getElementById("calNextBtn");
  const calTodayBtn = document.getElementById("calTodayBtn");
  const calViewToggleBtn = document.getElementById("calViewToggleBtn");
  const nativeCalendarView = document.getElementById("nativeCalendarView");
  const googleEmbedView = document.getElementById("googleEmbedView");

  if (calViewToggleBtn && nativeCalendarView && googleEmbedView) {
    let showEmbed = false;
    calViewToggleBtn.addEventListener("click", () => {
      showEmbed = !showEmbed;
      nativeCalendarView.style.display = showEmbed ? "none" : "block";
      googleEmbedView.style.display = showEmbed ? "block" : "none";
      calViewToggleBtn.textContent = showEmbed ? "Vista Calendario Clan" : "Vista Google Embed";
    });
  }

  if (calDaysGrid && calEventsList && calMonthLabel) {
    const now = new Date();
    let viewYear = now.getFullYear();
    let viewMonth = now.getMonth();
    let events = Array.isArray(data.fallbackCalendarEvents) ? data.fallbackCalendarEvents : [];

    const toIso = (y, m, d) =>
      `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

    const formatItalianDate = (iso) => {
      const [y, m, d] = iso.split("-").map(Number);
      return new Intl.DateTimeFormat("it-IT", {
        day: "numeric",
        month: "short",
        year: "numeric"
      }).format(new Date(y, m - 1, d));
    };

    const renderCalendar = () => {
      const monthName = new Intl.DateTimeFormat("it-IT", {
        month: "long",
        year: "numeric"
      }).format(new Date(viewYear, viewMonth, 1));
      calMonthLabel.textContent = monthName;
      if (calSidebarTitle) {
        calSidebarTitle.textContent = `Eventi · ${monthName}`;
      }

      const firstDay = new Date(viewYear, viewMonth, 1);
      // Lunedì = 0 ... Domenica = 6
      const startOffset = (firstDay.getDay() + 6) % 7;
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();
      const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;
      const todayIso = toIso(now.getFullYear(), now.getMonth(), now.getDate());

      calDaysGrid.innerHTML = "";

      for (let i = 0; i < totalCells; i++) {
        let cellYear = viewYear;
        let cellMonth = viewMonth;
        let dayNum = i - startOffset + 1;
        let otherMonth = false;

        if (dayNum <= 0) {
          otherMonth = true;
          dayNum = prevMonthDays + dayNum;
          cellMonth -= 1;
          if (cellMonth < 0) {
            cellMonth = 11;
            cellYear -= 1;
          }
        } else if (dayNum > daysInMonth) {
          otherMonth = true;
          dayNum -= daysInMonth;
          cellMonth += 1;
          if (cellMonth > 11) {
            cellMonth = 0;
            cellYear += 1;
          }
        }

        const cellIso = toIso(cellYear, cellMonth, dayNum);
        const dayEvents = events.filter(
          (ev) => cellIso >= ev.startDate && cellIso <= (ev.endDate || ev.startDate)
        );

        const cell = document.createElement("div");
        cell.className = "cal-day-cell";
        if (otherMonth) cell.classList.add("other-month");
        if (cellIso === todayIso) cell.classList.add("is-today");
        if (dayEvents.length > 0) cell.classList.add("has-event");

        const numEl = document.createElement("span");
        numEl.className = "cal-day-num";
        numEl.textContent = String(dayNum);
        cell.appendChild(numEl);

        dayEvents.slice(0, 2).forEach((ev, idx) => {
          const chip = document.createElement("div");
          chip.className = idx % 2 === 1 ? "cal-event-chip alt" : "cal-event-chip";
          chip.title = ev.title;
          chip.textContent = ev.title;
          cell.appendChild(chip);
        });

        calDaysGrid.appendChild(cell);
      }

      // Lista eventi del mese visualizzato
      const monthStart = toIso(viewYear, viewMonth, 1);
      const monthEnd = toIso(viewYear, viewMonth, daysInMonth);
      const monthEvents = events.filter((ev) => {
        const end = ev.endDate || ev.startDate;
        return ev.startDate <= monthEnd && end >= monthStart;
      });

      calEventsList.innerHTML = "";
      if (monthEvents.length === 0) {
        calEventsList.innerHTML = `<p style="margin:0;color:var(--text-muted);font-size:0.9rem;">Nessun evento in programma per questo mese.</p>`;
      } else {
        monthEvents.forEach((ev) => {
          const end = ev.endDate || ev.startDate;
          const dateLabel =
            end !== ev.startDate
              ? `${formatItalianDate(ev.startDate)} → ${formatItalianDate(end)}`
              : formatItalianDate(ev.startDate);
          const timeLabel = !ev.allDay && ev.startTime ? ` · ${ev.startTime}` : "";
          const locHtml = ev.location
            ? `<div class="cal-event-meta">📍 ${escapeHtml(ev.location)}</div>`
            : "";

          const card = document.createElement("div");
          card.className = "cal-event-item";
          card.innerHTML = `
            <div class="cal-event-date">${escapeHtml(dateLabel + timeLabel)}</div>
            <div class="cal-event-title">${escapeHtml(ev.title)}</div>
            ${locHtml}
          `;
          calEventsList.appendChild(card);
        });
      }
    };

    if (calPrevBtn) {
      calPrevBtn.addEventListener("click", () => {
        viewMonth -= 1;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear -= 1;
        }
        renderCalendar();
      });
    }

    if (calNextBtn) {
      calNextBtn.addEventListener("click", () => {
        viewMonth += 1;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear += 1;
        }
        renderCalendar();
      });
    }

    if (calTodayBtn) {
      calTodayBtn.addEventListener("click", () => {
        viewYear = now.getFullYear();
        viewMonth = now.getMonth();
        renderCalendar();
      });
    }

    renderCalendar();

    // Carica gli eventi live dalla Netlify Function (/.netlify/functions/calendar)
    fetch("/.netlify/functions/calendar")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((payload) => {
        if (payload && Array.isArray(payload.events)) {
          events = payload.events;
          renderCalendar();
          if (calSyncStatus) {
            calSyncStatus.textContent = "● Sincronizzato da Google Calendar";
          }
        }
      })
      .catch(() => {
        if (calSyncStatus) {
          calSyncStatus.textContent =
            window.location.protocol === "file:"
              ? "Anteprima locale (live si aggiorna da Netlify)"
              : "Modalità offline · usa Iscriviti (.ics)";
        }
      });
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
