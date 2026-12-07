import { useEffect, useState } from "react";
import {
  getPets,
  submitAdoptionApplication,
} from "../services/api";

const EMPTY_FORM = {
  nama: "",
  email: "",
  telepon: "",
  petId: "",
  tipeHunian: "",
  pengalaman: "",
  alasan: "",
};

const housingOptions = [
  {
    value: "Rumah Pribadi",
    title: "Rumah Pribadi",
    description: "Memiliki halaman / pagar aman",
    icon: "cottage",
  },
  {
    value: "Apartemen",
    title: "Apartemen",
    description: "Kebijakan pet-friendly terverifikasi",
    icon: "apartment",
  },
  {
    value: "Kos / Sewa",
    title: "Kos / Sewa",
    description: "Ada persetujuan pemilik hunian",
    icon: "home_work",
  },
];

export default function ContactPage({ selectedPetId = "" }) {
  const [pets, setPets] = useState([]);
  const [values, setValues] = useState({ ...EMPTY_FORM, petId: selectedPetId });
  const [loadingPets, setLoadingPets] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    getPets()
      .then((data) => {
        if (active) {
          setPets(data.filter((pet) => pet.status === "Siap Dijemput"));
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoadingPets(false);
      });
    return () => {
      active = false;
    };
  }, [retry]);

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const retryPetLoad = () => {
    setError("");
    setLoadingPets(true);
    setRetry((value) => value + 1);
  };

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setFeedback("");
    try {
      const application = await submitAdoptionApplication({
        nama: values.nama.trim(),
        email: values.email.trim(),
        telepon: values.telepon.trim(),
        petId: Number(values.petId),
        tipeHunian: values.tipeHunian,
        pengalaman: values.pengalaman,
        alasan: values.alasan.trim(),
      });
      setFeedback(
        `Pengajuan untuk ${application.petName} berhasil dikirim. Tim PawHome akan menghubungi Anda.`,
      );
      setPets((current) =>
        current.filter((pet) => pet.id !== Number(values.petId)),
      );
      setValues({ ...EMPTY_FORM });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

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

          <form onSubmit={submit} className="form-stack">
            <div className="form-row-2">
              <div className="field-group">
                <label htmlFor="applicant-name" className="field-label">
                  Nama Lengkap Sesuai KTP
                </label>
                <div className="input-icon-wrap">
                  <span className="material-symbols-outlined">person</span>
                  <input
                    type="text"
                    id="applicant-name"
                    name="nama"
                    className="form-control"
                    placeholder="mis. Sarah Anindita"
                    value={values.nama}
                    onChange={update}
                    minLength={2}
                    maxLength={100}
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="applicant-email" className="field-label">
                  Alamat Email Aktif
                </label>
                <div className="input-icon-wrap">
                  <span className="material-symbols-outlined">mail</span>
                  <input
                    type="email"
                    id="applicant-email"
                    name="email"
                    className="form-control"
                    placeholder="sarah.anindita@email.com"
                    value={values.email}
                    onChange={update}
                    maxLength={254}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label htmlFor="applicant-phone" className="field-label">
                  Nomor HP / WhatsApp
                </label>
                <div className="input-icon-wrap">
                  <span className="material-symbols-outlined">phone_iphone</span>
                  <input
                    type="tel"
                    id="applicant-phone"
                    name="telepon"
                    className="form-control"
                    placeholder="0812-3456-7890"
                    value={values.telepon}
                    onChange={update}
                    pattern="[0-9+() -]{8,20}"
                    maxLength={20}
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="pet-selection" className="field-label">
                  Hewan yang Ingin Diadopsi
                </label>
                <div className="input-icon-wrap">
                  <span className="material-symbols-outlined">pets</span>
                  <select
                    value={values.petId}
                    id="pet-selection"
                    name="petId"
                    className="form-control"
                    onChange={update}
                    required
                    disabled={loadingPets || !pets.length}
                  >
                    <option value="" disabled>
                      {loadingPets
                        ? "Memuat daftar hewan..."
                        : pets.length
                          ? "Pilih salah satu sahabat..."
                          : "Belum ada hewan siap diadopsi"}
                    </option>
                    {pets.map((pet) => (
                      <option key={pet.id} value={pet.id}>
                        {pet.nama} — {pet.ras || pet.jenis} ({pet.umur} bulan)
                      </option>
                    ))}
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
                {housingOptions.map((option) => (
                  <label
                    className={`housing-option${values.tipeHunian === option.value ? " selected" : ""}`}
                    key={option.value}
                  >
                    <input
                      type="radio"
                      name="tipeHunian"
                      value={option.value}
                      checked={values.tipeHunian === option.value}
                      onChange={update}
                      required
                    />
                    <div className="housing-top">
                      <div className="housing-icon">
                        <span className="material-symbols-outlined">{option.icon}</span>
                      </div>
                      <span className="material-symbols-outlined text-primary icon-filled">
                        {values.tipeHunian === option.value
                          ? "check_circle"
                          : "radio_button_unchecked"}
                      </span>
                    </div>
                    <span className="text-title-md">{option.title}</span>
                    <span className="text-body-sm">{option.description}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="pet-experience" className="field-label">
                Pengalaman Memelihara Hewan
              </label>
              <div className="input-icon-wrap">
                <span className="material-symbols-outlined">volunteer_activism</span>
                <select
                  value={values.pengalaman}
                  id="pet-experience"
                  name="pengalaman"
                  className="form-control"
                  onChange={update}
                  required
                >
                  <option value="" disabled>Pilih tingkat pengalaman Anda...</option>
                  <option value="Pemula">Pemula (Siap belajar didampingi relawan PawHome)</option>
                  <option value="Pernah punya hewan">Pernah punya hewan sebelumnya</option>
                  <option value="Berpengalaman">Berpengalaman merawat hewan khusus</option>
                </select>
              </div>
            </div>

            <div className="field-group">
              <div className="field-label">
                <label htmlFor="adoption-reason">Mengapa Ingin Mengadopsi?</label>
                <span className="text-body-sm">Min. 50 karakter</span>
              </div>
              <textarea
                id="adoption-reason"
                name="alasan"
                rows="4"
                className="form-textarea"
                value={values.alasan}
                onChange={update}
                minLength={50}
                maxLength={2000}
                placeholder="Ceritakan motivasi Anda, rutinitas harian di rumah, komitmen waktu untuk mengajak bermain, serta kesiapan anggaran biaya medis dan makanan berkualitas..."
                required
              />
            </div>

            <label className="agreement-box">
              <input type="checkbox" required />
              <span>
                Saya setuju dengan <strong className="text-primary">syarat &amp; ketentuan adopsi seumur hidup PawHome</strong>, tidak akan menelantarkan/memperjualbelikan hewan, dan bersedia menerima kunjungan tim sanctuary untuk monitoring berkala.
              </span>
            </label>

            {error && (
              <div className="feedback-message error" role="alert">
                <span>{error}</span>
                {!pets.length && !loadingPets && (
                  <button
                    type="button"
                    className="btn-sm btn-neutral"
                    onClick={retryPetLoad}
                  >
                    Muat ulang
                  </button>
                )}
              </div>
            )}
            {feedback && <div className="feedback-message success" role="status">{feedback}</div>}
            {loadingPets && <p className="text-body-sm" role="status">Memuat daftar hewan...</p>}
            {!loadingPets && !error && !pets.length && (
              <div className="empty-state">
                <p className="text-body-md">Belum ada hewan yang siap diadopsi saat ini.</p>
              </div>
            )}

            <div>
              <button
                type="submit"
                className="btn btn-lg btn-primary btn-full"
                disabled={submitting || loadingPets || !pets.length}
              >
                <span>{submitting ? "Mengirim pengajuan..." : "Kirim pengajuan adopsi"}</span>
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
                  <a className="text-label-lg" href="tel:+6281123456789">
                    +62 811-2345-6789
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon-box text-secondary">
                  <span className="material-symbols-outlined">alternate_email</span>
                </div>
                <div>
                  <span className="text-label-sm text-body-sm">Email Korespondensi Adopsi</span>
                  <a className="text-label-lg" href="mailto:halo@pawhome-shelter.org">
                    halo@pawhome-shelter.org
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon-box text-primary">
                  <span className="material-symbols-outlined">photo_camera</span>
                </div>
                <div>
                  <span className="text-label-sm text-body-sm">Instagram Media &amp; Story</span>
                  <a
                    className="text-label-lg"
                    href="https://www.instagram.com/pawhome.id/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    @pawhome.id
                  </a>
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
                <span>Lokasi PawHome Sanctuary</span>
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
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Jl.+Cemara+Asri+No.+42+Jakarta+Selatan"
                  className="btn-sm btn-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  Buka
                </a>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Jl.+Cemara+Asri+No.+42+Jakarta+Selatan"
              className="btn btn-neutral btn-full"
              target="_blank"
              rel="noreferrer"
            >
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
