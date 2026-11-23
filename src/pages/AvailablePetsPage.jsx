import PetsManager from "../components/PetsManager";

export default function AvailablePetsPage() {
  return (
    <main className="page-main">

    
    <section className="container section-block">
      <div className="breadcrumb-bar">
        <span>Sanctuary</span>
        <span className="material-symbols-outlined icon-xs">chevron_right</span>
        <span className="text-primary">Katalog Adopsi Resmi</span>
        <span className="verified-mini-pill">
          <span className="dot green"></span>
          <span>100% Terverifikasi Sehat</span>
        </span>
      </div>

      <div className="catalog-top-row">
        <div>
          <h1 className="text-display">
            Temukan Sahabat <span className="wavy-underline">Berbulumu</span>
          </h1>
          <p className="text-body-lg">
            18 anabul sehat, terlatih, dan siap mengisi harimu dengan cinta seumur hidup di bawah naungan PawHome Sanctuary.
          </p>
        </div>

        <div className="metric-mini-card">
          <div className="feature-icon-box green">
            <span className="material-symbols-outlined icon-2xl">volunteer_activism</span>
          </div>
          <div>
            <div className="text-label-sm">TINGKAT KEBERHASILAN</div>
            <div className="text-headline-sm">98.4% <span className="text-body-sm text-tertiary">Forever Homes</span></div>
          </div>
        </div>
      </div>

      <div className="search-filter-bar">
        <div className="search-input-wrap">
          <span className="material-symbols-outlined">search</span>
          <input type="text" className="search-input" placeholder="Cari berdasarkan nama, ras, warna, atau kebiasaan khusus (mis. 'tenang', 'loyal')..." />
        </div>

        <div className="species-pills">
          <button type="button" className="species-pill active">
            <span className="material-symbols-outlined icon-sm">pets</span>
            <span>Semua Hewan</span>
            <span className="pill-count">18</span>
          </button>
          <button type="button" className="species-pill">
            <span className="material-symbols-outlined icon-sm">cruelty_free</span>
            <span>Kucing (Cat)</span>
            <span className="pill-count">10</span>
          </button>
          <button type="button" className="species-pill">
            <span className="material-symbols-outlined icon-sm">sound_detection_dog_barking</span>
            <span>Anjing (Dog)</span>
            <span className="pill-count">7</span>
          </button>
          <button type="button" className="species-pill">
            <span className="material-symbols-outlined icon-sm">category</span>
            <span>Lainnya</span>
            <span className="pill-count">1</span>
          </button>
        </div>
      </div>

      
      <div className="catalog-layout">
        
        <aside className="filter-sidebar">
          <div className="filter-panel">
            <div className="filter-panel-header">
              <div className="brand-group">
                <span className="material-symbols-outlined text-primary">tune</span>
                <span className="text-title-md">Filter Adopsi</span>
              </div>
              <button type="button" className="text-label-sm text-primary">Atur Ulang</button>
            </div>

            <div className="filter-group">
              <div className="filter-group-title">
                <span>Jenis Kelamin</span>
                <span className="text-label-sm text-body-sm">Semua</span>
              </div>
              <div className="checkbox-grid-2">
                <label className="check-box-row">
                  <input type="checkbox" defaultChecked />
                  <span>Jantan</span>
                  <span className="text-body-sm">(11)</span>
                </label>
                <label className="check-box-row">
                  <input type="checkbox" defaultChecked />
                  <span>Betina</span>
                  <span className="text-body-sm">(7)</span>
                </label>
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-group-title">
                <span>Rentang Usia</span>
              </div>
              <label className="check-box-row plain">
                <input type="checkbox" />
                <span>Kitten / Puppy (&lt; 1 thn)</span>
                <span className="text-label-sm">4</span>
              </label>
              <label className="check-box-row">
                <input type="checkbox" defaultChecked />
                <span>Dewasa / Adult (1 – 6 thn)</span>
                <span className="text-label-sm text-primary">11</span>
              </label>
              <label className="check-box-row plain">
                <input type="checkbox" />
                <span>Senior (7+ thn)</span>
                <span className="text-label-sm">3</span>
              </label>
            </div>

            <div className="filter-group">
              <div className="filter-group-title">
                <span>Ukuran Tubuh</span>
              </div>
              <div className="size-grid-3">
                <button type="button" className="size-btn">
                  Kecil
                  <small>&lt; 7 kg</small>
                </button>
                <button type="button" className="size-btn active">
                  Sedang
                  <small>7 – 18 kg</small>
                </button>
                <button type="button" className="size-btn">
                  Besar
                  <small>&gt; 18 kg</small>
                </button>
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-group-title">
                <span>Karakter &amp; Gaya Hidup</span>
              </div>
              <div className="lifestyle-tags">
                <span className="lifestyle-tag active">
                  <span className="material-symbols-outlined icon-xs">child_care</span>
                  Ramah Anak
                </span>
                <span className="lifestyle-tag">
                  <span className="material-symbols-outlined icon-xs">spa</span>
                  Tenang &amp; Santai
                </span>
                <span className="lifestyle-tag">
                  <span className="material-symbols-outlined icon-xs">bolt</span>
                  Aktif / Playful
                </span>
                <span className="lifestyle-tag">
                  <span className="material-symbols-outlined icon-xs">home</span>
                  Cocok Apartemen
                </span>
                <span className="lifestyle-tag">
                  <span className="material-symbols-outlined icon-xs">nature_people</span>
                  Outdoor Friendly
                </span>
              </div>
            </div>

            <div className="protocol-box">
              <div className="section-kicker text-tertiary">
                <span className="material-symbols-outlined icon-md">verified</span>
                <span>Protokol Kesehatan Shelter</span>
              </div>
              <p className="text-body-sm">Seluruh hewan telah lulus uji lab fiv/felv atau distemper, vaksinasi inti terbit, dan obat cacing rutin.</p>
              <label className="check-box-row plain">
                <input type="checkbox" defaultChecked />
                <span>Sudah Sterilisasi / Kastrasi</span>
              </label>
              <label className="check-box-row plain">
                <input type="checkbox" defaultChecked />
                <span>Bebas Parasit &amp; Microchipped</span>
              </label>
            </div>

            <button type="button" className="btn btn-primary btn-full">
              <span className="material-symbols-outlined icon-md">filter_alt</span>
              <span>Terapkan 4 Filter Aktif</span>
            </button>
          </div>

          <div className="foster-promo-card">
            <span className="material-symbols-outlined icon-xl text-secondary">favorite</span>
            <div>
              <h4 className="text-title-md">Uji Coba Foster 14 Hari</h4>
              <p className="text-body-sm">Belum yakin 100%? Cobalah program asuh sementara untuk merasakan kecocokan kimiawi di rumah Anda.</p>
            </div>
          </div>
        </aside>

        
        <div className="catalog-main-col">
          <div className="sort-header-bar">
            <div className="brand-group">
              <span className="text-headline-sm">18 Hewan Siap Adopsi</span>
              <span className="verified-mini-pill">Semua Wilayah</span>
            </div>
            <div className="brand-group">
              <label htmlFor="sort-select" className="text-label-md">Urutkan:</label>
              <select defaultValue="" id="sort-select" className="select-box">
                <option>Paling Membutuhkan Rumah</option>
                <option>Terbaru Bergabung</option>
                <option>Jarak Terdekat</option>
                <option>Usia Termuda</option>
              </select>
            </div>
          </div>

          <div className="grid-3">
            
            <article className="pet-card">
              <div className="pet-card-media square">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPWPGV_ySGXUgC8e0LDy8MSrn2-0rHq8EwTdeM1T3DeLP7ZtfDpJXNtfd-lwt2Nw8HciuLsMckB6579ppV8JaFiXD5aoyz7QvRbktzpOT8pG2zWuEJUWv91KonZi8OETVJBa3Holi02y06TGsrBZdLCcFQCcYqfDwOMt7Bq9Nt-RJCm7t5CwsM5PXPzJ9EfyeWOifLLHovCaDE5tCw1tJOyf7HgsGG9KRMNeu1qR5AJjadXSe6g1rK" alt="Milo Tabby Cat" />
                <button type="button" className="fav-btn" aria-label="Favorite Milo">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
                <div className="status-pill-bottom text-tertiary">
                  <span className="dot green"></span>
                  <span>Siap Dijemput</span>
                </div>
              </div>
              <div className="pet-card-body compact">
                <div>
                  <div className="pet-title-row">
                    <h2 className="text-title-md">Milo</h2>
                    <span className="gender-tag male">Jantan</span>
                  </div>
                  <p className="text-body-sm">Tabby Orange Domestik • 1.5 Tahun</p>
                  <p className="text-label-sm text-secondary">
                    <span className="material-symbols-outlined icon-xs">location_on</span>
                    Haven Hill Haven (2.4 km)
                  </p>
                  <div className="quote-mini-box">
                    “Gemar mendengkur saat dipangku dan hobi menyapa tamu dengan sentuhan hidung.”
                  </div>
                  <div className="trait-chips">
                    <span className="trait-chip">Vaksin Penuh</span>
                    <span className="trait-chip">Litter Trained</span>
                  </div>
                </div>
                <div className="card-dual-actions">
                  <a href="#guide" className="btn-sm btn-neutral">Detail Profil</a>
                  <a href="#contact" className="btn-sm btn-primary">Adopsi Milo</a>
                </div>
              </div>
            </article>

            
            <article className="pet-card">
              <div className="pet-card-media square">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU1oy5rnLn6UmBNyQKJ0gpVY-E4Mc4TvJILCaujXKKjLP_B00pSWh677jJRkfKqBd4Nh8ODb-iGwA3cWYcgTFulLfrZM_CXs2LFZC402hU5oCGppkliyaHnCLT2joAsXhnYIByBv_gc_K2s3iFiuiuoEJxDjau9wTjS4xXJxn0Hybh6rZYln716JWKPJoETuxPsmHujuaPynA9rc-YcP-g9nnsyv027sMNNJR06J8127v3RZAEMCIB" alt="Rocky Golden Retriever" />
                <button type="button" className="fav-btn active" aria-label="Favorite Rocky">
                  <span className="material-symbols-outlined icon-filled">favorite</span>
                </button>
                <div className="status-pill-bottom text-secondary">
                  <span className="dot orange"></span>
                  <span>2 Aplikasi Masuk</span>
                </div>
              </div>
              <div className="pet-card-body compact">
                <div>
                  <div className="pet-title-row">
                    <h2 className="text-title-md">Rocky</h2>
                    <span className="gender-tag male">Jantan</span>
                  </div>
                  <p className="text-body-sm">Golden Retriever Murni • 2.5 Tahun</p>
                  <p className="text-label-sm text-secondary">
                    <span className="material-symbols-outlined icon-xs">location_on</span>
                    Sanctuary Meadow (4.1 km)
                  </p>
                  <div className="quote-mini-box">
                    “Partner jogging setia! Sangat ramah anak kecil dan suka diajak bermain tangkap bola.”
                  </div>
                  <div className="trait-chips">
                    <span className="trait-chip">Ramah Anak</span>
                    <span className="trait-chip">Obedience Trained</span>
                  </div>
                </div>
                <div className="card-dual-actions">
                  <a href="#guide" className="btn-sm btn-neutral">Detail Profil</a>
                  <a href="#contact" className="btn-sm btn-primary">Adopsi Rocky</a>
                </div>
              </div>
            </article>

            
            <article className="pet-card">
              <div className="pet-card-media square">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDANYoXHZZR11waSv8UR24Vv_gbSo0arJWKcjxsHJ1EU4TcxT551hkPvFG78TDqUkMOm6rX_5f_VfLV_jVDX2YVkcoBFZXij58xssYBYSXVLSK7ZydV0muf_YfZTcyO6eDe7av0TCUeL6Z4DDya2YZv7Xx7KyruejDi4yMSzERALcpOpZyg8G1IsQ-PkMj6RTN80AtSDwn1jYMSLESneeO9GEmEuCxNDDEhQuKYiwYNy0tt-zWFwULT" alt="Cleo Scottish Fold Mix" />
                <button type="button" className="fav-btn" aria-label="Favorite Cleo">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
                <div className="status-pill-bottom text-tertiary">
                  <span className="dot green"></span>
                  <span>Siap Dijemput</span>
                </div>
              </div>
              <div className="pet-card-body compact">
                <div>
                  <div className="pet-title-row">
                    <h2 className="text-title-md">Cleo</h2>
                    <span className="gender-tag female">Betina</span>
                  </div>
                  <p className="text-body-sm">Scottish Fold Mix • 11 Bulan</p>
                  <p className="text-label-sm text-secondary">
                    <span className="material-symbols-outlined icon-xs">location_on</span>
                    Haven Hill Haven (2.4 km)
                  </p>
                  <div className="quote-mini-box">
                    “Ratu ketenangan. Cocok bagi Anda yang bekerja dari rumah (WFH) dan butuh teman sunyi.”
                  </div>
                  <div className="trait-chips">
                    <span className="trait-chip">Tenang</span>
                    <span className="trait-chip">Indoor Only</span>
                  </div>
                </div>
                <div className="card-dual-actions">
                  <a href="#guide" className="btn-sm btn-neutral">Detail Profil</a>
                  <a href="#contact" className="btn-sm btn-primary">Adopsi Cleo</a>
                </div>
              </div>
            </article>

            
            <article className="pet-card">
              <div className="pet-card-media square">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWLUeR-EEYyyfos8bdCpFUVeCL2wwPhg4Ngd7I6yf7ePy7hpsA7FRV2kZrvJeIvU0nsBV-FsKszVSArL9jvHir1QQfg90y1IHBmxzZhScKFRmPrfGrM_I4yVCwZ2sVWWOVUmvii5GQvBnmgxbG3Bm6DzIxcUpCdPdPYLE0U36fFyiq9shmiZkBBSEGwZP_Ar1-1FhBuOExWtQwruOqUQ0VVdLYouNo4X6z92C57N8so6ySUrFm0vzI" alt="Bella Tricolor Beagle" />
                <button type="button" className="fav-btn" aria-label="Favorite Bella">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
                <div className="status-pill-bottom text-tertiary">
                  <span className="dot green"></span>
                  <span>Siap Dijemput</span>
                </div>
              </div>
              <div className="pet-card-body compact">
                <div>
                  <div className="pet-title-row">
                    <h2 className="text-title-md">Bella</h2>
                    <span className="gender-tag female">Betina</span>
                  </div>
                  <p className="text-body-sm">Tricolor Beagle • 1.2 Tahun</p>
                  <p className="text-label-sm text-secondary">
                    <span className="material-symbols-outlined icon-xs">location_on</span>
                    Valley Foster Home (5.8 km)
                  </p>
                  <div className="quote-mini-box">
                    “Rasa ingin tahu tinggi, pintar belajar trik baru, dan sangat suka petualangan sore hari!”
                  </div>
                  <div className="trait-chips">
                    <span className="trait-chip">Aktif &amp; Lincah</span>
                    <span className="trait-chip">Steril OK</span>
                  </div>
                </div>
                <div className="card-dual-actions">
                  <a href="#guide" className="btn-sm btn-neutral">Detail Profil</a>
                  <a href="#contact" className="btn-sm btn-primary">Adopsi Bella</a>
                </div>
              </div>
            </article>

            
            <article className="pet-card">
              <div className="pet-card-media square">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUdlBykUkMYLI9XrUDdUIxmKT_ZO1MTC6GrizHhtrSJU2I12K9iQuyz61nMWRlmApIFHLzlQdr_KXlZDg8gL3P4TpHBYGYntgi190Po5l3uk04gTBTEuQO62wNW2xT6scUIlA5KF3L4TyAdsUdPItUrPC9xwbZt28x1N_Mncr0DzbfUlytyxT-BlXn1sC9sckIVJmQGa6yPG8Qo2taO8w4ONO0IDDOwZvD1otzBTcQKLB1NHZCl7Lo" alt="Oreo Tuxedo Cat" />
                <button type="button" className="fav-btn" aria-label="Favorite Oreo">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
                <div className="status-pill-bottom text-primary">
                  <span className="dot"></span>
                  <span>Urgent Foster</span>
                </div>
              </div>
              <div className="pet-card-body compact">
                <div>
                  <div className="pet-title-row">
                    <h2 className="text-title-md">Oreo</h2>
                    <span className="gender-tag male">Jantan</span>
                  </div>
                  <p className="text-body-sm">Domestic Tuxedo • 3 Tahun</p>
                  <p className="text-label-sm text-secondary">
                    <span className="material-symbols-outlined icon-xs">location_on</span>
                    Haven Hill Haven (2.4 km)
                  </p>
                  <div className="quote-mini-box">
                    “Tuan berdasi yang sopan, suka menggosokkan kepala dan sangat menyayangi manusia.”
                  </div>
                  <div className="trait-chips">
                    <span className="trait-chip">Penyayang</span>
                    <span className="trait-chip">Kastrasi Lengkap</span>
                  </div>
                </div>
                <div className="card-dual-actions">
                  <a href="#guide" className="btn-sm btn-neutral">Detail Profil</a>
                  <a href="#contact" className="btn-sm btn-primary">Adopsi Oreo</a>
                </div>
              </div>
            </article>

            
            <article className="pet-card">
              <div className="pet-card-media square">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuASep_MNps_GGAjqhqEAYImFjSk9_4AwGj94lkVOP0Y1CfN9BOzidJffWJYrzsEfhohyYSlFQInaWNMRT_mdvm9sJM-Oiwx0cy31zvx4CGRPXHWBhhmO5uHUJifdcbefg1olATEeq-6rsjkEHcZEHHsPa8ywmYdX7Br1sBQ7q6dDgRN1YVEHtSYwB_Gez8lCM9X0kd7W0Ud09aFRPDHlss9glMNc0RfOHxJ9PxqfMPhmAW-RYVX20h1" alt="Bruno Chocolate Labrador" />
                <button type="button" className="fav-btn" aria-label="Favorite Bruno">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
                <div className="status-pill-bottom text-tertiary">
                  <span className="dot green"></span>
                  <span>Siap Dijemput</span>
                </div>
              </div>
              <div className="pet-card-body compact">
                <div>
                  <div className="pet-title-row">
                    <h2 className="text-title-md">Bruno</h2>
                    <span className="gender-tag male">Jantan</span>
                  </div>
                  <p className="text-body-sm">Chocolate Labrador • 2 Tahun</p>
                  <p className="text-label-sm text-secondary">
                    <span className="material-symbols-outlined icon-xs">location_on</span>
                    Meadow Branch (3.7 km)
                  </p>
                  <div className="quote-mini-box">
                    “Hati emas berbadan besar. Sangat sabar, patuh, dan menyukai sesi berenang di akhir pekan.”
                  </div>
                  <div className="trait-chips">
                    <span className="trait-chip">Sangat Loyal</span>
                    <span className="trait-chip">House Trained</span>
                  </div>
                </div>
                <div className="card-dual-actions">
                  <a href="#guide" className="btn-sm btn-neutral">Detail Profil</a>
                  <a href="#contact" className="btn-sm btn-primary">Adopsi Bruno</a>
                </div>
              </div>
            </article>
          </div>

          
          <div className="pagination-bar">
            <span className="text-body-sm">Menampilkan 1 – 6 dari 18 anabul</span>
            <div className="page-numbers">
              <button type="button" className="page-btn" aria-label="Previous">
                <span className="material-symbols-outlined icon-md">chevron_left</span>
              </button>
              <button type="button" className="page-btn active">1</button>
              <button type="button" className="page-btn">2</button>
              <button type="button" className="page-btn">3</button>
              <button type="button" className="page-btn" aria-label="Next">
                <span className="material-symbols-outlined icon-md">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <PetsManager />

    <section className="container">
      <div className="consult-gradient-banner">
        <div>
          <div className="overline-badge">
            <span className="material-symbols-outlined icon-sm">psychology</span>
            <span>Layanan Konsultasi Matchmaking Terpandu</span>
          </div>
          <h2 className="text-headline-lg text-white">Konsultasi Adopsi Khusus: Belum Menemukan Kecocokan?</h2>
          <p className="text-body-md text-white">
            Belum menemukan kecocokan kepribadian? Tim rescue kami siap membantu matchmaking anabul yang sesuai dengan gaya hidup, ukuran hunian, dan rutinitas harian keluarga Anda tanpa pungutan biaya.
          </p>
          <div className="consult-checks">
            <span>✓ Verifikasi Etis &amp; Aman</span>
            <span>✓ Dukungan Medis Lanjutan</span>
            <span>✓ Garansi Kompatibilitas</span>
          </div>
        </div>

        <div className="consult-actions">
          <a href="#contact" className="btn btn-lg btn-white">
            <span className="material-symbols-outlined">forum</span>
            <span>Hubungi Tim Shelter</span>
          </a>
          <a href="#guide" className="btn btn-ghost-white">
            <span className="material-symbols-outlined icon-md">menu_book</span>
            <span>Pelajari Alur Adopsi</span>
          </a>
        </div>
      </div>
    </section>

  </main>
  );
}
