export function buatKunciSimpanan(nrp) {
    return `pencatat-tugas:v1:${nrp}`;
}

// Kunci penyimpanan versi lama
function buatKunciLama(nrp) {
    return `pencatat-tugas-${nrp}`;
}

export function muatDataPengguna(nrp) {
    try {
        const kunciBaru = buatKunciSimpanan(nrp);
        const dataBaru = localStorage.getItem(kunciBaru);

        // Jika data versi baru tersedia
        if (dataBaru !== null) {
            const hasil = JSON.parse(dataBaru);

            if (
                hasil &&
                typeof hasil === "object" &&
                !Array.isArray(hasil)
            ) {
                return {
                    nama: typeof hasil.nama === "string" ? hasil.nama : "",
                    tugas: Array.isArray(hasil.tugas) ? hasil.tugas : []
                };
            }

            return { nama: "", tugas: [] };
        }

        // Jika belum ada, periksa data versi lama
        const kunciLama = buatKunciLama(nrp);
        const dataLama = localStorage.getItem(kunciLama);

        if (dataLama !== null) {
            const hasilLama = JSON.parse(dataLama);

            const dataValid =
                hasilLama &&
                typeof hasilLama === "object" &&
                !Array.isArray(hasilLama);

            const hasil = dataValid
                ? {
                    nama: typeof hasilLama.nama === "string"
                        ? hasilLama.nama
                        : "",
                    tugas: Array.isArray(hasilLama.tugas)
                        ? hasilLama.tugas
                        : []
                }
                : { nama: "", tugas: [] };

            // Salin data ke kunci versi baru
            localStorage.setItem(kunciBaru, JSON.stringify(hasil));

            return hasil;
        }

        return { nama: "", tugas: [] };

    } catch (error) {
        console.error("Gagal memuat data:", error);
        return { nama: "", tugas: [] };
    }
}

export function simpanDataPengguna(nrp, nama, tugas) {
    if (!nrp) return;

    try {
        localStorage.setItem(
            buatKunciSimpanan(nrp),
            JSON.stringify({ nama, tugas })
        );
    } catch (error) {
        console.error("Gagal menyimpan data:", error);
        throw new Error("Data gagal disimpan. Penyimpanan browser bermasalah.");
    }
}