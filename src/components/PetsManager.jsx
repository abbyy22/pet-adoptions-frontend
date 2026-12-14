import { useEffect, useState } from "react";
import PetCard from "./PetCard";
import PetForm from "./PetForm";
import Summary from "./Summary";
import {
  createPet,
  deletePet,
  getCurrentUser,
  getManagedPets,
  logout,
  updatePet,
} from "../services/api";

export default function PetsManager() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [editingPet, setEditingPet] = useState(null);
  const [saving, setSaving] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    getCurrentUser()
      .then(() => getManagedPets())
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

  const addPet = async (data) => {
    setSaving(true);
    setError("");
    setFeedback("");
    try {
      const created = await createPet(data);
      setPets((current) => [...current, created]);
      setFeedback(`${created.nama} berhasil ditambahkan.`);
      return true;
    } catch (requestError) {
      setError(requestError.message);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const savePet = async (data) => {
    setSaving(true);
    setError("");
    setFeedback("");
    try {
      const updated = await updatePet(editingPet.id, data);
      setPets((current) =>
        current.map((pet) => (pet.id === updated.id ? updated : pet)),
      );
      setEditingPet(null);
      setFeedback(`${updated.nama} berhasil diperbarui.`);
      return true;
    } catch (requestError) {
      setError(requestError.message);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const removePet = async (pet) => {
    if (!window.confirm(`Hapus data ${pet.nama}? Tindakan ini tidak dapat dibatalkan.`)) {
      return;
    }
    setSaving(true);
    setError("");
    setFeedback("");
    try {
      await deletePet(pet.id);
      setPets((current) => current.filter((item) => item.id !== pet.id));
      if (editingPet?.id === pet.id) setEditingPet(null);
      setFeedback(`${pet.nama} berhasil dihapus.`);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const retryLoad = () => {
    setError("");
    setLoading(true);
    setRetry((current) => current + 1);
  };

  return (
    <main className="page-main">
      <section className="container section-block">
        <div className="section-header-row">
          <div>
            <div className="section-kicker text-tertiary">
              <span className="material-symbols-outlined icon-sm">admin_panel_settings</span>
              <span>PENGELOLAAN PAWHOME</span>
            </div>
            <h1 className="text-headline-lg">Kelola Data Hewan</h1>
            <p className="text-body-md">
              Perubahan disimpan langsung ke database PawHome.
            </p>
          </div>
          <a href="#pets" className="btn btn-neutral">
            Kembali ke katalog
          </a>
          <button type="button" className="btn btn-neutral" onClick={logout}>
            Keluar
          </button>
        </div>

        <div className="admin-panel">
          <h2 className="text-headline-md">
            {editingPet ? `Ubah data ${editingPet.nama}` : "Tambah hewan baru"}
          </h2>
          <PetForm
            key={editingPet?.id ?? "new-pet"}
            pet={editingPet}
            onSave={editingPet ? savePet : addPet}
            onCancel={() => {
              setEditingPet(null);
              setError("");
            }}
            saving={saving}
          />
        </div>

        {error && (
          <div className="feedback-message error" role="alert">
            {error}
            {!pets.length && (
              <button
                type="button"
                className="btn-sm btn-neutral"
                onClick={retryLoad}
              >
                Coba lagi
              </button>
            )}
          </div>
        )}
        {feedback && (
          <div className="feedback-message success" role="status">
            {feedback}
          </div>
        )}

        {loading ? (
          <p className="state-message" role="status">Memuat data hewan...</p>
        ) : pets.length === 0 ? (
          <div className="empty-state">
            <h2 className="text-headline-sm">Belum ada data hewan</h2>
            <p className="text-body-md">Tambahkan data pertama melalui formulir di atas.</p>
          </div>
        ) : (
          <>
            <Summary totalItems={pets.length} />
            <div className="grid-3 admin-pet-grid">
              {pets.map((pet) =>
                editingPet?.id === pet.id ? (
                  <article className="admin-edit-card" key={pet.id}>
                    <h3 className="text-title-md">Sedang mengedit {pet.nama}</h3>
                    <p className="text-body-sm">
                      Formulir perubahan tersedia di bagian atas halaman.
                    </p>
                    <button
                      type="button"
                      className="btn-sm btn-neutral"
                      onClick={() => setEditingPet(null)}
                      disabled={saving}
                    >
                      Tutup editor
                    </button>
                  </article>
                ) : (
                  <PetCard
                    key={pet.id}
                    pet={pet}
                    onEdit={setEditingPet}
                    onDelete={removePet}
                  />
                ),
              )}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
