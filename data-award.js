// =====================================================
//  YOUR EDUCATION & AWARDS / CERTIFICATES
//  Copy a commented example, remove the //, and fill it in.
//  Text can be plain ("Juara 1") or two languages ({ id: "Juara 1", en: "1st Place" }).
// =====================================================

// ---------- EDUCATION (shown in the order you write it, newest first) ----------
//  sekolah:   school / institution name
//  jurusan:   major, e.g. "PPLG"                                         (optional)
//  jenjang:   level, e.g. { id: "SMP", en: "Junior High School" }        (optional)
//  tahun:     e.g. "2023 – sekarang"                                    (optional)
//  gambar:    school logo shown next to the years, e.g. "SMKN2.png"     (optional)
//  deskripsi: short note                                                 (optional)
const daftarPendidikan = [
    {
        sekolah: "SMKN 2 Banjarmasin",
        jurusan: "PPLG",
        jenjang: { id: "SMK", en: "Vocational High School" },
        tahun: "2026 – sekarang",
        gambar: "SMKN2.png"
    },
    {
        sekolah: "MTs Muhammadiyah 3 Al-Furqan Banjarmasin",
        jenjang: { id: "SMP", en: "Junior High School" },
        tahun: "2023 – 2026",
        gambar: "MTS.png"
    },
    {
        sekolah: "MIS Muhammadiyah 3 Al-Furqan Banjarmasin",
        jenjang: { id: "SD", en: "Elementary School" },
        tahun: "2017 – 2023",
        gambar: "MI.png"
    },
];

// ---------- AWARDS & CERTIFICATES (shown newest year first automatically) ----------
//  judul / deskripsi: plain text, or { id: "...", en: "..." }
//  penyelenggara:     who organised it   (optional)
//  tahun:             e.g. "2026"        (optional)
const daftarPenghargaan = [
    // {
    //     judul: { id: "Juara 1 Lomba ...", en: "1st Place in ..." },
    //     penyelenggara: "Nama penyelenggara",
    //     tahun: "2026",
    //     deskripsi: { id: "Penjelasan singkat.", en: "Short description." }
    // },
];