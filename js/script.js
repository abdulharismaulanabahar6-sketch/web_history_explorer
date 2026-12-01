const soal = [
["Siapa presiden pertama Indonesia?","Soekarno",["Mohammad Hatta","Soeharto","B.J. Habibie"]],
["Siapa wakil presiden pertama Indonesia?","Mohammad Hatta",["Sutan Sjahrir","Soekarno","Ki Hajar Dewantara"]],
["Kapan Indonesia merdeka?","17 Agustus 1945",["1 Juni 1945","10 November 1945","18 Agustus 1945"]],
["Di mana Proklamasi dibacakan?","Jakarta",["Surabaya","Bandung","Yogyakarta"]],
["Siapa yang membacakan Proklamasi?","Soekarno",["Mohammad Hatta","Ahmad Soebardjo","Sutan Sjahrir"]],
["Siapa yang mengetik naskah Proklamasi?","Sayuti Melik",["Wikana","Sukarni","Chaerul Saleh"]],
["Di rumah siapa naskah Proklamasi dirumuskan?","Laksamana Maeda",["Soekarno","Mohammad Hatta","Ahmad Soebardjo"]],
["Siapa yang menjahit bendera Merah Putih?","Fatmawati",["R.A. Kartini","Dewi Sartika","Cut Nyak Dien"]],
["Apa organisasi penyelenggara Kongres Pemuda II?","PPPI",["Budi Utomo","VOC","BPUPKI"]],
["Kapan Sumpah Pemuda diikrarkan?","28 Oktober 1928",["20 Mei 1908","17 Agustus 1945","10 November 1945"]],
["Apa hasil Kongres Pemuda II?","Sumpah Pemuda",["Proklamasi","Piagam Jakarta","Dekrit Presiden"]],
["Apa organisasi modern pertama di Indonesia?","Budi Utomo",["Sarekat Islam","Indische Partij","VOC"]],
["Kapan Budi Utomo didirikan?","20 Mei 1908",["28 Oktober 1928","17 Agustus 1945","1 Juni 1945"]],
["Siapa tokoh pendiri Budi Utomo?","Dr. Sutomo",["Ki Hajar Dewantara","Douwes Dekker","Cipto Mangunkusumo"]],
["Siapa tokoh emansipasi perempuan dari Jepara?","R.A. Kartini",["Cut Nyak Dien","Dewi Sartika","Martha Christina Tiahahu"]],
["Kapan Hari Kartini diperingati?","21 April",["2 Mei","10 November","22 Desember"]],
["Siapa pendiri Taman Siswa?","Ki Hajar Dewantara",["Mohammad Yamin","Soepomo","Dr. Sutomo"]],
["Apa semboyan pendidikan Ki Hajar Dewantara?","Tut Wuri Handayani",["Bhinneka Tunggal Ika","Merdeka atau Mati","Jas Merah"]],
["Siapa Bapak Pendidikan Nasional?","Ki Hajar Dewantara",["Soekarno","Mohammad Hatta","Soeharto"]],
["Apa nama kongsi dagang Belanda?","VOC",["EIC","KNIL","PETA"]],
["VOC didirikan pada tahun?","1602",["1500","1700","1800"]],
["Bangsa Eropa pertama yang datang ke Maluku adalah?","Portugis",["Inggris","Belanda","Prancis"]],
["Siapa gubernur jenderal VOC yang terkenal?","Jan Pieterszoon Coen",["Daendels","Raffles","Van den Bosch"]],
["Siapa yang membangun Jalan Raya Pos?","Daendels",["Raffles","Van den Bosch","Pieter Both"]],
["Siapa pencetus sistem tanam paksa?","Van den Bosch",["Daendels","Raffles","Jan Pieterszoon Coen"]],
["Apa nama sistem tanam paksa?","Cultuurstelsel",["Politik Etis","Romusha","Landrent"]],
["Siapa pencetus Politik Etis?","Van Deventer",["Van den Bosch","Daendels","Raffles"]],
["Apa program Politik Etis?","Irigasi, edukasi, emigrasi",["Produksi, ekspor, impor","Pajak, kerja, wajib militer","Pertanian, industri, perdagangan"]],
["Kapan Perang Diponegoro berlangsung?","1825–1830",["1808–1811","1873–1904","1908–1928"]],
["Siapa pemimpin Perang Diponegoro?","Pangeran Diponegoro",["Pattimura","Tuanku Imam Bonjol","Pangeran Antasari"]],
["Perang Padri terjadi di wilayah?","Sumatra Barat",["Jawa Barat","Sulawesi Selatan","Maluku"]],
["Siapa tokoh utama Perang Padri?","Tuanku Imam Bonjol",["Pangeran Diponegoro","Sisingamangaraja XII","Pattimura"]],
["Siapa nama asli Pattimura?","Thomas Matulessy",["Antasari","Sisingamangaraja","Imam Bonjol"]],
["Perlawanan Pattimura terjadi di?","Maluku",["Aceh","Bali","Kalimantan"]],
["Siapa pahlawan perempuan dari Aceh?","Cut Nyak Dien",["Dewi Sartika","R.A. Kartini","Martha Christina Tiahahu"]],
["Kapan Perang Aceh dimulai?","1873",["1825","1908","1945"]],
["Siapa tokoh perlawanan dari Kalimantan Selatan?","Pangeran Antasari",["Pattimura","Diponegoro","Imam Bonjol"]],
["Siapa tokoh perlawanan dari Tanah Batak?","Sisingamangaraja XII",["Pangeran Antasari","Teuku Umar","Sultan Hasanuddin"]],
["Siapa yang dijuluki Ayam Jantan dari Timur?","Sultan Hasanuddin",["Pattimura","Pangeran Diponegoro","Tuanku Imam Bonjol"]],
["Sultan Hasanuddin berasal dari kerajaan?","Gowa",["Mataram","Demak","Sriwijaya"]],
["Kerajaan Hindu tertua di Indonesia adalah?","Kutai",["Majapahit","Sriwijaya","Mataram Islam"]],
["Prasasti Yupa merupakan peninggalan kerajaan?","Kutai",["Tarumanegara","Kediri","Singasari"]],
["Tarumanegara berada di wilayah?","Jawa Barat",["Jawa Timur","Sumatra Selatan","Kalimantan Timur"]],
["Siapa raja terkenal Tarumanegara?","Purnawarman",["Mulawarman","Hayam Wuruk","Airlangga"]],
["Sriwijaya merupakan kerajaan bercorak?","Buddha",["Hindu","Islam","Kristen"]],
["Pusat Kerajaan Sriwijaya diperkirakan berada di?","Palembang",["Makassar","Banten","Ternate"]],
["Majapahit mencapai puncak kejayaan pada masa?","Hayam Wuruk",["Ken Arok","Kertanegara","Raden Patah"]],
["Siapa mahapatih yang mengucapkan Sumpah Palapa?","Gajah Mada",["Mpu Tantular","Mpu Prapanca","Arya Wiraraja"]],
["Apa tujuan Sumpah Palapa?","Menyatukan Nusantara",["Membangun candi","Mengusir pedagang","Mendirikan kerajaan baru"]],
["Siapa penulis kitab Negarakertagama?","Mpu Prapanca",["Mpu Tantular","Empu Sedah","Mpu Kanwa"]],
["Kitab Sutasoma memuat ungkapan?","Bhinneka Tunggal Ika",["Tut Wuri Handayani","Ing Ngarsa Sung Tuladha","Jas Merah"]],
["Kerajaan Islam pertama di Indonesia yang sering disebut dalam sejarah adalah?","Samudra Pasai",["Demak","Mataram Islam","Gowa"]],
["Siapa pendiri Kerajaan Demak?","Raden Patah",["Sultan Agung","Sultan Trenggana","Fatahillah"]],
["Siapa Wali Songo yang berdakwah melalui wayang?","Sunan Kalijaga",["Sunan Giri","Sunan Ampel","Sunan Kudus"]],
["Tiang terkenal Masjid Agung Demak disebut?","Soko Tatal",["Soko Guru","Menara Kudus","Gapura Bentar"]],
["Siapa pendiri Kesultanan Banten?","Maulana Hasanuddin",["Raden Patah","Sultan Agung","Sultan Baabullah"]],
["Siapa raja Mataram Islam yang menyerang Batavia?","Sultan Agung",["Amangkurat I","Panembahan Senopati","Raden Patah"]],
["Siapa pemimpin perlawanan Makassar terhadap VOC?","Sultan Hasanuddin",["Sultan Agung","Pangeran Diponegoro","Pattimura"]],
["Apa nama perjanjian yang mengakhiri perlawanan Makassar pada 1667?","Perjanjian Bongaya",["Perjanjian Giyanti","Perjanjian Linggarjati","Perjanjian Renville"]],
["Kapan Jepang mulai menduduki Indonesia?","1942",["1940","1945","1939"]],
["Organisasi bentukan Jepang untuk pertahanan adalah?","PETA",["VOC","Budi Utomo","Sarekat Islam"]],
["Apa kepanjangan PETA?","Pembela Tanah Air",["Pasukan Tentara Asia","Persatuan Tanah Air","Pemuda Tentara Angkatan"]],
["Kerja paksa pada masa Jepang disebut?","Romusha",["Rodi","Tanam Paksa","Cultuurstelsel"]],
["Siapa ketua BPUPKI?","Dr. Radjiman Wedyodiningrat",["Soekarno","Mohammad Hatta","Soepomo"]],
["BPUPKI dibentuk untuk mempersiapkan?","Kemerdekaan Indonesia",["Perang Asia Timur Raya","Pembentukan VOC","Pemilihan presiden"]],
["Kapan Pancasila diperkenalkan Soekarno?","1 Juni 1945",["17 Agustus 1945","18 Agustus 1945","28 Oktober 1928"]],
["Siapa yang menyampaikan pidato dasar negara 1 Juni 1945?","Soekarno",["Mohammad Hatta","Soepomo","Mohammad Yamin"]],
["Panitia Sembilan menghasilkan dokumen?","Piagam Jakarta",["Teks Proklamasi","Supersemar","Dekrit Presiden"]],
["Kapan UUD 1945 disahkan?","18 Agustus 1945",["17 Agustus 1945","1 Juni 1945","10 November 1945"]],
["Siapa yang mengesahkan UUD 1945?","PPKI",["BPUPKI","KNIP","Volksraad"]],
["Kapan Peristiwa Rengasdengklok terjadi?","16 Agustus 1945",["15 Agustus 1945","17 Agustus 1945","18 Agustus 1945"]],
["Mengapa Soekarno dan Hatta dibawa ke Rengasdengklok?","Agar segera memproklamasikan kemerdekaan",["Bertemu tentara Belanda","Menyusun kabinet","Menghadiri sidang PPKI"]],
["Di mana Proklamasi dibacakan?","Jalan Pegangsaan Timur No. 56",["Lapangan Ikada","Istana Merdeka","Gedung Pancasila"]],
["Apa warna bendera Indonesia?","Merah dan putih",["Merah dan biru","Putih dan hijau","Kuning dan merah"]],
["Siapa presiden kedua Indonesia?","Soeharto",["B.J. Habibie","Abdurrahman Wahid","Megawati"]],
["Apa nama surat perintah 11 Maret 1966?","Supersemar",["Dekrit Presiden","Piagam Jakarta","Trikora"]],
["Siapa presiden ketiga Indonesia?","B.J. Habibie",["Abdurrahman Wahid","Megawati","Soeharto"]],
["Siapa presiden keempat Indonesia?","Abdurrahman Wahid",["B.J. Habibie","Megawati","Joko Widodo"]],
["Siapa presiden perempuan pertama Indonesia?","Megawati Soekarnoputri",["R.A. Kartini","Dewi Sartika","Susi Pudjiastuti"]],
["Reformasi Indonesia dimulai pada tahun?","1998",["1965","1971","2004"]],
["Siapa presiden yang mengundurkan diri pada 21 Mei 1998?","Soeharto",["Soekarno","B.J. Habibie","Abdurrahman Wahid"]],
["Konferensi yang menghasilkan pengakuan kedaulatan tahun 1949 adalah?","Konferensi Meja Bundar",["Konferensi Asia Afrika","Konferensi Malino","Perjanjian Renville"]],
["Kapan Konferensi Asia Afrika diselenggarakan?","1955",["1945","1949","1961"]],
["Di kota mana Konferensi Asia Afrika berlangsung?","Bandung",["Jakarta","Yogyakarta","Surabaya"]],
["Perjanjian Indonesia-Belanda pada 1946 adalah?","Perjanjian Linggarjati",["Perjanjian Renville","Perjanjian Roem-Royen","Perjanjian Bongaya"]],
["Perjanjian Renville ditandatangani pada tahun?","1948",["1945","1946","1949"]],
["Apa tujuan Serangan Umum 1 Maret 1949?","Menunjukkan bahwa Republik Indonesia masih ada",["Mengakhiri Perang Diponegoro","Merebut Malaka","Membentuk BPUPKI"]],
["Kapan Hari Pahlawan diperingati?","10 November",["17 Agustus","20 Mei","28 Oktober"]],
["Pertempuran 10 November 1945 terjadi di?","Surabaya",["Bandung","Semarang","Medan"]],
["Siapa tokoh yang terkenal berpidato membangkitkan semangat rakyat Surabaya?","Bung Tomo",["Sutan Sjahrir","Mohammad Yamin","Tan Malaka"]],
["Kapan Bandung Lautan Api terjadi?","1946",["1945","1948","1949"]],
["Apa tujuan pembumihangusan Bandung bagian selatan?","Agar fasilitas tidak digunakan Sekutu dan NICA",["Mendirikan ibu kota baru","Mengusir Jepang","Menyambut presiden"]],
["Apa kepanjangan NICA?","Netherlands Indies Civil Administration",["National Indonesian Central Army","Netherlands International Company Association","New Indies Colonial Army"]],
["Siapa Bapak Koperasi Indonesia?","Mohammad Hatta",["Soekarno","Soeharto","Sutan Sjahrir"]],
["Apa semboyan persatuan bangsa Indonesia?","Bhinneka Tunggal Ika",["Tut Wuri Handayani","Sekali Merdeka Tetap Merdeka","Ing Ngarsa Sung Tuladha"]],
["Apa arti Bhinneka Tunggal Ika?","Berbeda-beda tetapi tetap satu",["Bersatu kita teguh","Merdeka sepanjang masa","Bersama membangun bangsa"]]
];

let index = 0;
let skor = 0;
let sudahMenjawab = false;

function tampil(id) {
    document.querySelectorAll(".card").forEach(card => {
        card.classList.add("hidden");
    });
    document.getElementById(id).classList.remove("hidden");
}

function instruksi() {
    tampil("petunjuk");
}

function mulaiGame() {
    index = 0;
    skor = 0;
    document.getElementById("skor").textContent = skor;
    tampil("game");
    tampilSoal();
}

function acak(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function tampilSoal() {
    sudahMenjawab = false;

    const data = soal[index];

    document.getElementById("nomor").textContent =
        `Soal ${index + 1}/${soal.length}`;

    document.getElementById("bar").style.width =
        ((index + 1) / soal.length * 100) + "%";

    document.getElementById("pertanyaan").textContent = data[0];

    document.getElementById("feedback").textContent = "";
    document.getElementById("lanjut").classList.add("hidden");

    const pilihan = acak([data[1], ...data[2]]);
    const tempat = document.getElementById("pilihan");

    tempat.innerHTML = "";

    pilihan.forEach((jawaban, i) => {
        const tombol = document.createElement("button");

        tombol.className = "jawaban";
        tombol.textContent =
            String.fromCharCode(65 + i) + ". " + jawaban;

        tombol.onclick = () => periksa(tombol, jawaban);

        tempat.appendChild(tombol);
    });
}

function periksa(tombol, jawaban) {
    if (sudahMenjawab) return;

    sudahMenjawab = true;

    const benar = soal[index][1];
    const tombolSemua = document.querySelectorAll(".jawaban");

    tombolSemua.forEach(btn => {
        btn.disabled = true;

        if (btn.textContent.slice(3) === benar) {
            btn.classList.add("benar");
        }
    });

    if (jawaban === benar) {
        skor += 10;

        document.getElementById("skor").textContent = skor;

        document.getElementById("feedback").textContent =
            "BENAR! +10 POIN 🎉";
    } else {
        tombol.classList.add("salah");

        document.getElementById("feedback").textContent =
            "SALAH! Jawaban benar: " + benar;
    }

    document.getElementById("lanjut").textContent =
        index === soal.length - 1
        ? "LIHAT HASIL"
        : "SOAL BERIKUTNYA";

    document.getElementById("lanjut").classList.remove("hidden");
}

function berikutnya() {
    index++;

    if (index < soal.length) {
        tampilSoal();
    } else {
        hasilAkhir();
    }
}

function hasilAkhir() {
    tampil("hasil");

    document.getElementById("nilai").textContent = skor;

    let pesan = "";

    if (skor >= 900) {
        pesan = "Luar biasa! Pengetahuan sejarahmu hebat!";
    } else if (skor >= 700) {
        pesan = "Hebat! Kamu memahami banyak sejarah Indonesia.";
    } else if (skor >= 500) {
        pesan = "Bagus! Terus tingkatkan pengetahuanmu.";
    } else {
        pesan = "Tetap semangat belajar sejarah Indonesia!";
    }

    document.getElementById("pesan").textContent = pesan;
}