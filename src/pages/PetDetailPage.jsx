import { useEffect, useState } from "react";
import { getPet } from "../services/api";
import getPetImage from "../services/petImages";
import PetImage from "../components/PetImage";

function formatAge(months) {
  if (months < 12) return `${months} bulan`;
  const years = months / 12;
  return `${Number.isInteger(years) ? years : years.toFixed(1)} tahun`;
}

export default function PetDetailPage({ petId }) {
  const [result, setResult] = useState({
    petId: "",
    pet: null,
    loading: true,
    error: "",
  });

  useEffect(() => {
    let active = true;
    getPet(petId)
      .then((data) => {
        if (active) setResult({ petId, pet: data, loading: false, error: "" });
      })
      .catch((requestError) => {
        if (active) {
          setResult({
            petId,
            pet: null,
            loading: false,
            error: requestError.message,
          });
        }
      });
    return () => {
      active = false;
    };
  }, [petId]);

  const loading = result.petId !== petId || result.loading;
  const error = result.petId === petId ? result.error : "";
  const pet = result.petId === petId ? result.pet : null;

  return (
    <main className="page-main">
      <section className="container section-block">
        <div className="breadcrumb-bar">
          <a href="#pets">Katalog Adopsi</a>
          <span className="material-symbols-outlined icon-xs">chevron_right</span>
          <span className="text-primary">{pet?.nama ?? "Detail hewan"}</span>
        </div>
        {loading ? (
          <p className="state-message" role="status">Memuat profil hewan...</p>
        ) : error ? (
          <div className="empty-state" role="alert">
            <h1 className="text-headline-md">Profil tidak tersedia</h1>
            <p className="text-body-md">{error}</p>
            <a href="#pets" className="btn btn-primary">Kembali ke katalog</a>
          </div>
        ) : (
          <article className="pet-detail-card">
            <div className="pet-detail-image">
              <PetImage
                key={`${pet.id}-${getPetImage(pet.nama)}`}
                src={getPetImage(pet.nama)}
                alt={`${pet.nama}, ${pet.jenis}`}
              />
            </div>
            <div className="pet-detail-content">
              <span className="verified-mini-pill">
                <span className={`dot ${pet.status === "Siap Dijemput" ? "green" : "orange"}`} />
                {pet.status}
              </span>
              <h1 className="text-display">{pet.nama}</h1>
              <p className="text-body-lg">
                {pet.ras || pet.jenis} • {formatAge(pet.umur)} • {pet.jenisKelamin}
              </p>
              <p className="text-body-md">{pet.deskripsi || "Belum ada deskripsi untuk profil ini."}</p>
              <dl className="pet-detail-facts">
                <div>
                  <dt>Jenis</dt>
                  <dd>{pet.jenis}</dd>
                </div>
                <div>
                  <dt>Lokasi</dt>
                  <dd>{pet.lokasi}</dd>
                </div>
                <div>
                  <dt>Sterilisasi</dt>
                  <dd>{pet.sudahSteril ? "Sudah" : "Belum"}</dd>
                </div>
              </dl>
              {!!pet.sifat?.length && (
                <div className="trait-chips">
                  {pet.sifat.map((trait) => (
                    <span className="trait-chip" key={trait}>{trait}</span>
                  ))}
                </div>
              )}
              <div className="pet-detail-actions">
                <a href="#pets" className="btn btn-neutral">Kembali ke katalog</a>
                {pet.status === "Siap Dijemput" && (
                  <a href={`#contact?petId=${pet.id}`} className="btn btn-primary">
                    Ajukan adopsi {pet.nama}
                  </a>
                )}
              </div>
            </div>
          </article>
        )}
      </section>
    </main>
  );
}
