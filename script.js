// Aset terkunci (read-only): tidak ada fitur unggah atau ubah gambar
const yt = id => "https://www.youtube.com/embed/" + id;
const A = (nama, foto, video, ringkas, poin, istilah, kuis) => Object.freeze({nama, foto, video, ringkas, poin, istilah, kuis});
// Format kuis: [pertanyaan, jawaban benar, salah, salah]
const AREA = Object.freeze([
A("Alun-Alun Lor & Gladag", ["alun_alun_lor_area_1.jpg","gladak_area_1.jpeg"], [["Alun-Alun Lor","pPTm6-5SRPw"],["Gapura Gladag","MNGyLD8pnEY"]],
 "Gerbang utara menuju keraton.",
 ["Gladag adalah pintu masuk kawasan keraton dari utara.","Alun-Alun Lor menjadi ruang berkumpul rakyat dan upacara.","Di tengahnya tumbuh sepasang {t}."],
 ["ringin kurung","Pohon beringin berpagar, lambang pengayoman raja kepada rakyat."],
 [["Gladag berada di sisi mana keraton?","Utara","Selatan","Barat"],["Apa yang tumbuh di tengah Alun-Alun Lor?","Sepasang beringin","Pohon kelapa","Pohon jati"],["Arti kata “Lor” adalah…","Utara","Selatan","Timur"]]),
A("Pagelaran Sasana Sumewa & Siti Hinggil Lor", ["Pagelaran_sasana_sumewa_area_2.jpg","siti_hinggil_area_2.jpg"], [["Pagelaran & Siti Hinggil","PMiTLsftZhk"]],
 "Balai menghadap raja dan pelataran yang ditinggikan.",
 ["Pagelaran adalah tempat para pejabat menghadap raja.","{t} berarti tanah yang ditinggikan.","Siti Hinggil dipakai untuk upacara penting keraton."],
 ["Siti Hinggil","Siti artinya tanah, hinggil artinya tinggi."],
 [["Arti “Siti Hinggil” adalah…","Tanah yang tinggi","Rumah raja","Pintu besar"],["Fungsi Pagelaran adalah…","Tempat menghadap raja","Dapur keraton","Kandang kuda"],["Arti kata “siti”?","Tanah","Air","Atap"]]),
A("Kamandungan Lor & Kori Brajanala", ["kamandungan_lor_area_3.jpg","kori_branjanala_area_3.jpg"], [["Kamandungan & Brajanala","x7zbm61sTOo"]],
 "Gerbang menuju bagian dalam keraton.",
 ["{t} adalah gerbang menuju halaman dalam.","Pengunjung diingatkan untuk mawas diri sebelum masuk.","Berpakaian sopan dan jaga ketenangan."],
 ["Kori Brajanala","Kori berarti pintu gerbang. Brajanala sering dimaknai sebagai keteguhan hati."],
 [["Arti kata “kori”?","Pintu gerbang","Menara","Halaman"],["Sikap yang dianjurkan saat masuk?","Mawas diri dan sopan","Berteriak","Berlari"],["Brajanala berada di kompleks…","Kamandungan Lor","Alun-Alun Kidul","Gladag"]]),
A("Sri Manganti & Panggung Sangga Buwana", ["sri_manganti_area_4.jpg","Sanggabuwana_area_4.jpg"], [["Sri Manganti & Sangga Buwana","Ty93WModLNU"]],
 "Ruang tunggu tamu dan menara keraton.",
 ["{t} adalah tempat tamu menunggu sebelum menghadap.","Panggung Sangga Buwana berbentuk menara segi delapan.","Menara ini dikaitkan dengan laku meditasi raja."],
 ["Sri Manganti","Manganti berkaitan dengan kata menanti atau menunggu."],
 [["Fungsi Sri Manganti?","Ruang tunggu tamu","Gudang senjata","Pasar"],["Bentuk Panggung Sangga Buwana?","Menara segi delapan","Kubah","Piramida"],["Menara dikaitkan dengan…","Meditasi raja","Perdagangan","Pertanian"]]),
A("Kompleks Kedhaton", ["sasana_sewaka_area_5.jpg","dalem_ageng_area_5.jpg"], [["Sasana Sewaka","Qz_0_lQ9NYs"],["Dalem Ageng","9QQ-uNfrc-4"],["Museum","Z1R7HYYwyfQ"]],
 "Jantung keraton: Sasana Sewaka, Dalem Ageng, dan Museum.",
 ["Sasana Sewaka adalah pendapa utama upacara raja.","Di pelataran berpasirnya berlaku aturan {t}.","Dalem Ageng Prabasuyasa dihormati sebagai tempat pusaka."],
 ["lepas alas kaki","Pengunjung wajib melepas alas kaki di pelataran berpasir Sasana Sewaka sebagai bentuk hormat."],
 [["Etika di pelataran Sasana Sewaka?","Melepas alas kaki","Memakai topi","Membawa payung"],["Dalem Ageng Prabasuyasa dihormati sebagai…","Tempat pusaka","Tempat parkir","Loket tiket"],["Sasana Sewaka berbentuk…","Pendapa","Menara","Benteng"]]),
A("Kamagangan hingga Alun-Alun Kidul", ["alun_alun_kidul_area_6.jpg"], [["Kamagangan & Alkid","TRWrl2sReq4"]],
 "Jalur selatan, penutup perjalanan.",
 ["Kamagangan berkaitan dengan calon abdi dalem yang magang.","Alun-Alun Kidul berada di selatan keraton.","Kawasan ini dikenal dengan kerbau bule {t}."],
 ["Kyai Slamet","Kerbau bule keraton yang dikirab pada malam 1 Sura."],
 [["Arti kata “Kidul”?","Selatan","Utara","Timur"],["Kamagangan berkaitan dengan…","Abdi dalem magang","Pedagang","Pelaut"],["Kerbau bule keraton dikenal sebagai…","Kyai Slamet","Kyai Sabar","Kyai Jati"]])
]);
const IKON = ["M4 20V8l4-4v16zm12 0V4l4 4v12z","M2 11l10-7 10 7zm3 2h2v7H5zm12 0h2v7h-2z","M3 21V7l9-4 9 4v14h-6v-8H9v8z","M8 22l1-14H7l5-6 5 6h-2l1 14z","M1 13l7-4 2-6h4l2 6 7 4zm4 2h14v6H5z","M3 20v-9a9 9 0 0118 0v9h-4v-9a5 5 0 00-10 0v9z"];

let data = {nama:"", selesai:[], skor:{}, rating:{}};
try { data = JSON.parse(localStorage.getItem("keraton")) || data; } catch(e) {}
const simpan = () => { try { localStorage.setItem("keraton", JSON.stringify(data)); } catch(e) {} };
const app = document.getElementById("app");
const $ = id => document.getElementById(id);
const aman = s => s.replace(/[&<>"]/g, c => "&#" + c.charCodeAt(0) + ";");
const aktif = () => AREA.findIndex((_, i) => !data.selesai.includes(i));
const tampil = html => { app.innerHTML = html; scrollTo(0,0); };
const klik = (sel, fn) => app.querySelectorAll(sel).forEach((el, i) => el.onclick = () => fn(el, i));
const kepala = (judul, ke) => `<header><h2>${judul}</h2><button class="alt" id="kembali">Kembali ke ${ke}</button></header>`;

// Halaman 1: Landing
function landing() {
  tampil(`<div class="hero"><h1>Keraton Surakarta Hadiningrat</h1><p>Pemandu wisata dan e-book interaktif</p></div>
  <section><p>Jelajahi sejarah dan tata ruang keraton secara berurutan dari ponsel Anda.</p>
  <ul><li>Peta jelajah 6 kompleks area</li><li>E-book dengan foto dan video</li><li>Kuis dan sertifikat digital</li></ul>
  <h3>Masuk atau daftar</h3><input id="nama" placeholder="Nama Anda (untuk sertifikat)" maxlength="30">
  <button id="masuk">Masuk / Daftar</button><button class="alt" id="tamu">Masuk sebagai Tamu</button></section>`);
  const masuk = n => { if (data.nama && data.nama !== n) data = {nama:"", selesai:[], skor:{}, rating:{}}; data.nama = n; simpan(); dashboard(); };
  $("masuk").onclick = () => { const n = $("nama").value.trim(); n ? masuk(n) : $("nama").focus(); };
  $("tamu").onclick = () => masuk("Tamu");
}

// Halaman 2: Dashboard
function dashboard(tab = 0) {
  const n = data.selesai.length;
  let isi = "";
  if (tab === 0) isi = `<p>Rute dari utara ke selatan. Ketuk titik untuk pratinjau.</p><div class="peta">` +
    AREA.map((a, i) => `<button class="titik ${i === aktif() ? "aktif" : ""}"><svg viewBox="0 0 24 24"><path d="${IKON[i]}"/></svg><span><b>${i+1}. ${a.nama}</b><span class="tag">${i === aktif() ? "Anda di sini" : data.selesai.includes(i) ? "Selesai" : ""}</span></span></button><div class="pratinjau"></div>`).join("") + `</div>`;
  if (tab === 1) isi = `<div class="grid">` + AREA.map((a, i) => `<div class="kartu"><img src="assets/${a.foto[0]}" alt="${a.nama}"><h3>${a.nama}</h3><p class="tag">${data.selesai.includes(i) ? "Selesai" : "Belum selesai"}</p><button class="buka" data-i="${i}">Buka Materi</button></div>`).join("") + `</div>`;
  if (tab === 2) isi = Object.keys(data.skor).map(i => `<div class="kartu"><h3>Sertifikat ${AREA[i].nama}</h3><p>Skor ${data.skor[i]}</p><button class="lihat" data-i="${i}">Lihat sertifikat</button></div>`).join("") || "<p>Belum ada sertifikat. Selesaikan kuis sebuah area untuk mendapatkannya.</p>";
  tampil(`<header><h2>Sugeng rawuh, ${aman(data.nama)}</h2><p>${n} dari 6 Area Selesai</p><div class="bar"><i style="width:${n/6*100}%"></i></div></header>
  <nav>${["Peta Jelajah","Daftar Area","Sertifikat Saya"].map((t, i) => `<button class="${i === tab ? "on" : ""}">${t}</button>`).join("")}</nav>
  <section>${isi}<button class="alt" id="keluar">Keluar</button></section>`);
  klik("nav button", (_, i) => dashboard(i));
  klik(".titik", (_, i) => {
    app.querySelectorAll(".pratinjau").forEach((p, j) => p.innerHTML = i === j ? `<div class="kartu"><img src="assets/${AREA[i].foto[0]}" alt=""><p>${AREA[i].ringkas}</p><button>Buka Materi</button></div>` : "");
    app.querySelector(".pratinjau button").onclick = () => materi(i);
  });
  klik(".buka", el => materi(+el.dataset.i));
  klik(".lihat", el => hasil(+el.dataset.i));
  $("keluar").onclick = landing;
}

// Halaman 3: E-Book
function materi(i) {
  const a = AREA[i];
  const video = v => { $("video").src = yt(v); $("luar").href = "https://youtu.be/" + v; };
  tampil(kepala(a.nama, "peta") + `<section class="materi"><div><iframe id="video" title="Video area" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
  <p><a id="luar" target="_blank" rel="noopener">Buka di YouTube</a></p>
  ${a.video.length > 1 ? a.video.map(v => `<button class="alt tab">${v[0]}</button>`).join("") : ""}
  <h3>Galeri foto</h3>${a.foto.map(f => `<img src="assets/${f}" alt="${a.nama}">`).join("")}
  </div><div><h3>Sejarah dan tata krama</h3><ul>${a.poin.map(p => `<li>${p.replace("{t}", `<button class="istilah">${a.istilah[0]}</button>`)}</li>`).join("")}</ul>
  <button id="selesai">${data.selesai.includes(i) ? "Sudah selesai" : "Tandai Selesai"}</button><button class="alt" id="ikut">Ikuti Kuis Area Ini</button></div></section>`);
  video(a.video[0][1]);
  klik(".tab", (_, j) => video(a.video[j][1]));
  klik(".istilah", () => { $("pJudul").textContent = a.istilah[0]; $("pIsi").textContent = a.istilah[1]; $("popup").hidden = false; $("tutup").focus(); });
  $("selesai").onclick = e => { if (!data.selesai.includes(i)) data.selesai.push(i); simpan(); e.target.textContent = "Sudah selesai"; };
  $("kembali").onclick = () => dashboard();
  $("ikut").onclick = () => kuis(i, 0, 0);
}

// Halaman 4: Kuis
function kuis(i, no, benar) {
  const [tanya, ...opsi] = AREA[i].kuis[no];
  const acak = [...opsi].sort(() => Math.random() - .5);
  tampil(kepala("Kuis " + AREA[i].nama, "materi") + `<section><p>Soal ${no+1} dari 3</p><progress max="3" value="${no+1}"></progress><h3>${tanya}</h3>
  ${acak.map(o => `<button class="alt opsi">${o}</button>`).join("")}<button id="lanjut" hidden>${no < 2 ? "Soal berikutnya" : "Lihat hasil"}</button></section>`);
  klik(".opsi", el => {
    const ok = el.textContent === opsi[0]; if (ok) benar++;
    app.querySelectorAll(".opsi").forEach(b => { b.disabled = true; if (b.textContent === opsi[0]) b.classList.add("benar"); });
    if (!ok) el.classList.add("salah");
    $("lanjut").hidden = false;
  });
  $("kembali").onclick = () => materi(i);
  $("lanjut").onclick = () => {
    if (no < 2) return kuis(i, no+1, benar);
    data.skor[i] = Math.round(benar/3*100); simpan(); hasil(i);
  };
}

// Halaman 5: Skor, sertifikat, rating
function hasil(i) {
  const r = data.rating[i] || {bintang:0, ulasan:""};
  tampil(kepala("Hasil kuis", "dashboard") + `<section><h3>Skor Anda: ${data.skor[i]}</h3>
  <div class="sert"><h2>Sertifikat Digital</h2><p>diberikan kepada</p><h3>${aman(data.nama)}</h3><p>atas penyelesaian kuis<br><b>${AREA[i].nama}</b></p></div>
  <button id="unduh">Unduh sertifikat</button><h3>Beri rating</h3><div class="bintang">${[1,2,3,4,5].map(n => `<button aria-label="${n} bintang" class="${n <= r.bintang ? "on" : ""}">★</button>`).join("")}</div>
  <textarea id="ulasan" rows="3" placeholder="Ulasan singkat">${aman(r.ulasan)}</textarea><button class="alt" id="kirim">Simpan ulasan</button>
  <button id="next">${i < 5 ? "Lanjut ke area berikutnya" : "Kembali ke peta"}</button></section>`);
  klik(".bintang button", (_, j) => { r.bintang = j+1; app.querySelectorAll(".bintang button").forEach((b, k) => b.classList.toggle("on", k <= j)); });
  $("kirim").onclick = e => { r.ulasan = $("ulasan").value; data.rating[i] = r; simpan(); e.target.textContent = "Ulasan tersimpan"; };
  $("unduh").onclick = () => unduh(i);
  $("next").onclick = () => i < 5 ? materi(i+1) : dashboard();
  $("kembali").onclick = () => dashboard(2);
}

function unduh(i) {
  const c = document.createElement("canvas"); c.width = 1200; c.height = 850;
  const x = c.getContext("2d");
  x.fillStyle = "#fff"; x.fillRect(0,0,1200,850);
  x.lineWidth = 24; x.strokeStyle = "#1E4E79"; x.strokeRect(20,20,1160,810);
  x.lineWidth = 6; x.strokeStyle = "#C59B27"; x.strokeRect(50,50,1100,750);
  x.textAlign = "center"; x.fillStyle = "#1F2937";
  [["Sertifikat Digital",70,200],["diberikan kepada",30,300],[data.nama,60,400],["atas penyelesaian kuis",30,500],[AREA[i].nama,38,570],["Keraton Surakarta Hadiningrat, skor " + data.skor[i],28,710]]
    .forEach(([t, s, y]) => { x.font = s + "px 'Times New Roman'"; x.fillText(t, 600, y, 1040); });
  const a = document.createElement("a"); a.href = c.toDataURL(); a.download = "sertifikat-area-" + (i+1) + ".png"; a.click();
}

$("tutup").onclick = () => $("popup").hidden = true;
landing();
