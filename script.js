function tampilkanData(){

    let jurusan = document.getElementById("jurusan").value;
    let tanggal = document.getElementById("tanggal").value;

    document.getElementById("hasilJurusan").innerHTML =
        "Jurusan: " + jurusan;

    document.getElementById("hasilTanggal").innerHTML =
        "Tanggal: " + tanggal;
}