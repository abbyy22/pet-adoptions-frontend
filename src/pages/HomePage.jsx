import { useEffect, useState } from "react";
import PetCard from "../components/PetCard";
import { getPets } from "../services/api";

export default function HomePage() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    getPets()
      .then((data) => {
        if (active) setPets(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [retry]);

  const retryLoad = () => {
    setError("");
    setLoading(true);
    setRetry((value) => value + 1);
  };

  const availablePets = pets.filter((pet) => pet.status !== "Sudah Diadopsi");
  const featuredPets = availablePets.slice(0, 3);
  const metrics = [
    { value: pets.length, label: "Hewan terdaftar", icon: "cruelty_free", color: "primary" },
    { value: pets.filter((pet) => pet.status === "Siap Dijemput").length, label: "Siap diadopsi", icon: "cottage", color: "tertiary" },
    { value: pets.filter((pet) => pet.status === "Dalam Proses").length, label: "Dalam proses", icon: "hourglass_top", color: "secondary" },
    { value: pets.filter((pet) => pet.status === "Sudah Diadopsi").length, label: "Sudah menemukan rumah", icon: "sentiment_very_satisfied", color: "soft-primary" },
  ];

  return (
    <main className="page-main">
      <section className="container hero-section">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="overline-badge">
              <span className="dot" />
              <span>SHELTER SANCTUARY &amp; CARE</span>
            </div>
            <h1 className="text-display">
              Give Them a Home,
              <br />
              <span className="serif-italic">Give Them Love.</span>
            </h1>
            <p className="text-body-lg">
              Setiap anabul berhak mendapatkan kesempatan kedua yang penuh
              kehangatan. Temukan sahabat yang tepat melalui proses adopsi
              transparan dan terpercaya bersama PawHome.
            </p>
            <div className="hero-actions">
              <a href="#pets" className="btn btn-lg btn-primary">
                <span className="material-symbols-outlined">pets</span>
                <span>Temukan sahabat</span>
              </a>
              <a href="#guide" className="btn btn-lg btn-secondary-surface">
                <span className="material-symbols-outlined">menu_book</span>
                <span>Pelajari proses</span>
              </a>
            </div>
            <div className="trust-subbadge">
              <div className="avatar-stack">
                <span className="stack-circle primary">
                  <span className="material-symbols-outlined icon-sm">verified</span>
                </span>
                <span className="stack-circle tertiary">
                  <span className="material-symbols-outlined icon-sm">pets</span>
                </span>
              </div>
              <span>Profil dan status hewan diperbarui dari database PawHome.</span>
            </div>
          </div>

          <div className="hero-media-wrap">
            <div className="hero-image-card">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvd7EiFxMBN5WikKogPuL8N1wBaeuFeFd1Te-TlmgwSQ83Nb4GdFxEOJ1sPRg_ssmQfL4A19V3gByd0oV_SytEoZSVlgHASZcAfPGdmCurPGWOtD_X4oSIWxXdDaPtDrUrxLaFODqLfWlMqZCP8XiNBiPJOCE_NFulUsfsZgcqK0Duo4WgJK2OwVAXqy-eS4-ZuX5trKQvQhrbAH6KNYsBKpLs-SJhHNl0VL35uQvCigamHBp_Vm2J"
                alt="Anjing dan kucing di PawHome Sanctuary"
              />
              <div className="hero-scrim" />
              <div className="floating-top-badge">
                <span className="material-symbols-outlined icon-md text-tertiary">verified_user</span>
                <span>Perawatan penuh perhatian</span>
              </div>
              <div className="floating-bottom-card">
                <div className="floating-bottom-left">
                  <div className="circle-icon tertiary">
                    <span className="material-symbols-outlined">medical_services</span>
                  </div>
                  <div>
                    <h2 className="text-title-md">Siap bertemu keluarga</h2>
                    <p className="text-body-sm">Kenali profil dan karakter setiap hewan</p>
                  </div>
                </div>
                <span className="material-symbols-outlined icon-xl text-primary">favorite</span>
              </div>
            </div>
            <div className="hero-offset-pin">
              <span className="material-symbols-outlined icon-2xl text-secondary">home_pin</span>
              <div>
                <p className="text-label-sm">PAWHOME SANCTUARY</p>
                <p className="text-label-lg">Tempat aman untuk memulai</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container stats-section" aria-label="Ringkasan PawHome">
        <div className="stats-box">
          {loading ? (
            <p className="state-message" role="status">Memuat ringkasan...</p>
          ) : error ? (
            <div className="feedback-message error" role="alert">
              <span>{error}</span>
              <button type="button" className="btn-sm btn-neutral" onClick={retryLoad}>
                Coba lagi
              </button>
            </div>
          ) : (
            <div className="stats-grid">
              {metrics.map((metric) => (
                <div className="stat-item" key={metric.label}>
                  <div className={`circle-icon lg ${metric.color}`}>
                    <span className="material-symbols-outlined icon-xl">{metric.icon}</span>
                  </div>
                  <span className="stat-number text-primary">{metric.value}</span>
                  <span className="text-label-lg">{metric.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="container section-block">
        <div className="section-header-row">
          <div>
            <div className="section-kicker text-tertiary">
              <span className="material-symbols-outlined icon-sm">flare</span>
              <span>Siap bertemu keluarga baru</span>
            </div>
            <h2 className="text-headline-lg">Sahabat yang menunggu Anda</h2>
          </div>
          <a href="#pets" className="link-arrow">
            <span>Lihat semua katalog</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>
        {loading ? (
          <p className="state-message" role="status">Memuat profil hewan...</p>
        ) : error ? (
          <p className="feedback-message error" role="alert">{error}</p>
        ) : featuredPets.length ? (
          <div className="grid-3">
            {featuredPets.map((pet) => (
              <PetCard key={pet.id} pet={pet} imageVariant="home" />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3 className="text-headline-sm">Belum ada hewan yang tersedia</h3>
            <p className="text-body-md">Silakan kembali lagi nanti atau hubungi tim PawHome.</p>
            <a href="#contact" className="btn btn-primary">Hubungi PawHome</a>
          </div>
        )}
      </section>

      <section className="container section-block">
        <div className="journey-banner">
          <div className="journey-header">
            <div>
              <span className="text-label-sm text-tertiary">LANGKAH MENUJU RUMAH BAHAGIA</span>
              <h2 className="text-headline-md">Alur adopsi PawHome</h2>
            </div>
            <a href="#guide" className="btn btn-white">
              <span>Baca panduan lengkap</span>
              <span className="material-symbols-outlined icon-sm">open_in_new</span>
            </a>
          </div>
          <div className="grid-4">
            {[
              ["manage_search", "Pilih anabul", "Jelajahi profil dan karakter hewan yang cocok dengan keluarga."],
              ["description", "Isi formulir", "Ceritakan kesiapan rumah dan pengalaman merawat hewan."],
              ["handshake", "Konsultasi", "Tim kami membantu memastikan kecocokan sebelum pertemuan."],
              ["home", "Mulai bersama", "Sambut sahabat baru dengan dukungan PawHome."],
            ].map(([icon, title, description], index) => (
              <div className="step-mini-card" key={title}>
                <div className="step-mini-top">
                  <span className={`step-num-circle${index === 3 ? " green" : ""}`}>{index + 1}</span>
                  <span className="material-symbols-outlined text-primary">{icon}</span>
                </div>
                <h3 className="text-title-md">{title}</h3>
                <p className="text-body-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
