export default function ContactPage() {
  return (
    <main className="page-main">

    <section className="container section-block">
      
      <div className="section-header-row">
        <div>
          <div className="overline-badge green-tint">
            <span className="dot green"></span>
            <span>LAYANAN TERBUKA SETIAP HARI</span>
          </div>
          <h1 className="text-display">Adoption &amp; Contact</h1>
          <p className="text-body-lg">
            Kirim formulir pengajuan adopsi atau hubungi shelter PawHome langsung untuk janji temu.
          </p>
        </div>

        <div className="overline-badge">
          <span className="material-symbols-outlined icon-md text-primary icon-filled">bolt</span>
          <span>Tim adopsi kami merespon dalam waktu 1x24 jam kerja.</span>
        </div>
      </div>

      
      <div className="contact-layout">
        
        <div className="form-panel">
          <div className="form-header">
            <div>
              <span className="text-label-sm text-primary">LANGKAH KOMITMEN KASIH</span>
              <h2 className="text-headline-md">Formulir Pengajuan Adopsi</h2>
            </div>
            <div className="verified-mini-pill">
              <span className="material-symbols-outlined icon-sm text-tertiary">verified_user</span>
              <span>Verifikasi Resmi</span>
            </div>
          </div>

          <form action="#contact" method="get" className="form-stack">
            <div className="form-row-2">
              <div className="field-group">
                <label htmlFor="applicant-name" className="field-label">Nama Lengkap Sesuai KTP</label>
                <div className="input-icon-wrap">
                  <span className="material-symbols-outlined">person</span>
                  <input type="text" id="applicant-name" name="name" className="form-control" placeholder="mis. Sarah Anindita" required />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="applicant-email" className="field-label">Alamat Email Aktif</label>
                <div className="input-icon-wrap">
                  <span className="material-symbols-outlined">mail</span>
                  <input type="email" id="applicant-email" name="email" className="form-control" placeholder="sarah.anindita@email.com" required />
                </div>
              </div>
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label htmlFor="applicant-phone" className="field-label">Nomor HP / WhatsApp</label>
                <div className="input-icon-wrap">
                  <span className="material-symbols-outlined">phone_iphone</span>
                  <input type="tel" id="applicant-phone" name="phone" className="form-control" placeholder="0812-3456-7890" required />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="pet-selection" className="field-label">Hewan yang Ingin Diadopsi</label>
                <div className="input-icon-wrap">
                  <span className="material-symbols-outlined">pets</span>
                  <select defaultValue="" id="pet-selection" name="pet" className="form-control" required>
                    <option value="" disabled>Pilih salah satu sahabat...</option>
                    <option value="milo">Milo — Kucing Tabby Orange (1.5 Tahun)</option>
                    <option value="luna">Luna — Kucing Calico Domestik (8 Bulan)</option>
                    <option value="bobi">Bobi — Corgi Mix (2 Tahun)</option>
                    <option value="rocky">Rocky — Golden Retriever (2.5 Tahun)</option>
                    <option value="cleo">Cleo — Scottish Fold Mix (11 Bulan)</option>
                    <option value="bella">Bella — Tricolor Beagle (1.2 Tahun)</option>
                    <option value="oreo">Oreo — Domestic Tuxedo (3 Tahun)</option>
                    <option value="bruno">Bruno — Chocolate Labrador (2 Tahun)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="field-group">
              <div className="field-label">
                <span>Tipe Tempat Tinggal Calon Adopter</span>
                <span className="text-body-sm">Kriteria lingkungan sangat penting bagi kenyamanan hewan</span>
              </div>

              <div className="housing-grid-3">
                <label className="housing-option selected">
                  <div className="housing-top">
                    <div className="housing-icon">
                      <span className="material-symbols-outlined">cottage</span>
                    </div>
                    <span className="material-symbols-outlined text-primary icon-filled">check_circle</span>
                  </div>
                  <span className="text-title-md">Rumah Pribadi</span>
                  <span className="text-body-sm">Memiliki halaman / pagar aman</span>
                </label>

                <label className="housing-option">
                  <div className="housing-top">
                    <div className="housing-icon">
                      <span className="material-symbols-outlined">apartment</span>
                    </div>
                    <span className="material-symbols-outlined">radio_button_unchecked</span>
                  </div>
                  <span className="text-title-md">Apartemen</span>
                  <span className="text-body-sm">Kebijakan pet-friendly terverifikasi</span>
                </label>

                <label className="housing-option">
                  <div className="housing-top">
                    <div className="housing-icon">
                      <span className="material-symbols-outlined">home_work</span>
                    </div>
                    <span className="material-symbols-outlined">radio_button_unchecked</span>
                  </div>
                  <span className="text-title-md">Kos / Sewa</span>
                  <span className="text-body-sm">Ada persetujuan pemilik hunian</span>
                </label>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="pet-experience" className="field-label">Pengalaman Memelihara Hewan</label>
              <div className="input-icon-wrap">
                <span className="material-symbols-outlined">volunteer_activism</span>
                <select defaultValue="" id="pet-experience" name="experience" className="form-control" required>
                  <option value="" disabled>Pilih tingkat pengalaman Anda...</option>
                  <option value="pemula">Pemula (Siap belajar didampingi relawan PawHome)</option>
                  <option value="pernah">Pernah punya hewan sebelumnya</option>
                  <option value="berpengalaman">Berpengalaman merawat hewan khusus</option>
                </select>
              </div>
            </div>

            <div className="field-group">
              <div className="field-label">
                <label htmlFor="adoption-reason">Mengapa Ingin Mengadopsi?</label>
                <span className="text-body-sm">Min. 50 karakter</span>
              </div>
              <textarea id="adoption-reason" name="reason" rows="4" className="form-textarea" placeholder="Ceritakan motivasi Anda, rutinitas harian di rumah, komitmen waktu untuk mengajak bermain, serta kesiapan anggaran biaya medis dan makanan berkualitas..." required></textarea>
            </div>

            <label className="agreement-box">
              <input type="checkbox" required />
              <span>
                Saya setuju dengan <strong className="text-primary">syarat &amp; ketentuan adopsi seumur hidup PawHome</strong>, tidak akan menelantarkan/memperjualbelikan hewan, dan bersedia menerima kunjungan tim sanctuary untuk monitoring berkala.
              </span>
            </label>

            <div>
              <button type="submit" className="btn btn-lg btn-primary btn-full">
                <span>Submit Application Adopsi</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <p className="why-footnote text-body-sm">
                <span className="material-symbols-outlined icon-sm text-tertiary">lock</span>
                <span>Data Anda aman dan hanya digunakan untuk kepentingan verifikasi adopsi PawHome.</span>
              </p>
            </div>
          </form>
        </div>

        
        <aside className="sidebar-stack">
          <div className="info-card">
            <div className="brand-group">
              <div className="feature-icon-box primary">
                <span className="material-symbols-outlined icon-2xl">home_health</span>
              </div>
              <div>
                <span className="text-label-sm text-tertiary">SHELTER RESMI TERAKREDITASI</span>
                <h3 className="text-headline-sm">PawHome Sanctuary &amp; Rescue Center</h3>
              </div>
            </div>

            <p className="text-body-sm">
              Pusat rehabilitasi seluas 2.500 m² dengan area sosialisasi terbuka, klinik karantina dokter hewan mandiri, dan taman interaksi bebas stres.
            </p>

            <div className="contact-detail-list">
              <div className="contact-detail-item">
                <div className="detail-icon-box text-primary">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <span className="text-label-sm text-body-sm">Alamat Sanctuary</span>
                  <div className="text-label-lg">Jl. Cemara Asri No. 42, Sanctuary Park</div>
                  <span className="text-body-sm">Jakarta Selatan, DKI Jakarta 12560</span>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon-box text-tertiary">
                  <span className="material-symbols-outlined">chat</span>
                </div>
                <div>
                  <span className="text-label-sm text-body-sm">Telepon &amp; WhatsApp Resmi</span>
                  <div className="text-label-lg">+62 811-2345-6789</div>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon-box text-secondary">
                  <span className="material-symbols-outlined">alternate_email</span>
                </div>
                <div>
                  <span className="text-label-sm text-body-sm">Email Korespondensi Adopsi</span>
                  <div className="text-label-lg">halo@pawhome-shelter.org</div>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon-box text-primary">
                  <span className="material-symbols-outlined">photo_camera</span>
                </div>
                <div>
                  <span className="text-label-sm text-body-sm">Instagram Media &amp; Story</span>
                  <div className="text-label-lg">@pawhome.id (38.4k Pengikut)</div>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon-box">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <div>
                  <span className="text-label-sm text-body-sm">Jam Operasional Visit Sanctuary</span>
                  <div className="text-label-lg">Senin – Minggu: 09:00 – 17:00 WIB</div>
                  <span className="text-label-sm text-primary">* Wajib reservasi slot temu adopsi terlebih dahulu</span>
                </div>
              </div>
            </div>
          </div>

          
          <div className="info-card">
            <div className="pet-title-row">
              <div className="brand-group">
                <span className="dot green"></span>
                <span className="text-title-md">Lokasi Interaktif</span>
              </div>
              <span className="verified-mini-pill">
                <span className="material-symbols-outlined icon-xs">near_me</span>
                <span>Terbuka untuk Adopsi • 4.2 km</span>
              </span>
            </div>

            <div className="map-preview-box">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-OuvziQic3vsXyOUSo1PGI-f6pUg2fY-XnhTPr9X1Q2ZIg2nX_h1iJbKs3rTfU6XPJk3Lzs39offMxmvSjHEBFqz7ZrjUmBB4TxHN2AutlDJt2-4RZtB7J7j9XzGjVzHI6IHb7XW5WtQLHGgdFz6S08Oczi-0rGNO_BpoQfAi9TSDgowL6jMyjprsOFD69NJvcSz7Qr4A449uVVaN72Lrwyzy2WMo9e6hr6LDxohexyZgKb95YcR6" alt="Peta Lokasi PawHome Sanctuary Jakarta" />
              <div className="map-overlay-card">
                <div className="brand-group">
                  <div className="step-num-circle">
                    <span className="material-symbols-outlined icon-sm">pets</span>
                  </div>
                  <div>
                    <p className="text-label-md">PawHome Sanctuary Jakarta</p>
                    <p className="text-body-sm">Kawasan Konservasi &amp; Rehabilitasi</p>
                  </div>
                </div>
                <a href="https://maps.google.com" className="btn-sm btn-primary">Buka</a>
              </div>
            </div>

            <a href="https://maps.google.com" className="btn btn-neutral btn-full">
              <span className="material-symbols-outlined icon-md text-primary">directions</span>
              <span>Petunjuk Arah Menuju Shelter</span>
            </a>
          </div>

          
          <div className="emergency-card">
            <div className="emergency-icon">
              <span className="material-symbols-outlined icon-2xl">emergency_home</span>
            </div>
            <div>
              <h4 className="text-headline-sm">Rescue Darurat (24 Jam)</h4>
              <p className="text-body-sm">
                Menemukan hewan terlantar luka parah, ditabrak, atau induk melahirkan tanpa induk? Hubungi Unit Ambulans PawHome segera.
              </p>
              <a href="tel:021500729911" className="btn-emergency">
                <span className="material-symbols-outlined">e911_emergency</span>
                <span>Hotline: (021) 500-PAW-911</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>

  </main>
  );
}
