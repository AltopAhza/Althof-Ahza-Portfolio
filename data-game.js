// =====================================================
//  YOUR GAMES & PROJECTS
//  Add a new one by copying a { ... }, block and putting it at the TOP.
//  Everything except jenis and judul is OPTIONAL: leave a line out and it simply won't show.
//  Text can be plain ("Halo") or two languages ({ id: "Halo", en: "Hello" }).
// =====================================================
const daftarKarya = [
    {
        jenis: "game",                       // "game" or "proyek" (small letters)
        judul: { id: "Bubble Popper", en: "Bubble Popper" },
        deskripsi: {
            id: "Game dimana kamu Pop bubble dan belajar Matematika Basic.",
            en: "A game where you pop bubbles and learn basic Math."
        },
        tag: ["Scratch"],                    // technologies / labels
        link: "https://scratch.mit.edu/projects/1389773377/"
    },

    // ---------- TEMPLATE: copy this, remove the // at the start of each line, fill it in ----------
    // {
    //     id: "nama-proyek",                          // used in the address (#proyek/nama-proyek); small letters, no spaces
    //     jenis: "proyek",
    //     judul: { id: "Nama Proyek", en: "Project Name" },
    //     deskripsi: { id: "Ringkasan satu kalimat.", en: "One-sentence summary." },
    //     gambar: "screenshot-proyek.png",            // screenshot (in the same folder)
    //     tag: ["HTML", "CSS", "JavaScript"],
    //     link: "https://...",                        // demo link ("" = Coming soon)
    //     kode: "https://github.com/AltopAhza/...",   // repository link
    //
    //     masalah: { id: "Masalah / kebutuhan yang diselesaikan.", en: "The problem or need it solves." },
    //     tujuan:  { id: "Tujuan proyek.", en: "Goal of the project." },
    //     peran:   { id: "Peran saya.", en: "My role." },
    //     fitur: [
    //         { id: "Fitur 1", en: "Feature 1" },
    //         { id: "Fitur 2", en: "Feature 2" }
    //     ],
    //
    //     detail: {
    //         latar:      { id: "Latar belakang.", en: "Background." },
    //         proses:     { id: "Proses pengerjaan.", en: "How I built it." },
    //         rancangan:  { id: "Rancangan / desain.", en: "Design." },
    //         tantangan:  { id: "Tantangan yang dihadapi.", en: "Challenges." },
    //         solusi:     { id: "Solusi.", en: "Solutions." },
    //         hasil:      { id: "Hasil.", en: "Result." },
    //         belajar:    { id: "Yang saya pelajari.", en: "What I learned." }
    //     }
    // },
];