/**
 * Language switching for noxrelay.de.
 *
 * The previous version swapped three strings: the hero sentence and the two
 * section headings. Everything else, including the headline, the button, all
 * six service cards, the about text and the whole contact form, stayed German,
 * and <html lang> stayed "de" whichever button you pressed. An English visitor
 * got a German page with three English sentences in it, which reads worse than
 * no translation at all.
 *
 * So every piece of visible copy now carries a data-i18n key and both languages
 * are complete. Adding text without adding a key will show up immediately: the
 * string simply will not change when you switch.
 *
 * Impressum and Datenschutz stay German. They are German legal documents and a
 * translation of them would not be the binding one, so offering it would be
 * worse than not.
 */

const STRINGS = {
  de: {
    "meta.title": "Nox Relay | IT, Sound und Events aus Düsseldorf",
    "meta.description":
      "IT-Beratung, Support und Netzwerke für Unternehmen, dazu DJ-Service, Beschallung und Eventtechnik. Nox Relay aus Düsseldorf.",

    "hero.title": "IT. Sound. Events.",
    "hero.text": "Zuverlässige Lösungen für Unternehmen und Veranstaltungen.",
    "hero.cta": "Kontakt aufnehmen",

    "it.title": "IT-Services",
    "it.1": "IT-Beratung",
    "it.2": "Support und Fehlersuche",
    "it.3": "Netzwerke und Infrastruktur",

    "ev.title": "Events und DJ",
    "ev.1": "DJ-Service",
    "ev.2": "Beschallung",
    "ev.3": "Licht- und Eventtechnik",

    "about.title": "Über Nox Relay",
    "about.text":
      "Nox Relay ist die Marke von Lierenfeld IT & Eventservice. Wir verbinden moderne IT-Dienstleistungen mit professioneller Eventtechnik.",

    "contact.title": "Kontakt",
    "contact.name": "Name",
    "contact.email": "E-Mail",
    "contact.message": "Nachricht",
    "contact.consent":
      "Ich habe die Datenschutzerklärung gelesen und bin damit einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verarbeitet werden.",
    "contact.consentLink": "Datenschutzerklärung",
    "contact.note":
      "Das Formular wird über den Dienst FormSubmit verschickt. Näheres dazu steht in der Datenschutzerklärung.",
    "contact.submit": "Nachricht senden",

    "foot.owner": "Lierenfeld IT & Eventservice · Inhaber: Jacob Lierenfeld",
    "foot.address": "Fürstenwall 55 · 40219 Düsseldorf · Deutschland",
    "foot.imprint": "Impressum",
    "foot.privacy": "Datenschutz",
  },

  en: {
    "meta.title": "Nox Relay | IT, sound and events in Düsseldorf",
    "meta.description":
      "IT consulting, support and networks for businesses, plus DJ service, sound and event technology. Nox Relay, Düsseldorf.",

    "hero.title": "IT. Sound. Events.",
    "hero.text": "Dependable support for businesses and for events.",
    "hero.cta": "Get in touch",

    "it.title": "IT services",
    "it.1": "IT consulting",
    "it.2": "Support and troubleshooting",
    "it.3": "Networks and infrastructure",

    "ev.title": "Events and DJ",
    "ev.1": "DJ service",
    "ev.2": "Sound and PA",
    "ev.3": "Lighting and event technology",

    "about.title": "About Nox Relay",
    "about.text":
      "Nox Relay is the trading name of Lierenfeld IT & Eventservice. We put modern IT services and professional event technology under one roof.",

    "contact.title": "Contact",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.consent":
      "I have read the privacy policy and agree that my details may be processed in order to answer my enquiry.",
    "contact.consentLink": "privacy policy",
    "contact.note":
      "The form is sent using the FormSubmit service. The privacy policy explains what that means.",
    "contact.submit": "Send message",

    "foot.owner": "Lierenfeld IT & Eventservice · Owner: Jacob Lierenfeld",
    "foot.address": "Fürstenwall 55 · 40219 Düsseldorf · Germany",
    "foot.imprint": "Imprint",
    "foot.privacy": "Privacy",
  },
};

const STORAGE_KEY = "nox-lang";

function setLang(lang) {
  const dict = STRINGS[lang] ?? STRINGS.de;

  /* The attribute matters as much as the text. Screen readers pick their voice
     from it and browsers offer to translate based on it, so leaving it at "de"
     on an English page is a bug even when every visible string is right. */
  document.documentElement.lang = lang;

  for (const el of document.querySelectorAll("[data-i18n]")) {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.textContent = value;
  }
  for (const el of document.querySelectorAll("[data-i18n-placeholder]")) {
    const value = dict[el.dataset.i18nPlaceholder];
    if (value !== undefined) el.placeholder = value;
  }

  document.title = dict["meta.title"];
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", dict["meta.description"]);

  for (const button of document.querySelectorAll("[data-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  }

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* Private mode. The choice still applies to this page, it just will not
       be remembered, which is better than throwing on a click. */
  }
}

/** Saved choice first, then the browser's, then German. */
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

setLang(initialLang());
