// ================== CONSTANTES À MODIFIER ==================
const CONFIG = {
  bride: "Jocelyne",
  groom: "Prosper",
  eventDate: "2027-01-23",                 // AAAA-MM-JJ
  rsvpDeadline: "05 Janvier 2027",
  phone: "+237600000000",                  // bouton Contact + WhatsApp
  formUrl: "",                             // lien Google Forms ; vide = formulaire intégré (envoi WhatsApp)
  musicUrl: "",                            // ex: "images/musique.mp3"
  introText: "Parce que l'amour est le plus beau des voyages, nous avons choisi de le poursuivre main dans la main. Joignez-vous à nous pour célébrer notre union.",
  storyTitle: "IL ÉTAIT UNE FOIS, NOUS",
  storyText: `
      Deux cœurs qui se sont trouvés au bon endroit, au bon moment.
    Entre les sourires, les aventures partagées et les projets construits ensemble, leur histoire a grandi doucement, avec amour, confiance et complicité.
    Aujourd’hui, entourés de leurs familles et de leurs amis les plus chers, ils sont heureux de célébrer un nouvel épisode de leur belle histoire : leur mariage.

    Ce jour sera un souvenir inoubliable, parce qu’ils auront la joie de le vivre à vos côtés.`,
  themeTitle: "WEDDING DANCE",
  themeText: "Venez danser avec nous ! Sur une piste ornée de roses bleues, laissez-vous porter par la musique et l'émotion de cette journée inoubliable.",
  rsvpText: "Veuillez confirmer votre présence",
  program: [
    { time: "09H00", text: "Mariage civil à la mairie de Yaoundé 1er" },
    { time: "11H30", text: "Bénédiction nuptiale à la paroisse Saint-Joseph" },
    { time: "14H00", text: "Cocktail, photos et réception à la Salle Le Prestige" },
    { time: "20H00", text: "Dîner et soirée dansante" }
  ],
  dressCodeColors: ["#14306b", "#d9e6f7", "#8a8f98"],   // pastilles du programme
  venueText: "Toutes les cérémonies se dérouleront à Yaoundé, Quartier Bastos.",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Bastos%20Yaound%C3%A9",
  relations: ["Famille du marié", "Famille de la mariée", "Ami(e) du marié", "Ami(e) de la mariée", "Collègue", "Autre"],
  theme: "bleu"
};

// Images : placez vos fichiers dans le dossier images/ (laisser "" pour garder le fond de couleur)
const IMAGES = {
  hero: "./images/jump1987-couple-7286905_1920.jpg",            // ex: "images/couple.jpg"  (photo d'accueil en plein écran)
  rose: "./images/file_0000000069d481f4a582eeb0b1fdf029.png",            // ex: "/images/Sans titre.png"    (rose bleue)
  rings: "./images/file_00000000f67082108f738e5cbd5acc10.png",
  dancer: "./images/gdj-abstract-3166168_1920.png",          // ex: "images/danse.png"   (silhouette du couple qui danse)
  rsvp: "",            // ex: "images/rsvp.jpg"
  banner: "",          // ex: "images/tables.jpg"  (bandeau du programme)
  gallery: ["", "", "", "", "", "", "", ""]   // 8 tenues / photos
};

const THEMES = {
  bleu: { c1: "#1e5fd8", c2: "#cfe4fb", c3: "#f4f9ff", ink: "#1b2f55", accent: "#d9776b" },
  rose: { c1: "#c2185b", c2: "#fbd5e3", c3: "#fff6f9", ink: "#4a1230", accent: "#e59a5c" },
  sauge: { c1: "#4d7c5a", c2: "#d9e8dc", c3: "#f6faf6", ink: "#1f3326", accent: "#c98f6a" }
};
// ===========================================================

const $ = id => document.getElementById(id);
const bg = (el, url) => { if (url) { el.style.backgroundImage = `url("${url}")`; } };
const date = new Date(CONFIG.eventDate + "T12:00:00");
const day = date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
const t = THEMES[CONFIG.theme] || THEMES.bleu;
Object.entries({ c1: t.c1, c2: t.c2, c3: t.c3, ink: t.ink, accent: t.accent }).forEach(([k, v]) => document.documentElement.style.setProperty("--" + k, v));

document.title = `${CONFIG.bride} & ${CONFIG.groom} – Invitation`;
$("coverNames").innerHTML = `${CONFIG.bride}<br><span id="esperluette">&amp;</span>${CONFIG.groom}</span>`;
$("heroNames").innerHTML = `${CONFIG.bride}<br>&amp; ${CONFIG.groom}`;
$("foot").textContent = `${CONFIG.bride} & ${CONFIG.groom}`;
$("introText").textContent = CONFIG.introText;
$("dateScript").textContent = day;
$("storyTitle").textContent = CONFIG.storyTitle;
$("storyText").textContent = CONFIG.storyText;
$("themeTitle").textContent = CONFIG.themeTitle;
$("themeText").textContent = CONFIG.themeText;
$("rsvpText").textContent = CONFIG.rsvpText;
$("deadline").textContent = "AVANT LE " + CONFIG.rsvpDeadline.toUpperCase();
$("lieuText").textContent = CONFIG.venueText;
$("mapBtn").href = CONFIG.mapUrl;
bg($("hero"), IMAGES.hero); bg($("rsvpPhoto"), IMAGES.rsvp); bg($("progBanner"), IMAGES.banner);
document.querySelectorAll(".rose").forEach(r => { if (IMAGES.rose) { r.classList.add("has-img"); bg(r, IMAGES.rose); } });
if (IMAGES.dancer) bg($("dancer"), IMAGES.dancer); else $("dancer").textContent = "💃🕺";
bg($("ringsImage"), IMAGES.rings);

$("progList").innerHTML = CONFIG.program.map((p, i) => `<div class="item" data-aos="fade-up" data-aos-delay="${100 + i * 120}"><b>${p.time}</b><div>${p.text}</div></div>`).join("");
$("dress").innerHTML = CONFIG.dressCodeColors.map((c, i) => `<i style="background:${c}" data-aos="zoom-in" data-aos-delay="${i * 120}"></i>`).join("");
$("gallery").innerHTML = IMAGES.gallery.map((_, i) => `<i data-aos="zoom-in" data-aos-delay="${i * 70}"></i>`).join("");
[...$("gallery").children].forEach((el, i) => bg(el, IMAGES.gallery[i]));

const ico = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
$("icons").innerHTML = [
  ["#programme", "PROGRAMME", ico("M4 20l4-1 11-11-3-3L5 16zM14 6l3 3")],
  ["#histoire", "COUPLE", ico("M12 21s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 6-8 11-8 11z")],
  ["#lieu", "LOCALISATION", ico("M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12zM12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z")],
  ["tel:" + CONFIG.phone, "CONTACT", ico("M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z")]
].map(([h, l, s], i) => `<a href="${h}" data-aos="zoom-in" data-aos-delay="${120 + i * 100}"><span>${s}</span>${l}</a>`).join("");

// Enveloppe
$("env").onclick = () => {
  $("env").classList.add("open");
  for (let i = 0; i < 30; i++) {
    const p = document.createElement("i"); p.className = "petal";
    p.style.left = Math.random() * 100 + "vw"; p.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
    p.style.animationDuration = 5 + Math.random() * 5 + "s"; p.style.animationDelay = Math.random() * 2 + "s";
    document.body.appendChild(p); setTimeout(() => p.remove(), 12000);
  }
  setTimeout(() => {
    $("cover").classList.add("gone");
    $("app").classList.add("show");
    AOS.refreshHard();
  }, 900);
  if (CONFIG.musicUrl) { $("audio").src = CONFIG.musicUrl; $("audio").play().then(() => $("disc").classList.add("on")).catch(() => { }); }
};

// Musique
$("disc").onclick = () => {
  const a = $("audio"); if (!CONFIG.musicUrl) return;
  if (!a.src) a.src = CONFIG.musicUrl;
  if (a.paused) { a.play(); $("disc").classList.add("on"); } else { a.pause(); $("disc").classList.remove("on"); }
};

// RSVP
$("fRel").innerHTML = CONFIG.relations.map(r => `<option>${r}</option>`).join("");
$("rsvpBtn").onclick = () => CONFIG.formUrl ? window.open(CONFIG.formUrl, "_blank") : $("modal").classList.add("on");
$("close").onclick = () => $("modal").classList.remove("on");
$("form").onsubmit = e => {
  e.preventDefault();
  const m = `Présence : ${document.querySelector("input[name=p]:checked").value}\nNom : ${$("fNom").value}\nWhatsApp : ${$("fTel").value}\nRelation : ${$("fRel").value}`;
  window.open(`https://wa.me/${CONFIG.phone.replace(/\D/g, "")}?text=${encodeURIComponent(m)}`, "_blank");
  $("modal").classList.remove("on");
};

// Animations de défilement, avec une cadence douce
AOS.init({
  duration: 850,
  easing: "ease-out-cubic",
  once: true,
  offset: 90,
  anchorPlacement: "top-bottom"
});
