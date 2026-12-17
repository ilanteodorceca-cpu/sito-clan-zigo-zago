/**
 * Netlify Function: legge il feed pubblico iCal (.ics) di Google Calendar
 * lato server, evitando errori 403 dovuti a cookie/account Workspace nel browser.
 *
 * Endpoint: /.netlify/functions/calendar
 */

const CALENDAR_ICS_URL =
  "https://calendar.google.com/calendar/ical/gruppo.scout.ferrara6%40gmail.com/public/basic.ics";

function unfoldIcsLines(rawText) {
  return rawText.replace(/\r\n/g, "\n").replace(/\r/g, "\n").replace(/\n[ \t]/g, "");
}

function unescapeIcsText(val) {
  return String(val || "")
    .replace(/\\n/gi, "\n")
    .replace(/\\,/g, ",")
    .replace(/\\;/g, ";")
    .replace(/\\\\/g, "\\")
    .trim();
}

function parseIcsDate(rawVal) {
  if (!rawVal) return null;
  const val = rawVal.trim();

  // Formato solo data: YYYYMMDD (es. 20261219)
  const dateOnly = val.match(/^(\d{4})(\d{2})(\d{2})$/);
  if (dateOnly) {
    return {
      iso: `${dateOnly[1]}-${dateOnly[2]}-${dateOnly[3]}`,
      allDay: true,
      time: null
    };
  }

  // Formato data+ora: YYYYMMDDTHHMMSS(Z)
  const dateTime = val.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/);
  if (dateTime) {
    const [, y, m, d, hh, mm, ss, z] = dateTime;
    if (z === "Z") {
      const utcDate = new Date(Date.UTC(+y, +m - 1, +d, +hh, +mm, +ss));
      const parts = new Intl.DateTimeFormat("sv-SE", {
        timeZone: "Europe/Rome",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(utcDate);
      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      return {
        iso: `${map.year}-${map.month}-${map.day}`,
        allDay: false,
        time: `${map.hour}:${map.minute}`
      };
    }

    return {
      iso: `${y}-${m}-${d}`,
      allDay: false,
      time: `${hh}:${mm}`
    };
  }

  return null;
}

function subtractOneDay(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d - 1));
  return dt.toISOString().slice(0, 10);
}

function parseIcsEvents(rawText) {
  const lines = unfoldIcsLines(rawText).split("\n");
  const events = [];
  let current = null;

  for (const line of lines) {
    if (line === "BEGIN:VEVENT") {
      current = {};
      continue;
    }
    if (line === "END:VEVENT") {
      if (current && current.status !== "CANCELLED" && current.start && current.summary) {
        // Negli eventi all-day iCal, DTEND è esclusivo (il giorno dopo la fine)
        let endIso = current.end ? current.end.iso : current.start.iso;
        if (current.start.allDay && current.end && endIso > current.start.iso) {
          endIso = subtractOneDay(endIso);
        }
        events.push({
          id: current.uid || `${current.start.iso}-${current.summary}`,
          title: current.summary,
          startDate: current.start.iso,
          endDate: endIso,
          allDay: current.start.allDay,
          startTime: current.start.time,
          endTime: current.end && !current.start.allDay ? current.end.time : null,
          location: current.location || "",
          description: current.description || ""
        });
      }
      current = null;
      continue;
    }
    if (!current) continue;

    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;

    const propFull = line.slice(0, colonIdx);
    const propName = propFull.split(";")[0].toUpperCase();
    const value = line.slice(colonIdx + 1);

    if (propName === "UID") current.uid = value.trim();
    else if (propName === "STATUS") current.status = value.trim().toUpperCase();
    else if (propName === "SUMMARY") current.summary = unescapeIcsText(value);
    else if (propName === "LOCATION") current.location = unescapeIcsText(value);
    else if (propName === "DESCRIPTION") current.description = unescapeIcsText(value);
    else if (propName === "DTSTART") current.start = parseIcsDate(value);
    else if (propName === "DTEND") current.end = parseIcsDate(value);
  }

  events.sort((a, b) => a.startDate.localeCompare(b.startDate));
  return events;
}

export default async () => {
  try {
    const res = await fetch(CALENDAR_ICS_URL, {
      headers: { "User-Agent": "ClanZigoZagoCalendar/1.0" }
    });

    if (!res.ok) {
      return Response.json(
        { error: "Impossibile leggere il calendario pubblico", status: res.status },
        { status: 502 }
      );
    }

    const icsText = await res.text();
    const events = parseIcsEvents(icsText);

    return Response.json(
      {
        calendar: "gruppo.scout.ferrara6@gmail.com",
        updatedAt: new Date().toISOString(),
        events
      },
      {
        headers: {
          "Cache-Control": "public, max-age=300, stale-while-revalidate=600"
        }
      }
    );
  } catch (err) {
    return Response.json(
      { error: "Errore durante il caricamento del calendario", detail: String(err) },
      { status: 500 }
    );
  }
};
