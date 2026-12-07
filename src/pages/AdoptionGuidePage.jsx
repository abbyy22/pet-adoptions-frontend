import { useEffect, useState } from "react";
import { getPets } from "../services/api";

export default function AdoptionGuidePage() {
  const [checklist, setChecklist] = useState(Array(6).fill(false));
  const [adoptedCount, setAdoptedCount] = useState(null);
  const [countError, setCountError] = useState("");
  const [countRetry, setCountRetry] = useState(0);
  const completedCount = checklist.filter(Boolean).length;

  useEffect(() => {
    let active = true;
    getPets()
      .then((pets) => {
        if (active) {
          setAdoptedCount(
            pets.filter((pet) => pet.status === "Sudah Diadopsi").length,
          );
        }
      })
      .catch((error) => {
        if (active) setCountError(error.message);
      });
    return () => {
      active = false;
    };
  }, [countRetry]);

  const retryAdoptedCount = () => {
    setAdoptedCount(null);
    setCountError("");
    setCountRetry((current) => current + 1);
  };

  const toggleChecklistItem = (index) => {
    setChecklist((current) =>
      current.map((checked, itemIndex) =>
        itemIndex === index ? !checked : checked,
      ),
    );
  };

  return (
    <main className="page-main">

    
    <section className="container section-block">
      <div className="guide-hero-box">
        <div className="hero-content">
          <div className="overline-badge white-bg">
            <span className="material-symbols-outlined icon-md text-tertiary">verified_user</span>
            <span>PANDUAN &amp; ALUR ADOPSI RESMI</span>
          </div>

          <h1 className="text-display">
            Adoption Guide: <span className="text-primary">5 Langkah</span> Menuju Temu Kangen
          </h1>

          <p className="text-body-lg">
            Menyambut sahabat berbulu bukan sekadar membawa pulang peliharaan, melainkan membuka lembaran cinta seumur hidup. Kami menerapkan standar etis dan transparan demi kebahagiaan, kesehatan, serta keselamatan jangka panjang anabul dan keluarga Anda.
          </p>

          <div className="guide-mini-badges">
            <div className="guide-mini-badge">
              <span className="material-symbols-outlined icon-xl text-primary">favorite</span>
              <div>
                <div className="text-label-md">100% Bebas Eksploitasi</div>
                <div className="text-body-sm">Non-profit &amp; Terverifikasi Vet</div>
              </div>
            </div>

            <div className="guide-mini-badge">
              <span className="material-symbols-outlined icon-xl text-tertiary">home_health</span>
              <div>
                <div className="text-label-md">Dukungan Transisi</div>
                <div className="text-body-sm">Pendampingan 30 Hari Awal</div>
              </div>
            </div>
          </div>
        </div>

        <div className="guide-hero-media">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA25ifrgAxIEpBjUsVl7DJawGm5vCeUkBlAWNR7XK5spr5LBEP9ScvE6Sh0GGPu7RcT5UPKMaAnMo5SkzOBg0K5B66TDmBVHLrXYsdB-mDTuDwhi0VxBVNS_BUt-Vcs-AjHQGPFOdqSVO9u2V2Q4ARjiIu1GSvMZYwbfkixRrY8VMte6l8hLX_P5AQgYO069CNGVuB1HpJE133MWEilOtt9MD6TR_Bdw-ZiJn018EVwH5pPd7vWouGw" alt="Adopter cuddling rescued puppy" />
          <div className="floating-bottom-card">
            <div className="floating-bottom-left">
              <div className="circle-icon secondary">
                <span className="material-symbols-outlined">pets</span>
              </div>
              <div>
                <p className="text-label-lg">
                  {adoptedCount ?? (countError ? "N/A" : "...")} rumah bahagia
                </p>
                <p className="text-body-sm" role={countError ? "alert" : undefined}>
                  {countError
                    ? "Jumlah adopsi tidak dapat dimuat."
                    : "Jumlah hewan yang tercatat telah diadopsi"}
                </p>
                {countError && (
                  <button
                    type="button"
                    className="btn-sm btn-neutral"
                    onClick={retryAdoptedCount}
                  >
                    Coba lagi
                  </button>
                )}
              </div>
            </div>
            <span className="verified-mini-pill">Akreditasi A</span>
          </div>
        </div>
      </div>
    </section>

    
    <section className="container section-block">
      <div className="section-header-row">
        <div>
          <span className="text-label-sm text-secondary">ALUR KERJA TERPADU</span>
          <h2 className="text-headline-lg">Proses Adopsi yang Mudah, Teliti, &amp; Manusiawi</h2>
        </div>
        <p className="text-body-md">
          Rata-rata proses membutuhkan waktu 3 hingga 5 hari kerja dari pengajuan hingga anabul dijemput dengan penuh rasa cinta.
        </p>
      </div>

      <div className="timeline-list">
        
        <div className="timeline-card">
          <div>
            <div className="timeline-num s1">01</div>
          </div>
          <div>
            <div className="section-kicker text-primary">
              <span className="material-symbols-outlined icon-md">explore</span>
              <span>Tahap Eksplorasi</span>
            </div>
            <h3 className="text-headline-sm">Pilih Calon Sahabat (Choose a Pet)</h3>
            <p className="text-body-md">
              Jelajahi profil lengkap anabul di galeri adopsi kami. Perhatikan tingkat energi, kebiasaan, riwayat vaksin, serta kecocokan dengan anggota keluarga dan hewan peliharaan lain yang sudah ada di rumah.
            </p>
            <div className="trait-chips">
              <span className="trait-chip">Biodata Karakter</span>
              <span className="trait-chip">Video Perilaku</span>
              <span className="trait-chip">Buku Kesehatan Digital</span>
            </div>
          </div>
          <div className="timeline-img">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyDSzhI-6u0DC1y3daMPh91WMyQGv8TylWIKC8vR-8iZwoL3Ollr2RnTBg0HmHk5zVYE_K-UUlRsFtYKxSfmWV2_jVJAZOQSA2l5kJgGR1SFVQYLPxQL7dF813319FRjDCLePTzqdTMq1jjCULWO9jOW0IzB9mP21dUk3qIhodnmzdlu0UdfoJTxLvIL0nCBOfPKuPFs47lNYJUeiCeyH8Q1k48E7Hw5BlXaDI002To1vtSU6ktssj" alt="Tabby cat peeking" />
          </div>
        </div>

        
        <div className="timeline-card">
          <div>
            <div className="timeline-num s2">02</div>
          </div>
          <div>
            <div className="section-kicker text-secondary">
              <span className="material-symbols-outlined icon-md">assignment</span>
              <span>Registrasi Minat</span>
            </div>
            <h3 className="text-headline-sm">Kirim Formulir Pengajuan (Submit Application)</h3>
            <p className="text-body-md">
              Isi formulir online secara jujur mengenai profil hunian, pengalaman merawat hewan, kesiapan finansial, serta rutinitas harian. Data ini membantu relawan mencocokkan kepribadian hewan secara presisi.
            </p>
            <div className="trait-chips">
              <span className="trait-chip">Estimasi Pengisian 7 Menit</span>
              <span className="trait-chip">Data Terproteksi Aman</span>
            </div>
          </div>
          <div className="timeline-img">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZioC6mV40jK6z3FZ8RcaQ3_cGLs9nIJUcMrVt0bbwWAdSPth6zquut2sH3JkCyMW-iCMjIDRP_iLLWz50GQ4pIKCZiRzomkIJE8DKvqouYuuigwyFcEWnOTbDTjOZWgnzMhhoVvadAECc36FekOHEZTO_aq4tcDmlikJHJ5T1KnceUhhu1wHeAkxqQzizT7s_GoZzUzZid_7BJ9uyhtOt3IhGSjK0vPNFu0Pw8tI_0MBDVf539sg8" alt="Adoption application form on tablet" />
          </div>
        </div>

        
        <div className="timeline-card">
          <div>
            <div className="timeline-num s3">03</div>
          </div>
          <div>
            <div className="section-kicker text-tertiary">
              <span className="material-symbols-outlined icon-md">forum</span>
              <span>Wawancara Ramah</span>
            </div>
            <h3 className="text-headline-sm">Konsultasi &amp; Penyelarasan (Interview &amp; Match)</h3>
            <p className="text-body-md">
              Obrolan santai via panggilan video atau tatap muka dengan konsultan adopsi PawHome. Kami mendiskusikan ekspektasi transisi, penyesuaian pakan, dan menjawab segala keraguan tanpa penghakiman.
            </p>
            <div className="trait-chips">
              <span className="trait-chip">Diskusi Interaktif</span>
              <span className="trait-chip">Rencana Medis &amp; Nutrisi</span>
            </div>
          </div>
          <div className="timeline-img">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXWaRUfhYchHVe8xL4Sv5MLb2RAyXh8r6qQpeR9281HDM_RTAlIKuGLN7JJAbbMB5z3XYP38RZNA665LTxn4e3WVdb8djJntl5v6fLz01T261_66mXHb8bTFtYW93EPCdJjRGjhwnUcqJ4Oeb925S7OyyVQsLdlmQxSORvW9Xtb19PkksRHQ3AOQP-bqoFa_klIT1sxZGO_hF6jtZyiUO2d1sUMvskW6rBIwCFNVnHaQLMwnntM8JB" alt="Consultation with shelter coordinator" />
          </div>
        </div>

        
        <div className="timeline-card">
          <div>
            <div className="timeline-num s4">04</div>
          </div>
          <div>
            <div className="section-kicker text-primary">
              <span className="material-symbols-outlined icon-md">roofing</span>
              <span>Pemeriksaan Keselamatan</span>
            </div>
            <h3 className="text-headline-sm">Pemeriksaan Hunian (Home Check)</h3>
            <p className="text-body-md">
              Verifikasi virtual 15 menit atau kunjungan singkat untuk memastikan rumah aman dari bahaya kabur (escapeless). Kami membantu mengevaluasi keamanan balkon, celah pagar, dan ventilasi terbuka.
            </p>
            <div className="trait-chips">
              <span className="trait-chip">Protokol Escapeless</span>
              <span className="trait-chip">Rekomendasi Penataan Ruang</span>
            </div>
          </div>
          <div className="timeline-img">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_8gm_3L9b0m1dpKasQ7IO58XowlKbnCSFP_3P7pTqFC34iEUspHqPmkEfmYOe40DWRd-CQXn92r-MB5uaDIlUY_5oWh0qx-Ox1ms68eSEnajGTmT1KpVlwqyiDbfPgTRnYIJkTBP8nD1WOT45zcRR2F00sm8DAMH3jL40dhLcKkg5JJWZg4ZjfxVIRUX3kqfDFfmAOfItSUJ4C-zeFzeU5th7Gh5rGVQC2Eg5m5fbJAvmQtS0nu-q" alt="Cat-proof apartment balcony" />
          </div>
        </div>

        
        <div className="timeline-card">
          <div>
            <div className="timeline-num s5">05</div>
          </div>
          <div>
            <div className="section-kicker text-primary">
              <span className="material-symbols-outlined icon-md">celebration</span>
              <span>Momen Bersejarah</span>
            </div>
            <h3 className="text-headline-sm">Temu Langsung &amp; Serah Terima (Meet &amp; Adopt)</h3>
            <p className="text-body-md">
              Kunjungi sanctuary untuk bonding pertama kali. Jika ada keterikatan alami, penandatanganan komitmen adopsi dilakukan bersamaan dengan penyerahan paspor vaksin, microchip, dan starter pack selamat datang.
            </p>
            <div className="trait-chips">
              <span className="trait-chip">Legalitas Resmi</span>
              <span className="trait-chip">Sertifikat Adopsi</span>
              <span className="trait-chip">Paket Transisi Nutrisi</span>
            </div>
          </div>
          <div className="timeline-img">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLnImV7-wpl9DHKF4AkGzrr6l_l225-M1ExPlBEBqykY744evW3-MYxNcVxDJhFZxf_dD7-R20r1O28OYrHLlkTk7417FLfD7IbW1h5HWUrB7w7J8IrACIzVnLTCRuKZ8twih85-hI4H49a8dNOvJiNsTx9TKT_g62No2FOd_Fgqyab7DqJeBwIhyiXq9Gv_pS5nTqSLQ3eNGISZTMsj3i8KUuQPw4QI8Ynjr1gKuI_x6sq3oLrYcj" alt="Adopted dog with certificate" />
          </div>
        </div>
      </div>
    </section>

    
    <section className="container section-block">
      <div className="two-col-equal">
        
        <div>
          <span className="text-label-sm text-primary">KRITERIA MUTLAK</span>
          <h2 className="text-headline-md">Persyaratan Calon Adopter</h2>
          <p className="text-body-md">
            Setiap poin dirancang untuk menjamin anabul tidak mengalami pengabaian berulang (re-homing) setelah keluar dari sanctuary.
          </p>

          <div className="req-list">
            <div className="req-item">
              <div className="req-icon text-primary">
                <span className="material-symbols-outlined icon-xl">cake</span>
              </div>
              <div>
                <h4 className="text-title-md">Usia Minimal 21 Tahun</h4>
                <p className="text-body-sm">Telah mandiri secara hukum dan finansial. Calon adopter berusia di bawah 21 tahun wajib didampingi wali atau orang tua sebagai penjamin komitmen.</p>
              </div>
            </div>

            <div className="req-item">
              <div className="req-icon text-tertiary">
                <span className="material-symbols-outlined icon-xl">group</span>
              </div>
              <div>
                <h4 className="text-title-md">Persetujuan Seluruh Anggota Rumah</h4>
                <p className="text-body-sm">Tidak ada anggota keluarga, pasangan, atau teman serumah yang alergi berat, menentang kehadiran hewan, atau berpotensi mengintimidasi anabul.</p>
              </div>
            </div>

            <div className="req-item">
              <div className="req-icon text-secondary">
                <span className="material-symbols-outlined icon-xl">hourglass_top</span>
              </div>
              <div>
                <h4 className="text-title-md">Komitmen Seumur Hidup (10 – 15 Tahun)</h4>
                <p className="text-body-sm">Siap merawat dalam segala fase kehidupan, termasuk saat anabul menua, sakit, atau saat Anda berpindah domisili dan menikah.</p>
              </div>
            </div>

            <div className="req-item">
              <div className="req-icon text-primary">
                <span className="material-symbols-outlined icon-xl">payments</span>
              </div>
              <div>
                <h4 className="text-title-md">Kestabilan Finansial Pangan &amp; Medis</h4>
                <p className="text-body-sm">Mampu mengalokasikan anggaran rutin pakan berkualitas, vaksinasi tahunan, obat cacing/kutu, serta dana darurat pengobatan tak terduga.</p>
              </div>
            </div>

            <div className="req-item">
              <div className="req-icon text-tertiary">
                <span className="material-symbols-outlined icon-xl">apartment</span>
              </div>
              <div>
                <h4 className="text-title-md">Hunian Sah Ramah Hewan (Pet-Friendly)</h4>
                <p className="text-body-sm">Memiliki izin tertulis dari pemilik kontrakan atau pengelola apartemen jika status tempat tinggal adalah sewa/kost/strata title.</p>
              </div>
            </div>
          </div>
        </div>

        
        <div className="checklist-panel">
          <div className="pet-title-row">
            <div>
              <span className="text-label-sm text-tertiary">UJI KESIAPAN MANDIRI</span>
              <h3 className="text-headline-sm">Checklist Perlengkapan Rumah</h3>
            </div>
            <div>
              <span className="text-title-md text-primary">{completedCount} / 6</span>
              <span className="text-label-sm">Selesai Siap</span>
            </div>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-label="Kesiapan perlengkapan rumah"
            aria-valuemin={0}
            aria-valuemax={6}
            aria-valuenow={completedCount}
          >
            <div
              className="progress-bar-fill"
              style={{ width: `${(completedCount / checklist.length) * 100}%` }}
            />
          </div>

          <p className="text-body-sm">
            Centang item yang sudah Anda sediakan di hunian sebelum menyambut hari kepulangan anabul tercinta:
          </p>

          <div className="checklist-items">
            <label className="checklist-row">
              <input type="checkbox" checked={checklist[0]} onChange={() => toggleChecklistItem(0)} />
              <div>
                <span className="text-title-md">Tempat Tidur Nyaman &amp; Area Khusus Tenang</span>
                <p className="text-body-sm">Bantalan empuk atau selimut hangat di sudut ruangan yang tidak bising saat fase adaptasi 48 jam pertama.</p>
              </div>
            </label>

            <label className="checklist-row">
              <input type="checkbox" checked={checklist[1]} onChange={() => toggleChecklistItem(1)} />
              <div>
                <span className="text-title-md">Mangkuk Stainless Steel / Keramik Bersih</span>
                <p className="text-body-sm">Minimal dua mangkuk terpisah untuk pakan dan air minum tawar bersih, higienis dan mudah disterilkan.</p>
              </div>
            </label>

            <label className="checklist-row">
              <input type="checkbox" checked={checklist[2]} onChange={() => toggleChecklistItem(2)} />
              <div>
                <span className="text-title-md">Litter Box &amp; Pasir (Kucing) / Pet Sheet (Anjing)</span>
                <p className="text-body-sm">Bak toilet berukuran 1.5x panjang tubuh anabul dengan formula pasir minim debu bebas wewangian tajam.</p>
              </div>
            </label>

            <label className="checklist-row">
              <input type="checkbox" checked={checklist[3]} onChange={() => toggleChecklistItem(3)} />
              <div>
                <span className="text-title-md">Jendela, Ventilasi, &amp; Pagar Escapeless</span>
                <p className="text-body-sm">Pemasangan kawat ram, jaring pengaman balkon, atau gerbang rapat untuk mencegah insiden melompat atau tersesat.</p>
              </div>
            </label>

            <label className="checklist-row">
              <input type="checkbox" checked={checklist[4]} onChange={() => toggleChecklistItem(4)} />
              <div>
                <span className="text-title-md">Pet Carrier / Pet Cargo Kokoh</span>
                <p className="text-body-sm">Wadah transportasi bersirkulasi udara baik untuk penjemputan dari shelter dan kunjungan rutin dokter hewan.</p>
              </div>
            </label>

            <label className="checklist-row">
              <input type="checkbox" checked={checklist[5]} onChange={() => toggleChecklistItem(5)} />
              <div>
                <span className="text-title-md">Kontak Klinik Vet 24 Jam Terdekat</span>
                <p className="text-body-sm">Nomor darurat dokter hewan tersimpan di ponsel dan alamat klinik terdekat tercatat dalam radius &lt; 30 menit.</p>
              </div>
            </label>
          </div>

          <div className="info-note-bar">
            <span className="material-symbols-outlined text-primary">info</span>
            <span>Lengkapi seluruh centang untuk memastikan rumah Anda 100% siap huni.</span>
          </div>
        </div>
      </div>
    </section>

    
    <section className="container section-block">
      <div className="section-center-head">
        <span className="text-label-sm text-secondary">TANYA JAWAB TERARAH</span>
        <h2 className="text-headline-lg">Pertanyaan Umum Seputar Adopsi</h2>
        <p className="text-body-md">Jawaban transparan untuk memudahkan langkah Anda menuju komitmen adopsi yang tenang dan bertanggung jawab.</p>
      </div>

      <div className="faq-grid">
        <details className="faq-card" open>
          <summary>
            <span>Bolehkah mengadopsi jika tinggal di apartemen?</span>
            <span className="material-symbols-outlined text-primary faq-chevron">expand_more</span>
          </summary>
          <p className="faq-answer">
            Tentu saja diperbolehkan! Syarat utamanya adalah apartemen Anda berstatus ramah hewan (memiliki izin tertulis) serta area balkon dipasangi jaring pengaman (safety net/cat-proof mesh) guna mencegah anabul terpeleset dari ketinggian. Tim kami juga akan menyarankan anabul dengan tingkat energi kalem yang nyaman berdiam di ruang kompak.
          </p>
        </details>

        <details className="faq-card">
          <summary>
            <span>Apa saja yang perlu disiapkan sebelum anabul datang?</span>
            <span className="material-symbols-outlined text-primary faq-chevron">expand_more</span>
          </summary>
          <p className="faq-answer">
            Selain perlengkapan dasar (tempat pakan/minum stainless, tempat tidur hangat, litter box, dan mainan stimulasi), siapkan satu ruangan isolasi tenang untuk masa transisi 2–3 hari. Hindari suara keras dan jangan buru-buru mengundang tamu banyak orang agar anabul merasa aman menandai wilayah barunya.
          </p>
        </details>

        <details className="faq-card">
          <summary>
            <span>Apakah ada biaya adopsi shelter resmi?</span>
            <span className="material-symbols-outlined text-primary faq-chevron">expand_more</span>
          </summary>
          <p className="faq-answer">
            PawHome tidak mengenakan biaya pembelian komersial untuk nyawa anabul. Namun, terdapat donasi kontribusi medis terstandarisasi untuk mengganti sebagian biaya sterilisasi, vaksin inti lengkap, pemasangan microchip pelacak, dan obat parasit. Donasi ini disalurkan langsung mendanai penyelamatan anabul berikutnya.
          </p>
        </details>

        <details className="faq-card">
          <summary>
            <span>Bagaimana jika hewan sakit setelah diadopsi?</span>
            <span className="material-symbols-outlined text-primary faq-chevron">expand_more</span>
          </summary>
          <p className="faq-answer">
            Seluruh anabul PawHome melewati masa karantina dan dinyatakan sehat oleh dokter hewan kami sebelum serah terima. Jika muncul tanda sakit dalam kurun waktu 14 hari pertama masa adaptasi, klinik rekanan PawHome siap memberikan penanganan medis pendampingan dan konsultasi telehealth tanpa biaya tambahan.
          </p>
        </details>
      </div>
    </section>

    
    <section className="container">
      <div className="consult-gradient-banner">
        <div>
          <div className="overline-badge">
            <span className="material-symbols-outlined icon-sm">volunteer_activism</span>
            <span>Langkah Kecil, Dampak Seumur Hidup</span>
          </div>
          <h2 className="text-headline-lg text-white">Sudah Siap Menyambut Anggota Keluarga Baru?</h2>
          <p className="text-body-lg text-white">
            Luangkan waktu sejenak untuk mengisi formulir calon adopter. Tim kami akan dengan senang hati membantu Anda menemukan sahabat sejati yang paling selaras.
          </p>
        </div>

        <div className="hero-actions">
          <a href="#pets" className="btn btn-lg btn-white">
            <span>Lihat Katalog Anabul</span>
            <span className="material-symbols-outlined">pets</span>
          </a>
          <a href="#contact" className="btn btn-lg btn-orange">
            <span>Lanjut ke Formulir Adopsi</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>

  </main>
  );
}
