/**
 * DATI DEL SITO - CLAN ZIGO ZAGO (AGESCI FERRARA 6)
 * -------------------------------------------------------------------------
 * Modifica questo file per aggiornare facilmente:
 * - le news di "Radio Campo"
 * - i servizi individuali dell'anno
 * - i link ai Google Forms e a Google Calendar
 * - il calendario di Uscite & Route
 */

window.CLAN_DATA = {
  // Link esterni (incolla qui gli URL esatti con maiuscole/minuscole corrette)
  links: {
    // Esempio: "https://forms.gle/..."
    formBabboNatale:
      "https://docs.google.com/forms/d/e/1FAIpQLSfqMIkzSGEuJCdELq0hBaFerfEj-hetA5zhEl6eakIUijgjuQ/viewform?usp=publish-editor",
    // Esempio: "https://forms.gle/..."
    formCenaNatale: "https://forms.gle/ETnz32t74DuhmVDs7",
    // Calendario Google pubblico (puoi sostituirlo quando avrai il nuovo link embed)
    googleCalendarEmbed:
      "https://calendar.google.com/calendar/embed?src=gruppo.scout.ferrara6%40gmail.com&ctz=Europe%2FRome&hl=it&showTitle=0&showPrint=0&showCalendars=0",
    googleCalendarIcs:
      "https://calendar.google.com/calendar/ical/gruppo.scout.ferrara6%40gmail.com/public/basic.ics"
  },

  // Eventi mostrati solo come anteprima locale se aperto senza server Netlify (live si aggiornano da solo!)
  fallbackCalendarEvents: [
    {
      title: "Uscita di Clan a Rimini",
      startDate: "2026-12-05",
      endDate: "2026-12-06",
      allDay: true
    },
    {
      title: "Cena di Natale",
      startDate: "2026-12-19",
      endDate: "2026-12-19",
      allDay: true
    },
    {
      title: "Babbo Natale",
      startDate: "2026-12-24",
      endDate: "2026-12-24",
      allDay: true
    },
    {
      title: "Route invernale",
      startDate: "2026-12-27",
      endDate: "2026-12-30",
      allDay: true
    }
  ],


  // News mostrate a rotazione nel box "ULTIME NEWS · Radio Campo"
  radioCampoNews: [
    {
      tag: "Adunata",
      text: "Radio Campo è attiva! Controlla tutte le iniziative e il calendario nella pagina Attività."
    },
    {
      tag: "Natale",
      text: "Cena di Natale Scout il 19 dicembre e consegna regali con Babbo Natale il 24 dicembre!"
    },
    {
      tag: "Route",
      text: "Le iniziative natalizie finanziano la prossima Route estiva del Clan Zigo Zago."
    }
  ],

  // Servizi individuali svolti quest'anno dai Rover e dalle Scolte
  servizi: [
    { icon: "📚", nome: "Doposcuola inclusivo (IBO)" },
    { icon: "⛪", nome: "Catechismo" },
    { icon: "🎭", nome: "Teatro con persone disabili" },
    { icon: "🐺", nome: "R/S in servizio lupetti" },
    { icon: "🤝", nome: "Servizio nella casa circondariale" },
    { icon: "⚜️", nome: "R/S in servizio reparto" },
    { icon: "🏀", nome: "Baskin, basket con persone disabili" },
    { icon: "👵", nome: "Centro anziani" },
    { icon: "🍲", nome: "Mensa Caritas" },
    { icon: "📖", nome: "Doposcuola Immacolata" }
  ],

  // Spazio pronto per eventuali future card Uscite & Route
  attivita: [],

  // Pagine e sezioni indicizzate dalla barra di ricerca (lente nella navbar)
  pagine: [
    {
      titolo: "Home page · Clan Zigo Zago",
      descrizione: "Emblema AGESCI Ferrara 6, Radio Campo e presentazione del Clan.",
      url: "index.html"
    },
    {
      titolo: "Presentazione · Clan Zigo Zago",
      descrizione: "La presentazione in rima del Clan Zigozago di Ferrara 6 (~Cavalpier).",
      url: "index.html#presentazione"
    },
    {
      titolo: "I servizi che svolgiamo quest'anno",
      descrizione: "Impegno volontario settimanale dei Rover e delle Scolte sul territorio.",
      url: "attivita.html#servizi"
    },
    {
      titolo: "Babbo Natale · Consegna regali (24 Dicembre)",
      descrizione: "Iniziativa di autofinanziamento per la Route · Contatto Federico.",
      url: "attivita.html#iniziative-natale"
    },
    {
      titolo: "Cena di Natale Scout (19 Dicembre)",
      descrizione: "Parrocchia San Giuseppe Lavoratore, gioco Affari Tuoi, quote e IBAN.",
      url: "attivita.html#iniziative-natale"
    },
    {
      titolo: "Il Nostro Calendario · Google Calendar",
      descrizione: "Calendario condiviso del gruppo scout Ferrara 6.",
      url: "attivita.html#calendario"
    }
  ]
};
