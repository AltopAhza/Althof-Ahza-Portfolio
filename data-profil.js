// =====================================================
//  YOUR PROFILE: skills, experience, contact, CV
// =====================================================

// ---------- SKILLS ----------
//  level: 1 = Beginner (Pemula), 2 = Intermediate (Menengah), 3 = Advanced (Mahir)
//  nama:  plain text or { id: "...", en: "..." }
const profil = {
    skillTeknis: [
        { nama: "HTML",        level: 1 },
        { nama: "CSS",         level: 1 },
        { nama: "JavaScript",  level: 1 },
        { nama: "Scratch",     level: 2 },
        { nama: "Game Design", level: 2 }
    ],
    // Soft skills. Example: { nama: { id: "Kerja sama tim", en: "Teamwork" }, level: 2 }
    skillNonTeknis: [
    { nama: { id: "Disiplin / Tanggung Jawab", en: "Discipline / responsibility" }, level: 2 },
    { nama: { id: "Kreativitas", en: "Creativity" }, level: 2 },
    { nama: { id: "Pemecahan masalah", en: "Problem solving" }, level: 1 }
],

    // Your CV file (put the PDF in the same folder), e.g. "CV-Althof-Ahza.pdf".
    // Leave "" and the Download CV buttons stay hidden.
    linkCV: ""
};

// ---------- EXPERIENCE & ACTIVITIES (PKL, organizations, committees, competitions, training) ----------
//  judul:     name of the activity
//  tipe:      e.g. "PKL", { id: "Organisasi", en: "Organization" }     (optional)
//  periode:   e.g. "Jan 2027 – Apr 2027"                              (optional)
//  peran:     your role                                                (optional)
//  deskripsi: one-line description                                     (optional)
const daftarPengalaman = [
    // {
    //     judul: "Nama kegiatan",
    //     tipe: { id: "Organisasi", en: "Organization" },
    //     periode: "2026 – sekarang",
    //     peran: { id: "Anggota", en: "Member" },
    //     deskripsi: { id: "Penjelasan singkat.", en: "Short description." }
    // },
];

// ---------- CONTACT ----------
//  Add a line, or remove the // from the LinkedIn line and put your address in.
const daftarKontak = [
    { label: "Email",     teks: "ahzaalthof@gmail.com", link: "mailto:ahzaalthof@gmail.com" },
    { label: "GitHub",    teks: "AltopAhza",            link: "https://github.com/AltopAhza" },
    { label: "TikTok",    teks: "@althof_ahza",         link: "https://www.tiktok.com/@althof_ahza" },
    { label: "Instagram", teks: "@alth0f_8hza",         link: "https://www.instagram.com/alth0f_8hza/" }
    // , { label: "LinkedIn", teks: "Nama kamu", link: "https://www.linkedin.com/in/..." }
];

// Button "View on GitHub" on the Projects page
const linkGithub = "https://github.com/AltopAhza?tab=repositories";
