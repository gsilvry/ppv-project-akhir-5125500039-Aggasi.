export function buatKartuTugas(tugas, nomor, onUbahStatus, onHapus) {
    const li = document.createElement("li");

    // Judul tugas
    const barisAtas = document.createElement("div");
    barisAtas.className = tugas.selesai ? "selesai" : "";
    barisAtas.textContent = tugas.selesai
        ? tugas.judul
        : `${nomor}. ${tugas.judul}`;

    // Informasi mata kuliah dan deadline
    const info = document.createElement("div");
    info.className = "tugas-info";
    info.textContent = `${tugas.matkul} | Deadline: ${
        tugas.deadline || "Tidak ada deadline"
    }`;

    // Checkbox status tugas
    const label = document.createElement("label");
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.checked = tugas.selesai;
    checkbox.style.display = "inline-block";
    checkbox.style.width = "auto";
    checkbox.style.margin = "8px";

    checkbox.addEventListener("change", () => {
        onUbahStatus(tugas.id, checkbox.checked);
    });

    label.append(checkbox, document.createTextNode(" Selesai"));

    // Tombol hapus
    const tombolHapus = document.createElement("button");
    tombolHapus.type = "button";
    tombolHapus.textContent = "Hapus";
    tombolHapus.className = "hapus";

    tombolHapus.addEventListener("click", () => {
        onHapus(tugas.id);
    });

    li.append(
        barisAtas,
        info,
        label,
        document.createElement("br"),
        tombolHapus
    );

    return li;
}