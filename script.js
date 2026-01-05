function validasiForm() {
    let nama = document.getElementById("nama").value;
    let kontak = document.getElementById("kontakPemesan").value;
    let produk = document.getElementById("produkPesan").value;

    if (nama === "" || kontak === "" || produk === "") {
        alert("Semua data harus diisi!");
        return false;
    }

    alert("Pesanan berhasil dikirim!");
    return true;
}

function filterProduk(kategori) {
    document.querySelectorAll(".card").forEach(item => {
        item.style.display =
            kategori === "all" || item.classList.contains(kategori)
            ? "block"
            : "none";
    });
}
