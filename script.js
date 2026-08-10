/**
 * noxrelay.de
 *
 * Four things happen here: translation, reveal on scroll, the parallax drift on
 * the floating cards, and the header's scrolled state. Everything else is CSS.
 *
 * No framework and no build step, because the site is served by GitHub Pages
 * straight out of this repository. The reference design runs GSAP, ScrollTrigger
 * and Lenis, which is around 450 KB of JavaScript before a single pixel is
 * drawn. The same feel is reachable with transitions, one rAF handler and a
 * position check, so that is what this does. The whole page is under 120 KB.
 */

/* ------------------------------------------------------------- strings --- */
/* Every visible string on the landing page. The legal pages carry both
   languages as real markup instead, because a privacy policy belongs in the
   document where it can be read and indexed, not in a JavaScript literal. */

const STRINGS = {
  de: {
    "meta.title": "Nox Relay | IT, Sound und Events aus Düsseldorf",
    "meta.description":
      "IT-Beratung, Support und Netzwerke für Unternehmen, dazu DJ-Service, Beschallung und Eventtechnik. Nox Relay aus Düsseldorf.",

    "nav.services": "Leistungen",
    "nav.events": "Events",
    "nav.about": "Über uns",
    "nav.contact": "Kontakt",
    "nav.cta": "Anfrage senden",

    "hero.eyebrow": "IT-Dienstleistungen und Eventtechnik aus Düsseldorf",
    "hero.title1": "IT, die läuft.",
    "hero.title2": "Sound, der trägt.",
    "hero.text":
      "Zwei Handwerke, ein Ansprechpartner. Werktags halte ich Netzwerke und Rechner am Laufen, am Wochenende Ton und Licht. Beides mit derselben Sorgfalt, weil in beiden Fällen niemand merken soll, dass es Arbeit war.",
    "hero.cta": "Unverbindlich anfragen",
    "hero.cta2": "Leistungen ansehen",

    "chip1.label": "Reaktionszeit",
    "chip1.value": "< 24 Std",
    "chip2.label": "Einsatzgebiet",
    "chip2.value": "Düsseldorf",
    "chip3.label": "Zwei Bereiche",
    "chip3.value": "IT + Event",

    "it.eyebrow": "Für Unternehmen",
    "it.title": "IT, um die sich jemand kümmert",
    "it.lede":
      "Kleine und mittlere Betriebe brauchen keine eigene IT-Abteilung. Sie brauchen jemanden, der ans Telefon geht und die Sache kennt.",
    "it.1t": "IT-Beratung",
    "it.1b": "Was angeschafft wird, was bleibt und was weg kann. Ohne Verkaufsinteresse an einer bestimmten Marke.",
    "it.2t": "Support und Fehlersuche",
    "it.2b": "Wenn etwas nicht geht: hinfahren, finden, beheben. Und danach aufschreiben, woran es lag.",
    "it.3t": "Netzwerke und Infrastruktur",
    "it.3b": "WLAN, das im ganzen Haus trägt, Verkabelung, die Ordnung hält, Backups, die im Ernstfall auch zurückspielen.",

    "ev.eyebrow": "Für Veranstaltungen",
    "ev.title": "Ton und Licht, die einfach da sind",
    "ev.lede":
      "Vom Firmenabend bis zur Hochzeit. Aufbau, Betreuung während der Veranstaltung und Abbau gehören dazu, nicht auf die Rechnung obendrauf.",
    "ev.1t": "DJ-Service",
    "ev.1b": "Musik, die zum Abend passt und zum Publikum. Absprache vorher, Gespür während.",
    "ev.2t": "Beschallung",
    "ev.2b": "Anlagen für 30 Gäste bis zum Saal. Eingemessen auf den Raum, nicht nach Katalog aufgestellt.",
    "ev.3t": "Licht- und Eventtechnik",
    "ev.3b": "Licht, das Stimmung macht statt zu blenden. Dazu Technik, Kabel und ein Ersatzgerät für den Fall.",

    "how.eyebrow": "Ablauf",
    "how.title": "Wie eine Zusammenarbeit aussieht",
    "how.1t": "Gespräch",
    "how.1b": "Sie schildern, worum es geht. Ich sage, was ich davon übernehmen kann und was nicht.",
    "how.2t": "Angebot",
    "how.2b": "Schriftlich, mit Posten statt Pauschale, damit ersichtlich ist, wofür bezahlt wird.",
    "how.3t": "Umsetzung",
    "how.3b": "Zum vereinbarten Termin. Bei Events inklusive Aufbau, Betreuung und Abbau.",

    "about.eyebrow": "Über uns",
    "about.title": "Nox Relay",
    "about.text1":
      "Nox Relay ist die Marke von Lierenfeld IT & Eventservice, einem Einzelunternehmen aus Düsseldorf. Inhaber ist Jacob Lierenfeld.",
    "about.text2":
      "Die Kombination aus IT und Eventtechnik ist kein Zufall. Beides ist Technik, die zuverlässig laufen muss, während jemand anders im Mittelpunkt steht. Fällt sie aus, merkt es der ganze Raum.",

    "contact.eyebrow": "Kontakt",
    "contact.title": "Erzählen Sie kurz, worum es geht",
    "contact.lede":
      "Eine Nachricht genügt. Antwort in der Regel innerhalb eines Werktags.",
    "contact.name": "Name",
    "contact.email": "E-Mail",
    "contact.subject": "Worum geht es?",
    "contact.subjectIt": "IT-Anfrage",
    "contact.subjectEvent": "Event oder DJ",
    "contact.subjectOther": "Etwas anderes",
    "contact.message": "Nachricht",
    "contact.consent":
      "Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verarbeitet werden. Einzelheiten in der",
    "contact.consentLink": "Datenschutzerklärung",
    "contact.note":
      "Der Versand läuft über den Dienst FormSubmit. Wer das umgehen möchte, schreibt direkt an jacob@noxrelay.de oder ruft an.",
    "contact.submit": "Nachricht senden",
    "contact.direct": "Lieber direkt?",

    "foot.tagline": "IT-Dienstleistungen und Eventtechnik aus Düsseldorf.",
    "foot.navHead": "Seite",
    "foot.legalHead": "Rechtliches",
    "foot.contactHead": "Kontakt",
    "foot.imprint": "Impressum",
    "foot.privacy": "Datenschutz",
    "foot.owner": "Lierenfeld IT & Eventservice · Inhaber: Jacob Lierenfeld",
  },

  en: {
    "meta.title": "Nox Relay | IT, sound and events in Düsseldorf",
    "meta.description":
      "IT consulting, support and networks for businesses, plus DJ service, sound and event technology. Nox Relay, Düsseldorf.",

    "nav.services": "Services",
    "nav.events": "Events",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.cta": "Send an enquiry",

    "hero.eyebrow": "IT services and event technology, Düsseldorf",
    "hero.title1": "IT that stays up.",
    "hero.title2": "Sound that carries.",
    "hero.text":
      "Two trades, one person to call. During the week I keep networks and machines running. At weekends I run sound and lighting. Both get the same attention, because in both cases the job has gone well when nobody noticed it was being done.",
    "hero.cta": "Get in touch",
    "hero.cta2": "See the services",

    "chip1.label": "Response time",
    "chip1.value": "< 24 hrs",
    "chip2.label": "Working area",
    "chip2.value": "Düsseldorf",
    "chip3.label": "Two trades",
    "chip3.value": "IT + Events",

    "it.eyebrow": "For businesses",
    "it.title": "IT that somebody is actually looking after",
    "it.lede":
      "Most small firms do not need an IT department. They need one person who picks up the phone and already knows how their setup is wired.",
    "it.1t": "IT consulting",
    "it.1b": "What to buy, what to keep and what can go. I sell nothing, so there is no brand I am quietly steering you towards.",
    "it.2t": "Support and troubleshooting",
    "it.2b": "Something stops working, I come out, track it down and fix it. Then I write up what it was, so next time it takes ten minutes.",
    "it.3t": "Networks and infrastructure",
    "it.3b": "Wi-Fi that reaches the whole building, cabling that stays tidy, and backups that actually restore.",

    "ev.eyebrow": "For events",
    "ev.title": "Sound and light nobody has to think about",
    "ev.lede":
      "From a work party to a wedding. Setting up, running it on the night and packing down again are part of the job, not extra lines on the invoice.",
    "ev.1t": "DJ service",
    "ev.1b": "Music that suits the occasion and the crowd. We agree the direction beforehand, and I read the room on the night.",
    "ev.2t": "Sound and PA",
    "ev.2b": "Systems for thirty guests or for a full hall, tuned to the room on the day rather than set up straight out of a catalogue.",
    "ev.3t": "Lighting and event technology",
    "ev.3b": "Lighting that sets a mood instead of blinding people, plus the rigging, the cabling, and a spare of anything that matters.",

    "how.eyebrow": "How it works",
    "how.title": "What working together looks like",
    "how.1t": "A conversation",
    "how.1b": "You tell me the situation. I tell you straight what I can take on and what I cannot.",
    "how.2t": "A quote",
    "how.2b": "In writing and itemised rather than one lump sum, so you can see exactly what you are paying for.",
    "how.3t": "The work",
    "how.3b": "On the date we agreed. For events that covers the setup, the night itself and the pack down.",

    "about.eyebrow": "About",
    "about.title": "Nox Relay",
    "about.text1":
      "Nox Relay is the trading name of Lierenfeld IT & Eventservice, a one-person business in Düsseldorf run by Jacob Lierenfeld.",
    "about.text2":
      "Putting IT and event technology together is not an accident. Both are equipment that has to keep working while somebody else is the centre of attention. When it fails, the whole room finds out.",

    "contact.eyebrow": "Contact",
    "contact.title": "Tell me what you need",
    "contact.lede": "A short message is plenty. You will normally hear back within one working day.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.subject": "What is it about?",
    "contact.subjectIt": "An IT question",
    "contact.subjectEvent": "An event or DJ booking",
    "contact.subjectOther": "Something else",
    "contact.message": "Message",
    "contact.consent":
      "I agree to my details being used to answer this enquiry. What that means is set out in the",
    "contact.consentLink": "privacy policy",
    "contact.note":
      "This form is delivered by a service called FormSubmit. If you would rather it went nowhere near a third party, email jacob@noxrelay.de or pick up the phone.",
    "contact.submit": "Send message",
    "contact.direct": "Prefer to skip the form?",

    "foot.tagline": "IT and event technology, based in Düsseldorf.",
    "foot.navHead": "Page",
    "foot.legalHead": "Legal",
    "foot.contactHead": "Contact",
    "foot.imprint": "Imprint",
    "foot.privacy": "Privacy",
    "foot.owner": "Lierenfeld IT & Eventservice · Owner: Jacob Lierenfeld",
  },
};

const STORAGE_KEY = "nox-lang";
const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --------------------------------------------------------- translation --- */

function setLang(lang) {
  const dict = STRINGS[lang] ?? STRINGS.de;

  /* The attribute matters as much as the text. Screen readers pick a voice from
     it and browsers offer to translate based on it, so leaving it at "de" on an
     English page is a bug even when every visible string is right. */
  root.lang = lang;

  for (const el of document.querySelectorAll("[data-i18n]")) {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.textContent = value;
  }
  for (const el of document.querySelectorAll("[data-i18n-placeholder]")) {
    const value = dict[el.dataset.i18nPlaceholder];
    if (value !== undefined) el.placeholder = value;
  }

  /* The legal pages have their own titles and share this script, so they say so
     on <html> rather than inheriting the landing page's. Without this, opening
     the privacy policy and switching language retitled the tab "IT, sound and
     events in Düsseldorf", which is the wrong page and the wrong bookmark. */
  const pageTitle = root.dataset[lang === "de" ? "titleDe" : "titleEn"];
  const pageDesc = root.dataset[lang === "de" ? "descDe" : "descEn"];

  const title = pageTitle ?? dict["meta.title"];
  if (title) document.title = title;

  const desc = pageDesc ?? dict["meta.description"];
  if (desc) document.querySelector('meta[name="description"]')?.setAttribute("content", desc);

  /* The legal pages hold both languages as real markup rather than as strings,
     so switching there is a matter of which block is shown. */
  for (const block of document.querySelectorAll("[data-lang-block]")) {
    block.hidden = block.dataset.langBlock !== lang;
  }

  for (const button of document.querySelectorAll("[data-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  }

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* Private mode. The choice still applies to this page, it just will not be
       remembered, which beats throwing on a click. */
  }
}

function initialLang() {
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
  if (saved === "de" || saved === "en") return saved;
  return (navigator.language || "de").toLowerCase().startsWith("en") ? "en" : "de";
}

for (const button of document.querySelectorAll("[data-lang]")) {
  button.addEventListener("click", () => setLang(button.dataset.lang));
}

/* The "read it in German" button inside the English legal text. Separate from
   the DE/EN pair because it is a one-way link, not a toggle: giving it
   data-lang would have it announced as pressed or unpressed alongside them. */
for (const button of document.querySelectorAll("[data-switch-lang]")) {
  button.addEventListener("click", () => setLang(button.dataset.switchLang));
}

/* -------------------------------------------------------------- motion --- */

const header = document.querySelector(".site-header");

/* Deliberately a position check rather than an IntersectionObserver.
 *
 * The observer coalesces callbacks, so anything that enters and leaves between
 * two ticks never reports and stays invisible forever. Fast scrolling, a deep
 * link and the End key all reproduce it, silently and permanently, on a page
 * whose only job is to be read. A position cannot be missed. */
const pending = reduced ? [] : [...document.querySelectorAll(".reveal")];
if (reduced) for (const el of document.querySelectorAll(".reveal")) el.classList.add("is-in");

let queued = false;

function onScroll() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;

    header?.classList.toggle("is-stuck", scrollY > 10);

    const limit = innerHeight * 0.88;
    for (let i = pending.length - 1; i >= 0; i--) {
      const el = pending[i];
      if (el.getBoundingClientRect().top >= limit) continue;
      /* Items inside the same group step in one after another, capped so a long
         list does not end with somebody waiting on the last card. */
      const delay = Number(el.dataset.delay ?? 0);
      el.style.transitionDelay = `${Math.min(delay, 4) * 70}ms`;
      el.classList.add("is-in");
      pending.splice(i, 1);
    }
  });
}

addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll, { passive: true });
addEventListener("load", onScroll);

/* The floating cards drift against the pointer.
 *
 * The reference site does this with GSAP; the maths is the same and the whole
 * thing is a transform, so it costs one rAF and no library. Strength is per
 * element, so the nearer cards move further and the set reads as depth rather
 * than as one sheet sliding about. Skipped entirely on touch, where there is no
 * pointer to follow, and under reduced motion. */
const floaters = reduced ? [] : [...document.querySelectorAll("[data-drift]")];
const finePointer = matchMedia("(pointer: fine)").matches;

if (floaters.length && finePointer) {
  let px = 0;
  let py = 0;
  let ticking = false;

  addEventListener("pointermove", (e) => {
    px = (e.clientX / innerWidth - 0.5) * 2;
    py = (e.clientY / innerHeight - 0.5) * 2;
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      for (const el of floaters) {
        const s = Number(el.dataset.drift) || 1;
        el.style.transform = `translate3d(${(-px * s * 14).toFixed(2)}px, ${(-py * s * 14).toFixed(2)}px, 0)`;
      }
    });
  }, { passive: true });
}

/* ------------------------------------------------------------------------ */

setLang(initialLang());
onScroll();

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
