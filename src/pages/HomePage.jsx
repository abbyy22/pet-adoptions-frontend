export default function HomePage() {
  return (
    <main className="page-main">

    
    <section className="container hero-section">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="overline-badge">
            <span className="dot"></span>
            <span>SHELTER SANCTUARY &amp; CARE</span>
          </div>

          <h1 className="text-display">
            Give Them a Home,<br />
            <span className="serif-italic">Give Them Love.</span>
          </h1>

          <p className="text-body-lg">
            Setiap anabul berhak mendapatkan kesempatan kedua yang penuh kehangatan. Kami menyatukan rescue yang telah dipulihkan secara medis dengan keluarga baru yang penuh kasih melalui proses adopsi transparan dan terpercaya.
          </p>

          <div className="hero-actions">
            <a href="#pets" className="btn btn-lg btn-primary">
              <span className="material-symbols-outlined">pets</span>
              <span>Find Your New Friend</span>
            </a>
            <a href="#guide" className="btn btn-lg btn-secondary-surface">
              <span className="material-symbols-outlined">menu_book</span>
              <span>Pelajari Proses</span>
            </a>
          </div>

          <div className="trust-subbadge">
            <div className="avatar-stack">
              <span className="stack-circle primary">98%</span>
              <span className="stack-circle tertiary">
                <span className="material-symbols-outlined icon-sm">verified</span>
              </span>
              <span className="stack-circle secondary">
                <span className="material-symbols-outlined icon-sm">volunteer_activism</span>
              </span>
            </div>
            <span>Didukung oleh 40+ dokter hewan relawan &amp; 150+ foster parent aktif.</span>
          </div>
        </div>

        <div className="hero-media-wrap">
          <div className="hero-image-card">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvd7EiFxMBN5WikKogPuL8N1wBaeuFeFd1Te-TlmgwSQ83Nb4GdFxEOJ1sPRg_ssmQfL4A19V3gByd0oV_SytEoZSVlgHASZcAfPGdmCurPGWOtD_X4oSIWxXdDaPtDrUrxLaFODqLfWlMqZCP8XiNBiPJOCE_NFulUsfsZgcqK0Duo4WgJK2OwVAXqy-eS4-ZuX5trKQvQhrbAH6KNYsBKpLs-SJhHNl0VL35uQvCigamHBp_Vm2J" alt="Golden dog and calico cat at PawHome Sanctuary" />
            <div className="hero-scrim"></div>

            <div className="floating-top-badge">
              <span className="material-symbols-outlined icon-md text-tertiary">verified_user</span>
              <span>100% Free Health Check</span>
            </div>

            <div className="floating-bottom-card">
              <div className="floating-bottom-left">
                <div className="circle-icon tertiary">
                  <span className="material-symbols-outlined">medical_services</span>
                </div>
                <div>
                  <h4 className="text-title-md">Vaccinated &amp; Neutered</h4>
                  <p className="text-body-sm">Lengkap dengan buku vaksin &amp; microchip</p>
                </div>
              </div>
              <span className="material-symbols-outlined icon-xl text-primary">favorite</span>
            </div>
          </div>

          <div className="hero-offset-pin">
            <span className="material-symbols-outlined icon-2xl text-secondary">home_pin</span>
            <div>
              <p className="text-label-sm">SANCTUARY HAVEN</p>
              <p className="text-label-lg">1424 Meadowood Trail</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section className="container stats-section">
      <div className="stats-box">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="circle-icon lg primary">
              <span className="material-symbols-outlined icon-xl">cruelty_free</span>
            </div>
            <span className="stat-number text-primary">120+</span>
            <span className="text-label-lg">Pets Rescued</span>
            <span className="text-body-sm">Diselamatkan &amp; dipulihkan</span>
          </div>

          <div className="stat-item">
            <div className="circle-icon lg tertiary">
              <span className="material-symbols-outlined icon-xl">cottage</span>
            </div>
            <span className="stat-number text-tertiary">85+</span>
            <span className="text-label-lg">Warm Homes Found</span>
            <span className="text-body-sm">Telah resmi diadopsi</span>
          </div>

          <div className="stat-item">
            <div className="circle-icon lg secondary">
              <span className="material-symbols-outlined icon-xl">hourglass_top</span>
            </div>
            <span className="stat-number text-secondary">20+</span>
            <span className="text-label-lg">Anabul Ready</span>
            <span className="text-body-sm">Menanti pelukan hangat Anda</span>
          </div>

          <div className="stat-item">
            <div className="circle-icon lg soft-primary">
              <span className="material-symbols-outlined icon-xl">sentiment_very_satisfied</span>
            </div>
            <span className="stat-number">98%</span>
            <span className="text-label-lg">Happy Match Rate</span>
            <span className="text-body-sm">Kecocokan gaya hidup teruji</span>
          </div>
        </div>
      </div>
    </section>

    
    <section className="container section-block">
      <div className="section-header-row">
        <div>
          <div className="section-kicker text-tertiary">
            <span className="material-symbols-outlined icon-sm">flare</span>
            <span>Siap Bertemu Keluarga Baru</span>
          </div>
          <h2 className="text-headline-lg">Featured Pets of the Week</h2>
        </div>
        <a href="#pets" className="link-arrow">
          <span>Lihat Semua Katalog</span>
          <span className="material-symbols-outlined">arrow_forward</span>
        </a>
      </div>

      <div className="grid-3">
        
        <article className="pet-card">
          <div className="pet-card-media">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGhSC35BXgExju-XPPmhaMeFPgD3GKIAvJPYrwQGMRmO5aGzR09AgrMtRFO2YlQDh4VdcgTWLSUkMDe1lyyIKjOi95bSXmzufPdKUAjD0lSZbvIopFkATfpESn2JjijkVvOrM4FopfDThtiZ6JseGnmvJBbUEHXO6GYHmCmdwqDydUXxxYQM2hT2ghA_XabKv0WlP3UhIqqCw4IsnSXMHh4IfZ5lUH3Mh2R3Nhc_BV5YH_sxNH2noU" alt="Milo Golden Beagle Mix" />
            <div className="status-badge-top available">
              <span className="dot green"></span>
              <span>Available</span>
            </div>
            <button type="button" className="fav-btn" aria-label="Favorite Milo">
              <span className="material-symbols-outlined">favorite</span>
            </button>
            <div className="distance-overlay">
              <span className="material-symbols-outlined icon-xs">near_me</span>
              <span>2.4 km dari Haven Hill</span>
            </div>
          </div>

          <div className="pet-card-body">
            <div>
              <div className="pet-title-row">
                <h3 className="text-headline-sm">Milo</h3>
                <span className="gender-label">
                  <span className="material-symbols-outlined icon-sm text-primary">male</span>
                  Jantan
                </span>
              </div>
              <p className="text-body-sm">Golden Beagle Mix • 1.5 Tahun</p>

              <div className="trait-chips">
                <span className="trait-chip">
                  <span className="material-symbols-outlined icon-xs">smart_toy</span>
                  Ramah Anak
                </span>
                <span className="trait-chip">
                  <span className="material-symbols-outlined icon-xs">done_all</span>
                  Toilet Trained
                </span>
                <span className="trait-chip">
                  <span className="material-symbols-outlined icon-xs">vaccines</span>
                  Vaksin Lengkap
                </span>
              </div>
            </div>

            <a href="#contact" className="btn btn-primary btn-full">
              <span>Kenalan &amp; Adopsi Milo</span>
              <span className="material-symbols-outlined icon-md">arrow_forward</span>
            </a>
          </div>
        </article>

        
        <article className="pet-card">
          <div className="pet-card-media">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbtL8nO8qfqMRE8ncI3ouijSrqZNPgmQP_FimBZJ3Bg9xCrg4M2d5WfSSyOyc04igPUIXFVzQ16rh0ugRVERVm7Jw9_jF26GJCNE0avMrGa4NChR9dKcRjszQgK0hcuyedcJxdEZULY5h591LoojOOtdAaBHEbvIR3pA-h_bWwg-6d4Cw0w_KJCeCOp2USBPjbm_FcdA1rwqk96ifIri4sXhFFd1zjTA7hDIgj2OTn_6dnHopwqfTL" alt="Luna Calico Cat" />
            <div className="status-badge-top available">
              <span className="dot green"></span>
              <span>Available</span>
            </div>
            <button type="button" className="fav-btn" aria-label="Favorite Luna">
              <span className="material-symbols-outlined">favorite</span>
            </button>
            <div className="distance-overlay">
              <span className="material-symbols-outlined icon-xs">near_me</span>
              <span>1.8 km dari Haven Hill</span>
            </div>
          </div>

          <div className="pet-card-body">
            <div>
              <div className="pet-title-row">
                <h3 className="text-headline-sm">Luna</h3>
                <span className="gender-label">
                  <span className="material-symbols-outlined icon-sm text-primary">female</span>
                  Betina
                </span>
              </div>
              <p className="text-body-sm">Calico Domestic Shorthair • 8 Bulan</p>

              <div className="trait-chips">
                <span className="trait-chip">
                  <span className="material-symbols-outlined icon-xs">spa</span>
                  Tenang &amp; Manja
                </span>
                <span className="trait-chip">
                  <span className="material-symbols-outlined icon-xs">apartment</span>
                  Cocok di Apartemen
                </span>
                <span className="trait-chip">
                  <span className="material-symbols-outlined icon-xs">medical_services</span>
                  Steril &amp; Sehat
                </span>
              </div>
            </div>

            <a href="#contact" className="btn btn-primary btn-full">
              <span>Kenalan &amp; Adopsi Luna</span>
              <span className="material-symbols-outlined icon-md">arrow_forward</span>
            </a>
          </div>
        </article>

        
        <article className="pet-card">
          <div className="pet-card-media">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC41L8_smfYRAjAFolJrhZtTxU_VNlPStcQakV61qf1foCszwLqeamK37h6EzikmRVm-4Y7ZyOXXPszFDmdmZYDW97t8Gzh03I_E7sod0vkTbAOXeXTi3Fc3F-XXKa-YthYdp02E9j1G5E50XDpDx8DnGU2XQfPL5-cv4VkC2zihtkDwg3-1FJZJW3eCx0VLNf1c-_RTRG0fKQuQfeJNA36a-8jk6tUh7paBh2dxELTgYUW9IQg953U" alt="Bobi Corgi Mix" />
            <div className="status-badge-top foster">
              <span className="dot orange"></span>
              <span>Foster Hold</span>
            </div>
            <button type="button" className="fav-btn" aria-label="Favorite Bobi">
              <span className="material-symbols-outlined">favorite</span>
            </button>
            <div className="distance-overlay">
              <span className="material-symbols-outlined icon-xs">near_me</span>
              <span>3.1 km dari Haven Hill</span>
            </div>
          </div>

          <div className="pet-card-body">
            <div>
              <div className="pet-title-row">
                <h3 className="text-headline-sm">Bobi</h3>
                <span className="gender-label">
                  <span className="material-symbols-outlined icon-sm text-primary">male</span>
                  Jantan
                </span>
              </div>
              <p className="text-body-sm">Corgi Mix • 2 Tahun</p>

              <div className="trait-chips">
                <span className="trait-chip">
                  <span className="material-symbols-outlined icon-xs">directions_run</span>
                  Senang Bermain
                </span>
                <span className="trait-chip">
                  <span className="material-symbols-outlined icon-xs">pets</span>
                  Akrab dengan Anjing Lain
                </span>
                <span className="trait-chip">
                  <span className="material-symbols-outlined icon-xs">verified</span>
                  Microchipped
                </span>
              </div>
            </div>

            <a href="#contact" className="btn btn-neutral btn-full">
              <span>Ajukan Waitlist Bobi</span>
              <span className="material-symbols-outlined icon-md">hourglass_empty</span>
            </a>
          </div>
        </article>
      </div>
    </section>

    
    <section className="container">
      <div className="journey-banner">
        <div className="journey-header">
          <div>
            <span className="text-label-sm text-tertiary">LANGKAH MUDAH MENUJU RUMAH BAHAGIA</span>
            <h2 className="text-headline-md">4 Langkah Mudah Alur Adopsi PawHome</h2>
          </div>
          <a href="#guide" className="btn btn-white">
            <span>Baca Panduan Lengkap</span>
            <span className="material-symbols-outlined icon-sm">open_in_new</span>
          </a>
        </div>

        <div className="grid-4">
          <div className="step-mini-card">
            <div className="step-mini-top">
              <span className="step-num-circle">1</span>
              <span className="material-symbols-outlined text-primary">manage_search</span>
            </div>
            <h4 className="text-title-md">Pilih Anabul</h4>
            <p className="text-body-sm">Jelajahi profil, kepribadian, dan riwayat kesehatan yang cocok dengan ritme Anda.</p>
          </div>

          <div className="step-mini-card">
            <div className="step-mini-top">
              <span className="step-num-circle">2</span>
              <span className="material-symbols-outlined text-primary">description</span>
            </div>
            <h4 className="text-title-md">Isi Formulir</h4>
            <p className="text-body-sm">Lengkapi data kesiapan rumah, lingkungan tinggal, dan komitmen perawatan jangka panjang.</p>
          </div>

          <div className="step-mini-card">
            <div className="step-mini-top">
              <span className="step-num-circle">3</span>
              <span className="material-symbols-outlined text-primary">handshake</span>
            </div>
            <h4 className="text-title-md">Meet &amp; Greet</h4>
            <p className="text-body-sm">Kunjungi sanctuary atau sambut sesi kunjungan tatap muka untuk memastikan kecocokan ikatan batin.</p>
          </div>

          <div className="step-mini-card">
            <div className="step-mini-top">
              <span className="step-num-circle green">4</span>
              <span className="material-symbols-outlined text-tertiary">home</span>
            </div>
            <h4 className="text-title-md">Bawa Pulang Sahabat</h4>
            <p className="text-body-sm">Tandatangani sertifikat adopsi, terima welcome kit medis, dan mulailah lembaran baru bersama.</p>
          </div>
        </div>
      </div>
    </section>

    
    <section className="container section-block">
      <div className="section-center-head">
        <span className="text-label-md text-tertiary">FOREVER HOMES &amp; HAPPY TALES</span>
        <h2 className="text-headline-lg">Kisah Bahagia Para Sahabat Adopter</h2>
        <p className="text-body-md">Lihat bagaimana cinta dan ruang aman mengubah hidup hewan terlantar menjadi sahabat sejati keluarga.</p>
      </div>

      <div className="grid-3">
        <div className="testimonial-card">
          <div>
            <div className="stars-row">
              <span className="material-symbols-outlined icon-filled">star</span>
              <span className="material-symbols-outlined icon-filled">star</span>
              <span className="material-symbols-outlined icon-filled">star</span>
              <span className="material-symbols-outlined icon-filled">star</span>
              <span className="material-symbols-outlined icon-filled">star</span>
            </div>
            <p className="quote-italic">
              “Proses adopsi Milo sangat terstruktur dan penuh kepedulian. Tim PawHome membimbing transisi pengenalan dengan kucing kami di rumah sampai semuanya akur. Milo kini anggota keluarga tak terpisahkan.”
            </p>
          </div>
          <div className="adopter-profile">
            <div className="adopter-avatar">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqGRzIwwJOMa_z9fG33YE3KsUNmBPCHV8iFo4_Pm7Y4-jz7RBHq8yci_6Vutgyy6sSl7DvvPMAJKPGYDzyoc6RtY-HgIgL5h37gZxyVYRbm-FeUocT_nkN0MEh0CV8UTYmk-QW4kbqc1dbIAAU8xvfV6BiDZ2DvGJfxkt0IFBW1-7UcvBowS-tBt9QTb4iCvLGeXE6LAebsRNoxXdjod0Ln2aqBtlzR9ZmgMxO-J4_Lq0bGLArylrQ" alt="Sarah & Milo" />
            </div>
            <div>
              <h4 className="text-title-md">Sarah &amp; Milo</h4>
              <p className="text-body-sm">Adopsi Desember 2024 • Jakarta Selatan</p>
            </div>
          </div>
        </div>

        <div className="testimonial-card">
          <div>
            <div className="stars-row">
              <span className="material-symbols-outlined icon-filled">star</span>
              <span className="material-symbols-outlined icon-filled">star</span>
              <span className="material-symbols-outlined icon-filled">star</span>
              <span className="material-symbols-outlined icon-filled">star</span>
              <span className="material-symbols-outlined icon-filled">star</span>
            </div>
            <p className="quote-italic">
              “Ciki diselamatkan dari jalanan dengan kondisi malnutrisi parah. Namun saat kami adopsi dari PawHome, bulunya sudah lebat dan ceria. Hotline pasca-adopsi juga sangat sigap menjawab pertanyaan pakan.”
            </p>
          </div>
          <div className="adopter-profile">
            <div className="adopter-avatar">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQdkgCJz5sbNL8W3Z8D4_3DvDNQrvRDlLreD469zey6BxbkvvNdspW3kLWWyf89i09Oe4uiEtUJum0k78HsfiDI7w6G0PQISplz31P0nk1l9XVCeJOWy_TvrbRhcPRW8J3q3CCHbJVxFGGIKHl-0J9gnCQfXHjywed6vn79y4vvNiUkhQJGppk2UcySH5qknufuFi6BD441vlgAM6e4nR7LmXW-DXzNLyQxlGDuq2Kj_ptg5tboMjU" alt="Dimas & Ciki" />
            </div>
            <div>
              <h4 className="text-title-md">Dimas &amp; Ciki</h4>
              <p className="text-body-sm">Adopsi Januari 2025 • Tangerang</p>
            </div>
          </div>
        </div>

        <div className="testimonial-card">
          <div>
            <div className="stars-row">
              <span className="material-symbols-outlined icon-filled">star</span>
              <span className="material-symbols-outlined icon-filled">star</span>
              <span className="material-symbols-outlined icon-filled">star</span>
              <span className="material-symbols-outlined icon-filled">star</span>
              <span className="material-symbols-outlined icon-filled">star</span>
            </div>
            <p className="quote-italic">
              “Keputusan terbaik hidup kami! Shelter ini sangat higienis, stafnya ramah dan tidak mempersulit, namun tetap teliti memastikan keamanan tempat tinggal kami. Terima kasih PawHome!”
            </p>
          </div>
          <div className="adopter-profile">
            <div className="adopter-avatar">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRy_v8eP5U2RJ0oEgYK_1BalqQUMrVID5Pp2TImq_GOoCSQmyjMOpn9h56kgAhk9wFc4o397-Tjz5ju6j_UEybwQyOzJswqvCdrgZf4FNvvXmkr0uZe8BF3jm0ZqFJnp2-H4Lbk5ObpqgKwZ6pcRqFe7GXUdDPhFhA1_QThKiNQSt0qFf7WTJZ2Hzu6sWKR5No-FKAsRqTugucMtUSLzPf35tDfEeGOxb1ShRlAeqsa5vOoAHTIhu4" alt="Rina & Kevin" />
            </div>
            <div>
              <h4 className="text-title-md">Rina &amp; Kevin</h4>
              <p className="text-body-sm">Adopsi Februari 2025 • Bandung</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section className="container">
      <div className="why-adopt-container">
        <div className="section-center-head">
          <span className="text-label-md text-primary">STANDAR PERLINDUNGAN TERBAIK</span>
          <h2 className="text-headline-lg">Mengapa Memilih Adopsi di PawHome?</h2>
          <p className="text-body-md">Kami menempatkan kesejahteraan anabul dan ketenangan adopter sebagai pilar utama seluruh operasional shelter.</p>
        </div>

        <div className="grid-3">
          <div className="feature-card">
            <div className="feature-icon-box green">
              <span className="material-symbols-outlined icon-2xl">vaccines</span>
            </div>
            <h3 className="text-headline-sm">100% Vaccine Certified</h3>
            <p className="text-body-md">
              Setiap satwa menerima vaksinasi inti bertahap lengkap, obat cacing rutin, dan sterilisasi terverifikasi demi menjaga imunitas jangka panjang.
            </p>
            <div className="feature-check text-tertiary">
              <span className="material-symbols-outlined icon-sm">check_circle</span>
              <span>Buku Vaksinasi Resmi</span>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon-box primary">
              <span className="material-symbols-outlined icon-2xl">health_and_safety</span>
            </div>
            <h3 className="text-headline-sm">Comprehensive Medical Checkup</h3>
            <p className="text-body-md">
              Pemeriksaan klinis mendalam oleh dokter hewan mitra: skrining virus, tes darah, perawatan gigi, hingga profil perangai emosional anabul.
            </p>
            <div className="feature-check text-primary">
              <span className="material-symbols-outlined icon-sm">check_circle</span>
              <span>Transparansi Riwayat Medis</span>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon-box secondary">
              <span className="material-symbols-outlined icon-2xl">support_agent</span>
            </div>
            <h3 className="text-headline-sm">24/7 Post-Adoption Support</h3>
            <p className="text-body-md">
              Anda tidak sendirian. Dapatkan akses konsultasi darurat perilaku dan penyesuaian pakan dengan tim relawan kami kapan pun dibutuhkan.
            </p>
            <div className="feature-check text-secondary">
              <span className="material-symbols-outlined icon-sm">check_circle</span>
              <span>Komunitas Foster Terhubung</span>
            </div>
          </div>
        </div>

        <div className="why-footnote">
          <span className="text-body-md">Punya pertanyaan seputar syarat kelayakan tempat tinggal?</span>
          <a href="#contact" className="link-arrow">
            <span>Hubungi Konselor Adopsi Kami</span>
            <span className="material-symbols-outlined icon-md">chat</span>
          </a>
        </div>
      </div>
    </section>

  </main>
  );
}
