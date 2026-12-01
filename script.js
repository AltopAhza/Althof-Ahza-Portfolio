// =====================================================
//  Ahza’s Corner — page logic
//  Content lives in data-game.js, data-award.js and data-profil.js.
//  Sentences live in TEKS below (id = Indonesia, en = English).
// =====================================================

// =====================================================
//  1. TEXT IN TWO LANGUAGES
//  To change a sentence, edit it here. To add a new one, add the same
//  key in BOTH languages and use data-i18n="key" in the HTML.
// =====================================================
const TEKS = {
    id: {
        nav_beranda: "Beranda", nav_tentang: "Tentang", nav_keahlian: "Keahlian", nav_proyek: "Proyek",
        nav_pengalaman: "Pengalaman", nav_sertifikat: "Sertifikat", nav_kontak: "Kontak",

        hero_peran: "Game Creator & Pelajar Coding",
        hero_intro: "Selamat datang di Ahza’s Corner! Ini adalah portofolio saya, tempat saya mendokumentasikan game, proyek, penghargaan, dan banyak lagi yang saya buat dan capai.",
        hero_btn1: "Lihat Karya", hero_btn2: "Hubungi Aku", cv: "Unduh CV",

        tentang_judul: "Tentang Aku",
        tentang_bio: "Halo, nama saya Althof Ahza, atau Ahza for short. Di sini saya mendokumentasikan game, proyek, dan penghargaan yang saya dapatkan. Saya masih seorang pelajar coding dan web development, dan saat ini sedang belajar HTML, CSS, JavaScript, dan Scratch. Saya akan selalu berusaha meraih cita-cita saya.",
        minat_judul: "Minat Teknologi",
        minat_isi: "Sejak kecil saya selalu tertarik pada teknologi. Ketertarikan itu memuncak saat SMP, ketika pelajaran Informatika mengenalkan saya pada Scratch dan banyak hal lainnya. Akhirnya saya melanjutkan ke SMKN 2 Banjarmasin, mengambil jurusan Pengembangan Perangkat Lunak dan Gim [ PPLG ].",
        tujuan_judul: "Tujuan Karier",
        tujuan_1: "Belajar Coding dan Vibe Coding.",
        tujuan_2: "Setelah SMK, melanjutkan ke universitas / perguruan tinggi.",
        tujuan_3: "Setelah itu, menjadi Polisi Siber (Cyber Police).",

        keahlian_judul: "Keahlian",
        keahlian_sub: "Keterampilan yang sedang saya pelajari dan kembangkan, lengkap dengan tingkat kemampuannya.",
        skill_teknis: "Keterampilan Teknis", skill_non: "Keterampilan Nonteknis",
        lvl_1: "Pemula", lvl_2: "Menengah", lvl_3: "Mahir",
        kosong_skill_non: "Keterampilan nonteknis akan ditambahkan di sini.",

        proyek_judul: "Game & Proyek",
        proyek_sub: "Semua game dan proyek yang pernah aku buat. Gunakan pencarian atau filter untuk menemukannya.",
        karya_github: "Lihat di GitHub", karya_soon: "Segera hadir", karya_buka: "Buka", karya_main: "Mainkan",
        karya_kode: "Kode sumber", tutup: "Tutup", detail_btn: "Lihat detail",
        kosong_karya: "Game dan proyek akan ditambahkan di sini.",
        tidak_ada: "Tidak ada hasil yang cocok.",
        cari: "Cari…", filter_semua: "Semua", filter_game: "Game", filter_proyek: "Proyek",
        lebih: "Tampilkan lebih banyak", item: "item", item1: "item", lihat_semua: "Lihat semua",

        kembali: "← Kembali ke proyek", tidak_ditemukan: "Proyek tidak ditemukan.",
        d_masalah: "Masalah / Kebutuhan", d_tujuan: "Tujuan", d_peran: "Peran Saya",
        d_fitur: "Fitur Utama", d_teknologi: "Teknologi",
        d_latar: "Latar Belakang", d_proses: "Proses Pengerjaan", d_rancangan: "Rancangan",
        d_tantangan: "Tantangan", d_solusi: "Solusi", d_hasil: "Hasil", d_belajar: "Pembelajaran",
        d_kosong: "Detail proyek ini akan ditambahkan.",

        pengalaman_judul: "Pengalaman & Aktivitas",
        pengalaman_sub: "PKL, organisasi, kepanitiaan, lomba, dan pelatihan yang pernah aku ikuti.",
        kosong_pengalaman: "Pengalaman dan aktivitas akan ditambahkan di sini.",

        sertifikat_judul: "Pendidikan & Sertifikat",
        sertifikat_sub: "Riwayat pendidikan, penghargaan, lomba, dan sertifikat yang pernah aku dapatkan.",
        edu_judul: "Pendidikan", edu_jurusan: "Jurusan",
        edu_kosong: "Riwayat pendidikan akan ditambahkan di sini.",
        award_judul: "Penghargaan & Sertifikat",
        kosong_award: "Penghargaan dan sertifikat akan ditambahkan di sini.",

        kontak_judul: "Kontak",
        kontak_sub: "Mau ngobrol atau kerja sama? Kamu bisa menghubungi aku lewat salah satu cara di bawah ini.",

        kredit: "Ikon pengaturan: Feather Icons (lisensi MIT). Game dimainkan lewat pemutar Scratch (Scratch Foundation / MIT Media Lab). Website ini dibuat dengan bantuan Claude (AI dari Anthropic).",

        set_judul: "Pengaturan", set_tema: "Tema", set_gelap: "Gelap", set_terang: "Terang",
        set_bahasa: "Bahasa", set_ukuran: "Ukuran teks", set_kecil: "Kecil", set_normal: "Normal", set_besar: "Besar"
    },
    en: {
        nav_beranda: "Home", nav_tentang: "About", nav_keahlian: "Skills", nav_proyek: "Projects",
        nav_pengalaman: "Experience", nav_sertifikat: "Certificates", nav_kontak: "Contact",

        hero_peran: "Game Creator & Coding Student",
        hero_intro: "Welcome to Ahza’s Corner! This is my portfolio, where I document the games, projects, awards, and more that I have made and achieved.",
        hero_btn1: "See My Work", hero_btn2: "Contact Me", cv: "Download CV",

        tentang_judul: "About Me",
        tentang_bio: "Hello, my name is Althof Ahza, or Ahza for short. Here I document the games, projects, and awards I have received. I am still a coding and web development student, and I am currently learning HTML, CSS, JavaScript, and Scratch. I will always strive to achieve my dreams.",
        minat_judul: "Interest in Technology",
        minat_isi: "Ever since I was young, I have always been interested in technology. That interest peaked in junior high school, when the Informatics subject introduced me to Scratch and much more. Finally, I went on to SMKN 2 Banjarmasin, majoring in Software and Game Development [ PPLG ].",
        tujuan_judul: "Career Goal",
        tujuan_1: "Learning Coding and Vibe Coding.",
        tujuan_2: "After high school, continuing to university or college.",
        tujuan_3: "After that, becoming a Cyber Police officer.",

        keahlian_judul: "Skills",
        keahlian_sub: "The skills I am learning and developing, with my level in each.",
        skill_teknis: "Technical Skills", skill_non: "Non-technical Skills",
        lvl_1: "Beginner", lvl_2: "Intermediate", lvl_3: "Advanced",
        kosong_skill_non: "Non-technical skills will be added here.",

        proyek_judul: "Games & Projects",
        proyek_sub: "All the games and projects I’ve made. Use search or the filter to find them.",
        karya_github: "View on GitHub", karya_soon: "Coming soon", karya_buka: "Open", karya_main: "Play",
        karya_kode: "Source code", tutup: "Close", detail_btn: "View details",
        kosong_karya: "Games and projects will be added here.",
        tidak_ada: "No matching results.",
        cari: "Search…", filter_semua: "All", filter_game: "Games", filter_proyek: "Projects",
        lebih: "Show more", item: "items", item1: "item", lihat_semua: "See all",

        kembali: "← Back to projects", tidak_ditemukan: "Project not found.",
        d_masalah: "Problem / Need", d_tujuan: "Goal", d_peran: "My Role",
        d_fitur: "Main Features", d_teknologi: "Technologies",
        d_latar: "Background", d_proses: "Process", d_rancangan: "Design",
        d_tantangan: "Challenges", d_solusi: "Solutions", d_hasil: "Result", d_belajar: "What I Learned",
        d_kosong: "Details for this project will be added.",

        pengalaman_judul: "Experience & Activities",
        pengalaman_sub: "Internships, organizations, committees, competitions, and training I have taken part in.",
        kosong_pengalaman: "Experience and activities will be added here.",

        sertifikat_judul: "Education & Certificates",
        sertifikat_sub: "My education history, awards, competitions, and certificates.",
        edu_judul: "Education", edu_jurusan: "Major",
        edu_kosong: "My education history will be added here.",
        award_judul: "Awards & Certificates",
        kosong_award: "Awards and certificates will be added here.",

        kontak_judul: "Contact",
        kontak_sub: "Want to chat or work together? You can reach me in any of the ways below.",

        kredit: "Settings icon: Feather Icons (MIT license). Games are played through the Scratch player (Scratch Foundation / MIT Media Lab). This website was built with the help of Claude (AI by Anthropic).",

        set_judul: "Settings", set_tema: "Theme", set_gelap: "Dark", set_terang: "Light",
        set_bahasa: "Language", set_ukuran: "Text size", set_kecil: "Small", set_normal: "Normal", set_besar: "Large"
    }
};

// =====================================================
//  2. YOUR CONTENT (read from the data files; the page still opens if one is missing)
// =====================================================
const DATA_KARYA      = (typeof daftarKarya      !== "undefined") ? daftarKarya      : [];
const DATA_PENDIDIKAN = (typeof daftarPendidikan !== "undefined") ? daftarPendidikan : [];
const DATA_AWARD      = (typeof daftarPenghargaan !== "undefined") ? daftarPenghargaan : [];
const DATA_PENGALAMAN = (typeof daftarPengalaman !== "undefined") ? daftarPengalaman : [];
const DATA_KONTAK     = (typeof daftarKontak     !== "undefined") ? daftarKontak     : [];
const DATA_PROFIL     = (typeof profil           !== "undefined") ? profil           : {};
const SKILL_TEKNIS    = DATA_PROFIL.skillTeknis    || [];
const SKILL_NON       = DATA_PROFIL.skillNonTeknis || [];
const LINK_CV         = DATA_PROFIL.linkCV || "";
const LINK_GITHUB     = (typeof linkGithub !== "undefined") ? linkGithub : "https://github.com/AltopAhza";

// How many cards show at first, and how many more each click of "Show more" adds.
const PER_HALAMAN = 6;

// =====================================================
//  3. VIEWS (switching "pages" without reloading)
//  Each view has an address like #proyek. A project's detail is #proyek/nama-proyek.
// =====================================================
const VIEWS = ["beranda", "tentang", "keahlian", "proyek", "pengalaman", "sertifikat", "kontak"];
const ALIAS = {   // old addresses still work
    game: "proyek", karya: "proyek", penghargaan: "sertifikat", pendidikan: "sertifikat",
    education: "sertifikat", awards: "sertifikat", skills: "keahlian", projects: "proyek",
    experience: "pengalaman", contact: "kontak", about: "tentang", home: "beranda"
};
let viewSekarang = null;
let detailAktif = "";

function tampilView() {
    const bagian = (location.hash || "").slice(1).split("/");
    let h = ALIAS[bagian[0]] || bagian[0];
    if (VIEWS.indexOf(h) < 0) h = "beranda";

    detailAktif = (h === "proyek" && bagian[1]) ? decodeURIComponent(bagian[1]) : "";
    const kunci = detailAktif ? "detail" : h;
    if (detailAktif) gambarDetail();

    document.querySelectorAll(".view").forEach(function (v) {
        v.classList.toggle("aktif", v.id === "view-" + kunci);
    });
    document.querySelectorAll("[data-view]").forEach(function (a) {
        if (a.dataset.view === h) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
    });

    const tanda = kunci + "/" + detailAktif;
    if (tanda !== viewSekarang) {
        window.scrollTo(0, 0);
        viewSekarang = tanda;
    }
}
window.addEventListener("hashchange", tampilView);

// =====================================================
//  4. SETTINGS (gear icon)
// =====================================================
const root = document.documentElement;
const gearBtn = document.getElementById("gear-btn");
const panel = document.getElementById("panel");

function simpan(kunci, nilai) {
    try { localStorage.setItem(kunci, nilai); } catch (e) {}
}

function bahasa() { return root.getAttribute("lang") === "en" ? "en" : "id"; }
function tr(nilai) {                       // text or {id, en}
    if (nilai && typeof nilai === "object") return nilai[bahasa()] || nilai.id || "";
    return nilai || "";
}
function semuaTeks(nilai) {                // every language joined, for searching
    if (nilai && typeof nilai === "object") return Object.keys(nilai).map(function (k) { return nilai[k]; }).join(" ");
    return nilai || "";
}

function tandaiTombol() {
    panel.querySelectorAll(".seg").forEach(function (grup) {
        const aktif = grup.dataset.grup === "tema" ? root.getAttribute("data-theme")
                    : grup.dataset.grup === "bahasa" ? bahasa()
                    : root.getAttribute("data-ukuran");
        grup.querySelectorAll("button").forEach(function (b) {
            b.setAttribute("aria-pressed", String(b.dataset.nilai === aktif));
        });
    });
}

function terapkanBahasa() {
    const kamus = TEKS[bahasa()];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
        if (kamus[el.dataset.i18n] !== undefined) el.textContent = kamus[el.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
        el.setAttribute("aria-label", kamus[el.dataset.i18nAria]);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
        el.setAttribute("placeholder", kamus[el.dataset.i18nPh]);
        el.setAttribute("aria-label", kamus[el.dataset.i18nPh]);
    });
    document.title = "Ahza’s Corner";
    panel.setAttribute("aria-label", kamus.set_judul);
    tampilkanKonten();   // lists that contain translated text
    tandaiTombol();
}

panel.addEventListener("click", function (e) {
    const tombol = e.target.closest("button[data-nilai]");
    if (!tombol) return;
    const grup = tombol.parentElement.dataset.grup;
    const nilai = tombol.dataset.nilai;

    if (grup === "tema") { root.setAttribute("data-theme", nilai); simpan("tema", nilai); }
    if (grup === "ukuran") { root.setAttribute("data-ukuran", nilai); simpan("ukuran", nilai); }
    if (grup === "bahasa") { root.setAttribute("lang", nilai); simpan("bahasa", nilai); terapkanBahasa(); }
    tandaiTombol();
});

function bukaPanel(buka) {
    panel.classList.toggle("buka", buka);
    gearBtn.setAttribute("aria-expanded", String(buka));
}
gearBtn.addEventListener("click", function () { bukaPanel(!panel.classList.contains("buka")); });
document.addEventListener("click", function (e) {
    if (!e.target.closest(".pengaturan")) bukaPanel(false);
});
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { bukaPanel(false); }
});

// =====================================================
//  5. SMALL HELPERS
// =====================================================
function buatEl(tag, kelas, teks) {
    const e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks) e.textContent = teks;
    return e;
}

function buatTombol(link, teks, kelas) {
    if (!link) {
        return buatEl("span", "btn btn-kecil nonaktif", TEKS[bahasa()].karya_soon);
    }
    const a = buatEl("a", "btn btn-kecil " + (kelas || ""), teks + " ↗");
    a.href = link;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
}

function buatGambar(src, alt, kelas, saatGagal) {
    const img = document.createElement("img");
    img.className = kelas;
    img.src = src;
    img.alt = alt;
    img.loading = "lazy";
    // wrong file name or no internet: run saatGagal if given, otherwise just hide the picture
    img.addEventListener("error", function () { if (saatGagal) saatGagal(img); else img.remove(); });
    return img;
}

// The thumbnail of a game/project:
//  1) your own picture, if the entry has  gambar: "file.png"
//  2) otherwise, for Scratch games, the game's own Scratch thumbnail (automatic)
//  3) otherwise nothing (the card shows an icon instead)
function gambarSampul(k) {
    if (k.gambar) return { src: k.gambar, kelas: "gambar-karya" };
    const m = /^https:\/\/scratch\.mit\.edu\/projects\/(\d+)/.exec(k.link || "");
    if (m) return { src: "https://uploads.scratch.mit.edu/get_image/project/" + m[1] + "_480x360.png", kelas: "gambar-karya gambar-scratch" };
    return null;
}

// "Show more" button shared by the long lists
function tombolLebih(wadah, sisa, saatKlik) {
    wadah.innerHTML = "";
    if (sisa <= 0) return;
    const b = buatEl("button", "btn btn-outline", TEKS[bahasa()].lebih + " (" + sisa + ")");
    b.type = "button";
    b.addEventListener("click", saatKlik);
    wadah.appendChild(b);
}

// Download-CV button (only appears when linkCV is filled in data-profil.js)
function tombolCV(kelas) {
    const a = buatEl("a", "btn " + (kelas || ""), "⬇ " + TEKS[bahasa()].cv);
    a.href = LINK_CV;
    a.setAttribute("download", "");
    return a;
}

// =====================================================
//  6. PLAY WINDOW (Scratch games open in a pop-up)
//  A Scratch link (https://scratch.mit.edu/projects/123/) becomes playable automatically.
//  For other games add  embed: "https://...."  in data-game.js.
// =====================================================
function alamatEmbed(k) {
    if (k.embed) return k.embed;
    const m = /^https:\/\/scratch\.mit\.edu\/projects\/(\d+)/.exec(k.link || "");
    return m ? "https://scratch.mit.edu/projects/" + m[1] + "/embed" : "";
}

const mainLatar = document.getElementById("main-latar");
const mainBingkai = document.getElementById("main-bingkai");

function bukaMain(judul, alamat) {
    document.getElementById("main-judul").textContent = judul;
    mainBingkai.innerHTML = "";
    const f = document.createElement("iframe");
    f.src = alamat;
    f.title = judul;
    f.setAttribute("allowfullscreen", "");
    f.setAttribute("allow", "fullscreen; autoplay");
    f.setAttribute("scrolling", "no");
    mainBingkai.appendChild(f);
    mainLatar.classList.add("buka");
    document.getElementById("main-tutup").focus();
}
function tutupMain() {
    mainLatar.classList.remove("buka");
    mainBingkai.innerHTML = "";          // removing it also stops the game
}
document.getElementById("main-tutup").addEventListener("click", tutupMain);
mainLatar.addEventListener("click", function (e) { if (e.target === mainLatar) tutupMain(); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") tutupMain(); });

// =====================================================
//  7. PROJECTS (cards + detail view)
// =====================================================
let filterKarya = "semua";
let cariKarya = "";
let tampilKarya = PER_HALAMAN;

function jenisKarya(k) { return String(k.jenis || "game").toLowerCase() === "proyek" ? "proyek" : "game"; }

function idKarya(k) {                      // the address part, e.g. "bubble-popper"
    if (k.id) return String(k.id);
    const j = (k.judul && typeof k.judul === "object") ? (k.judul.en || k.judul.id) : k.judul;
    return String(j || "proyek").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "proyek";
}

function gambarKarya() {
    const t = TEKS[bahasa()];
    const wadah = document.getElementById("daftar-karya");
    wadah.innerHTML = "";

    if (DATA_KARYA.length === 0) {
        wadah.appendChild(buatEl("p", "kosong", t.kosong_karya));
        document.getElementById("lebih-karya").innerHTML = "";
        return;
    }

    const cocok = DATA_KARYA.filter(function (k) {
        if (filterKarya !== "semua" && jenisKarya(k) !== filterKarya) return false;
        if (!cariKarya) return true;
        const teks = (semuaTeks(k.judul) + " " + semuaTeks(k.deskripsi) + " " + (k.tag || []).join(" ")).toLowerCase();
        return teks.indexOf(cariKarya) >= 0;
    });

    if (cocok.length === 0) wadah.appendChild(buatEl("p", "kosong", t.tidak_ada));

    cocok.slice(0, tampilKarya).forEach(function (k) {
        const jenis = jenisKarya(k);
        const kartu = buatEl("div", "kartu");
        const ikon = jenis === "proyek" ? "🛠️" : "🎮";
        const sampul = gambarSampul(k);
        if (sampul) {
            // if the picture can't load, fall back to the icon
            kartu.appendChild(buatGambar(sampul.src, tr(k.judul), sampul.kelas, function (img) {
                img.replaceWith(buatEl("div", "ikon", ikon));
            }));
        } else {
            kartu.appendChild(buatEl("div", "ikon", ikon));
        }
        kartu.appendChild(buatEl("p", "meta", jenis === "proyek" ? t.filter_proyek : t.filter_game));
        kartu.appendChild(buatEl("h4", "", tr(k.judul)));
        if (k.deskripsi) kartu.appendChild(buatEl("p", "", tr(k.deskripsi)));
        if (k.tag && k.tag.length) {
            const tags = buatEl("div", "skills");
            k.tag.forEach(function (x) { tags.appendChild(buatEl("span", "skill tag", x)); });
            kartu.appendChild(tags);
        }
        const baris = buatEl("div", "cta");
        const detail = buatEl("a", "btn btn-kecil", t.detail_btn);
        detail.href = "#proyek/" + encodeURIComponent(idKarya(k));
        baris.appendChild(detail);
        tambahTombolMain(baris, k, t);
        kartu.appendChild(baris);
        wadah.appendChild(kartu);
    });

    tombolLebih(document.getElementById("lebih-karya"), cocok.length - tampilKarya, function () {
        tampilKarya += PER_HALAMAN;
        gambarKarya();
    });
}

// Play (if playable here) + Open link
function tambahTombolMain(baris, k, t) {
    const embed = alamatEmbed(k);
    if (embed) {
        const main = buatEl("button", "btn btn-kecil btn-outline", "▶ " + t.karya_main);
        main.type = "button";
        main.addEventListener("click", function () { bukaMain(tr(k.judul), embed); });
        baris.appendChild(main);
        if (k.link) baris.appendChild(buatTombol(k.link, t.karya_buka, "btn-outline"));
    } else {
        baris.appendChild(buatTombol(k.link, t.karya_buka, "btn-outline"));
    }
}

document.getElementById("cari-karya").addEventListener("input", function (e) {
    cariKarya = e.target.value.trim().toLowerCase();
    tampilKarya = PER_HALAMAN;
    gambarKarya();
});
document.getElementById("filter-karya").addEventListener("click", function (e) {
    const b = e.target.closest("button[data-filter]");
    if (!b) return;
    filterKarya = b.dataset.filter;
    tampilKarya = PER_HALAMAN;
    tandaiFilter();
    gambarKarya();
});
function tandaiFilter() {
    document.querySelectorAll("#filter-karya button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.filter === filterKarya));
    });
}

// ---- Project detail view ----
function gambarDetail() {
    const t = TEKS[bahasa()];
    const wadah = document.getElementById("isi-detail");
    wadah.innerHTML = "";

    const atas = buatEl("div", "detail-atas");
    const kembali = buatEl("a", "btn btn-kecil btn-outline", t.kembali);
    kembali.href = "#proyek";
    atas.appendChild(kembali);
    wadah.appendChild(atas);

    const k = DATA_KARYA.filter(function (x) { return idKarya(x) === detailAktif; })[0];
    if (!k) {
        wadah.appendChild(buatEl("p", "kosong", t.tidak_ditemukan));
        return;
    }

    wadah.appendChild(buatEl("p", "meta", jenisKarya(k) === "proyek" ? t.filter_proyek : t.filter_game));
    wadah.lastChild.style.cssText = "color:var(--accent);font-weight:700;text-transform:uppercase;letter-spacing:0.06em;font-size:0.8125rem;margin:0 0 6px";
    wadah.appendChild(buatEl("h2", "judul", tr(k.judul)));
    if (k.deskripsi) wadah.appendChild(buatEl("p", "subjudul", tr(k.deskripsi)));
    const sampulDetail = gambarSampul(k);
    if (sampulDetail) wadah.appendChild(buatGambar(sampulDetail.src, tr(k.judul), "detail-gambar"));

    // Summary cards: problem, goal, role, features, technologies
    const ringkas = buatEl("div", "kartu-grid detail-ringkas");
    function kartuRingkas(judul, isi) {
        const kartu = buatEl("div", "kartu");
        kartu.appendChild(buatEl("p", "meta", judul));
        kartu.appendChild(isi);
        ringkas.appendChild(kartu);
    }
    if (k.masalah) kartuRingkas(t.d_masalah, buatEl("p", "", tr(k.masalah)));
    if (k.tujuan)  kartuRingkas(t.d_tujuan,  buatEl("p", "", tr(k.tujuan)));
    if (k.peran)   kartuRingkas(t.d_peran,   buatEl("p", "", tr(k.peran)));
    if (k.fitur && k.fitur.length) {
        const ul = buatEl("ul");
        k.fitur.forEach(function (f) { ul.appendChild(buatEl("li", "", tr(f))); });
        kartuRingkas(t.d_fitur, ul);
    }
    if (k.tag && k.tag.length) {
        const tags = buatEl("div", "skills");
        k.tag.forEach(function (x) { tags.appendChild(buatEl("span", "skill", x)); });
        kartuRingkas(t.d_teknologi, tags);
    }
    if (ringkas.children.length) wadah.appendChild(ringkas);

    // Long sections: background, process, design, challenges, solutions, result, lessons
    const urutan = [["latar", "d_latar"], ["proses", "d_proses"], ["rancangan", "d_rancangan"],
                    ["tantangan", "d_tantangan"], ["solusi", "d_solusi"], ["hasil", "d_hasil"], ["belajar", "d_belajar"]];
    let adaDetail = false;
    urutan.forEach(function (u) {
        const isi = k.detail && k.detail[u[0]];
        if (!isi) return;
        adaDetail = true;
        const seksi = buatEl("div", "detail-seksi");
        seksi.appendChild(buatEl("h3", "sub-h", t[u[1]]));
        seksi.appendChild(buatEl("p", "", tr(isi)));
        wadah.appendChild(seksi);
    });
    if (!adaDetail && !ringkas.children.length) wadah.appendChild(buatEl("p", "kosong", t.d_kosong));

    const aksi = buatEl("div", "cta detail-aksi");
    tambahTombolMain(aksi, k, t);
    if (k.kode) aksi.appendChild(buatTombol(k.kode, t.karya_kode, "btn-outline"));
    wadah.appendChild(aksi);
}

// =====================================================
//  8. EDUCATION, AWARDS, EXPERIENCE, SKILLS
// =====================================================
function gambarPendidikan() {
    const t = TEKS[bahasa()];
    const wadah = document.getElementById("daftar-pendidikan");
    wadah.innerHTML = "";

    if (DATA_PENDIDIKAN.length === 0) {
        wadah.appendChild(buatEl("p", "kosong", t.edu_kosong));
        return;
    }
    DATA_PENDIDIKAN.forEach(function (d) {
        const kartu = buatEl("div", "kartu");
        // Top row: school picture (only if you gave one) next to the years
        if (d.gambar || d.tahun) {
            const baris = buatEl("div", "baris-sekolah");
            if (d.gambar) baris.appendChild(buatGambar(d.gambar, tr(d.sekolah), "logo-sekolah"));
            if (d.tahun) baris.appendChild(buatEl("p", "meta", d.tahun));
            kartu.appendChild(baris);
        }
        kartu.appendChild(buatEl("h4", "", (d.gambar ? "" : "🎓 ") + tr(d.sekolah)));
        if (d.jurusan) kartu.appendChild(buatEl("p", "jenjang", t.edu_jurusan + ": " + tr(d.jurusan)));
        if (d.jenjang) kartu.appendChild(buatEl("p", "jenjang", tr(d.jenjang)));
        if (d.deskripsi) kartu.appendChild(buatEl("p", "", tr(d.deskripsi)));
        wadah.appendChild(kartu);
    });
}

// Short education list on the About page
function gambarRingkasEdu() {
    const wadah = document.getElementById("ringkas-edu");
    wadah.innerHTML = "";
    DATA_PENDIDIKAN.forEach(function (d) {
        const li = buatEl("li");
        let nama = tr(d.sekolah);
        if (d.jurusan) nama += " (" + d.jurusan + ")";
        li.appendChild(buatEl("span", "nama", nama));
        if (d.tahun) li.appendChild(buatEl("span", "tahun", d.tahun));
        wadah.appendChild(li);
    });
}

let cariAward = "";
let tampilAward = PER_HALAMAN;

function gambarAward() {
    const t = TEKS[bahasa()];
    const wadah = document.getElementById("daftar-penghargaan");
    wadah.innerHTML = "";

    if (DATA_AWARD.length === 0) {
        wadah.appendChild(buatEl("p", "kosong", t.kosong_award));
        document.getElementById("lebih-award").innerHTML = "";
        return;
    }

    // newest year first
    const urut = DATA_AWARD.slice().sort(function (a, b) {
        return String(b.tahun || "").localeCompare(String(a.tahun || ""));
    });
    const cocok = urut.filter(function (d) {
        if (!cariAward) return true;
        const teks = (semuaTeks(d.judul) + " " + semuaTeks(d.deskripsi) + " " + (d.penyelenggara || "") + " " + (d.tahun || "")).toLowerCase();
        return teks.indexOf(cariAward) >= 0;
    });

    if (cocok.length === 0) wadah.appendChild(buatEl("p", "kosong", t.tidak_ada));

    cocok.slice(0, tampilAward).forEach(function (d) {
        const kartu = buatEl("div", "kartu");
        const meta = [d.penyelenggara, d.tahun].filter(Boolean).join(" • ");
        if (meta) kartu.appendChild(buatEl("p", "meta", meta));
        kartu.appendChild(buatEl("h4", "", "🏆 " + tr(d.judul)));
        if (d.deskripsi) kartu.appendChild(buatEl("p", "", tr(d.deskripsi)));
        wadah.appendChild(kartu);
    });

    tombolLebih(document.getElementById("lebih-award"), cocok.length - tampilAward, function () {
        tampilAward += PER_HALAMAN;
        gambarAward();
    });
}

document.getElementById("cari-award").addEventListener("input", function (e) {
    cariAward = e.target.value.trim().toLowerCase();
    tampilAward = PER_HALAMAN;
    gambarAward();
});

function gambarPengalaman() {
    const t = TEKS[bahasa()];
    const wadah = document.getElementById("daftar-pengalaman");
    wadah.innerHTML = "";

    if (DATA_PENGALAMAN.length === 0) {
        wadah.appendChild(buatEl("p", "kosong", t.kosong_pengalaman));
        return;
    }
    DATA_PENGALAMAN.forEach(function (d) {
        const kartu = buatEl("div", "kartu");
        const meta = [tr(d.tipe), tr(d.periode)].filter(Boolean).join(" • ");
        if (meta) kartu.appendChild(buatEl("p", "meta", meta));
        kartu.appendChild(buatEl("h4", "", "💼 " + tr(d.judul)));
        if (d.peran) kartu.appendChild(buatEl("p", "jenjang", tr(d.peran)));
        if (d.deskripsi) kartu.appendChild(buatEl("p", "", tr(d.deskripsi)));
        wadah.appendChild(kartu);
    });
}

// Skills with a 3-step level meter
function gambarSkill(idWadah, daftar, kunciKosong) {
    const t = TEKS[bahasa()];
    const wadah = document.getElementById(idWadah);
    wadah.innerHTML = "";

    if (daftar.length === 0) {
        wadah.appendChild(buatEl("p", "kosong", t[kunciKosong]));
        return;
    }
    daftar.forEach(function (s) {
        const level = Math.min(3, Math.max(1, Number(s.level) || 1));
        const label = t["lvl_" + level];
        const baris = buatEl("div", "skill-baris");

        const atas = buatEl("div", "skill-atas");
        atas.appendChild(buatEl("span", "skill-nama", tr(s.nama)));
        atas.appendChild(buatEl("span", "skill-level", label));
        baris.appendChild(atas);

        const meter = buatEl("div", "meter");
        meter.setAttribute("role", "img");
        meter.setAttribute("aria-label", tr(s.nama) + ": " + label);
        for (let i = 1; i <= 3; i++) meter.appendChild(buatEl("span", i <= level ? "on" : ""));
        baris.appendChild(meter);

        wadah.appendChild(baris);
    });
}

// =====================================================
//  9. EVERYTHING ELSE (home cards, contact, CV)
// =====================================================
function tampilkanKonten() {
    const t = TEKS[bahasa()];

    // Shortcut cards on the home view (counts update by themselves)
    const pintasan = [
        { ikon: "🎮", judul: t.proyek_judul, desk: t.proyek_sub, jumlah: DATA_KARYA.length, link: "#proyek" },
        { ikon: "💼", judul: t.pengalaman_judul, desk: t.pengalaman_sub, jumlah: DATA_PENGALAMAN.length, link: "#pengalaman" },
        { ikon: "🏆", judul: t.sertifikat_judul, desk: t.sertifikat_sub, jumlah: DATA_AWARD.length + DATA_PENDIDIKAN.length, link: "#sertifikat" }
    ];
    const wadahPintas = document.getElementById("pintasan");
    wadahPintas.innerHTML = "";
    pintasan.forEach(function (p) {
        const kartu = buatEl("div", "kartu");
        kartu.appendChild(buatEl("div", "ikon", p.ikon));
        kartu.appendChild(buatEl("h4", "", p.judul));
        kartu.appendChild(buatEl("p", "", p.desk));
        kartu.appendChild(buatEl("p", "meta", p.jumlah + " " + (p.jumlah === 1 ? t.item1 : t.item)));
        const baris = buatEl("div", "cta");
        const a = buatEl("a", "btn btn-kecil", t.lihat_semua);
        a.href = p.link;
        baris.appendChild(a);
        kartu.appendChild(baris);
        wadahPintas.appendChild(kartu);
    });

    // GitHub button on the projects view
    document.getElementById("tombol-github").href = LINK_GITHUB;

    gambarSkill("skill-teknis", SKILL_TEKNIS, "kosong_skill_non");
    gambarSkill("skill-non", SKILL_NON, "kosong_skill_non");
    gambarRingkasEdu();
    gambarKarya();
    if (detailAktif) gambarDetail();
    gambarPengalaman();
    gambarPendidikan();
    gambarAward();

    // Download CV (hidden until linkCV is set)
    const cvHero = document.getElementById("cv-hero");
    const cvKontak = document.getElementById("cv-kontak");
    cvHero.innerHTML = "";
    cvKontak.innerHTML = "";
    if (LINK_CV) {
        cvHero.appendChild(tombolCV("btn-outline"));
        cvKontak.appendChild(tombolCV());
    }

    // Contact
    const wadahKontak = document.getElementById("daftar-kontak");
    wadahKontak.innerHTML = "";
    DATA_KONTAK.forEach(function (k) {
        const item = buatEl("a", "kontak-item");
        item.appendChild(buatEl("small", "", k.label));
        item.appendChild(buatEl("span", "", k.teks));
        item.href = k.link;
        if (k.link.indexOf("http") === 0) { item.target = "_blank"; item.rel = "noopener"; }
        wadahKontak.appendChild(item);
    });
}

// Start (the view is shown first, so a problem in a data file can never leave the page blank)
tampilView();
tandaiFilter();
terapkanBahasa();