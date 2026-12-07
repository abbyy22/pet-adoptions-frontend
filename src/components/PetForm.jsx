import { useState } from "react";

const EMPTY_FORM = {
  nama: "",
  jenis: "Kucing",
  ras: "",
  jenisKelamin: "Jantan",
  umur: "",
  lokasi: "",
  deskripsi: "",
  sifat: "",
  sudahSteril: false,
  status: "Siap Dijemput",
};

function toFormValues(pet) {
  if (!pet) return EMPTY_FORM;
  return {
    ...pet,
    umur: String(pet.umur),
    sifat: pet.sifat.join(", "),
  };
}

export default function PetForm({
  pet,
  onSave,
  onCancel,
  saving = false,
}) {
  const [values, setValues] = useState(toFormValues(pet));
  const [validationError, setValidationError] = useState("");

  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setValues((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const { sifat, umur, ...fields } = values;
    const traits = sifat
      .split(",")
      .map((trait) => trait.trim())
      .filter(Boolean);
    if (traits.length > 6) {
      setValidationError("Karakter maksimal 6 item.");
      return;
    }
    setValidationError("");
    const saved = await onSave({
      ...fields,
      umur: Number(umur),
      sifat: traits,
    });
    if (saved && !pet) setValues(EMPTY_FORM);
  };

  return (
    <form className="pet-form form-stack" onSubmit={submit}>
      <div className="form-row-2">
        <div className="field-group">
          <label className="field-label" htmlFor="pet-name">
            Nama hewan
          </label>
          <input
            id="pet-name"
            className="form-control plain-control"
            name="nama"
            value={values.nama}
            onChange={update}
            minLength={2}
            maxLength={50}
            required
          />
        </div>
        <div className="field-group">
          <label className="field-label" htmlFor="pet-species">
            Jenis hewan
          </label>
          <input
            id="pet-species"
            type="text"
            className="form-control plain-control"
            name="jenis"
            value={values.jenis}
            onChange={update}
            minLength={3}
            maxLength={30}
            required
          />
        </div>
      </div>

      <div className="form-row-2">
        <div className="field-group">
          <label className="field-label" htmlFor="pet-breed">
            Ras
          </label>
          <input
            id="pet-breed"
            className="form-control plain-control"
            name="ras"
            value={values.ras}
            onChange={update}
            maxLength={60}
          />
        </div>
        <div className="field-group">
          <label className="field-label" htmlFor="pet-gender">
            Jenis kelamin
          </label>
          <select
            id="pet-gender"
            className="form-control plain-control"
            name="jenisKelamin"
            value={values.jenisKelamin}
            onChange={update}
            required
          >
            <option>Jantan</option>
            <option>Betina</option>
          </select>
        </div>
      </div>

      <div className="form-row-2">
        <div className="field-group">
          <label className="field-label" htmlFor="pet-age">
            Umur (bulan)
          </label>
          <input
            id="pet-age"
            className="form-control plain-control"
            name="umur"
            type="number"
            value={values.umur}
            onChange={update}
            min="0"
            max="360"
            step="1"
            required
          />
        </div>
        <div className="field-group">
          <label className="field-label" htmlFor="pet-location">
            Lokasi
          </label>
          <input
            id="pet-location"
            className="form-control plain-control"
            name="lokasi"
            value={values.lokasi}
            onChange={update}
            maxLength={80}
          />
        </div>
      </div>

      <div className="form-row-2">
        <div className="field-group">
          <label className="field-label" htmlFor="pet-status">
            Status adopsi
          </label>
          <select
            id="pet-status"
            className="form-control plain-control"
            name="status"
            value={values.status}
            onChange={update}
            required
          >
            <option>Siap Dijemput</option>
            <option>Dalam Proses</option>
            <option>Urgent Foster</option>
            <option>Sudah Diadopsi</option>
          </select>
        </div>
        <label className="check-box-row steril-option">
          <input
            type="checkbox"
            name="sudahSteril"
            checked={values.sudahSteril}
            onChange={update}
          />
          <span>Sudah steril / kastrasi</span>
        </label>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="pet-description">
          Deskripsi
        </label>
        <textarea
          id="pet-description"
          className="form-textarea"
          name="deskripsi"
          value={values.deskripsi}
          onChange={update}
          maxLength={250}
          rows={3}
        />
      </div>
      <div className="field-group">
        <label className="field-label" htmlFor="pet-traits">
          Sifat / karakter (pisahkan dengan koma, maksimal 6)
        </label>
        <input
          id="pet-traits"
          className="form-control plain-control"
          name="sifat"
          value={values.sifat}
          onChange={update}
          maxLength={250}
          placeholder="Ramah anak, Tenang"
        />
      </div>

      {validationError && (
        <p className="feedback-message error" role="alert">
          {validationError}
        </p>
      )}
      <div className="pet-form-actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={saving}
        >
          {saving ? "Menyimpan..." : pet ? "Simpan perubahan" : "Tambah hewan"}
        </button>
        {pet && (
          <button
            type="button"
            className="btn btn-neutral"
            onClick={onCancel}
            disabled={saving}
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
