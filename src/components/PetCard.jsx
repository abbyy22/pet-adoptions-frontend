import getPetImage from "../services/petImages";
import PetImage from "./PetImage";

function formatAge(months) {
  if (months < 12) return `${months} bulan`;
  const years = months / 12;
  return `${Number.isInteger(years) ? years : years.toFixed(1)} tahun`;
}

export default function PetCard({
  pet,
  imageVariant = "catalog",
  onEdit,
  onDelete,
}) {
  const image = getPetImage(pet.nama, imageVariant);

  return (
    <article className="pet-card">
      <div className="pet-card-media square">
        <PetImage
          key={`${pet.id}-${image}`}
          src={image}
          alt={`${pet.nama}, ${pet.jenis}`}
        />
        <div className="status-pill-bottom text-tertiary">
          <span
            className={`dot ${pet.status === "Siap Dijemput" ? "green" : "orange"}`}
          />
          <span>{pet.status}</span>
        </div>
      </div>

      <div className="pet-card-body compact">
        <div>
          <div className="pet-title-row">
            <h2 className="text-title-md">{pet.nama}</h2>
            <span
              className={`gender-tag ${pet.jenisKelamin === "Jantan" ? "male" : "female"}`}
            >
              {pet.jenisKelamin}
            </span>
          </div>
          <p className="text-body-sm">
            {pet.ras || pet.jenis} • {formatAge(pet.umur)}
          </p>
          {pet.lokasi && (
            <p className="text-label-sm text-secondary">
              <span className="material-symbols-outlined icon-xs">
                location_on
              </span>{" "}
              {pet.lokasi}
            </p>
          )}
          {pet.deskripsi && (
            <p className="quote-mini-box">{pet.deskripsi}</p>
          )}
          {!!pet.sifat?.length && (
            <div className="trait-chips">
              {pet.sifat.map((trait) => (
                <span className="trait-chip" key={trait}>
                  {trait}
                </span>
              ))}
            </div>
          )}
        </div>

        {onEdit || onDelete ? (
          <div className="card-dual-actions">
            <button
              type="button"
              className="btn-sm btn-neutral"
              onClick={() => onEdit(pet)}
            >
              Ubah data
            </button>
            <button
              type="button"
              className="btn-sm btn-danger"
              onClick={() => onDelete(pet)}
            >
              Hapus
            </button>
          </div>
        ) : (
          <div className="card-dual-actions">
            <a href={`#pet/${pet.id}`} className="btn-sm btn-neutral">
              Detail profil
            </a>
            {pet.status === "Siap Dijemput" ? (
              <a
                href={`#contact?petId=${pet.id}`}
                className="btn-sm btn-primary"
              >
                Ajukan adopsi
              </a>
            ) : (
              <a href={`#pet/${pet.id}`} className="btn-sm btn-primary">
                Lihat profil
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
