import { useEffect, useMemo, useState } from "react";
import PetCard from "../components/PetCard";
import { getPets } from "../services/api";

const PAGE_SIZE = 6;
const EMPTY_PETS = [];

function ageGroup(age) {
  if (age < 12) return "kitten";
  if (age < 84) return "adult";
  return "senior";
}

function sortPets(pets, sortBy) {
  const sorted = [...pets];
  if (sortBy === "newest") {
    return sorted.sort((a, b) => b.tanggalMasuk.localeCompare(a.tanggalMasuk));
  }
  if (sortBy === "youngest") return sorted.sort((a, b) => a.umur - b.umur);
  if (sortBy === "name") {
    return sorted.sort((a, b) => a.nama.localeCompare(b.nama, "id"));
  }
  const priority = {
    "Urgent Foster": 0,
    "Siap Dijemput": 1,
    "Dalam Proses": 2,
  };
  return sorted.sort(
    (a, b) => (priority[a.status] ?? 3) - (priority[b.status] ?? 3),
  );
}

export default function AvailablePetsPage() {
  const [result, setResult] = useState({
    query: "",
    pets: [],
    loading: true,
    error: "",
  });
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [species, setSpecies] = useState("Semua");
  const [gender, setGender] = useState("Semua");
  const [age, setAge] = useState("Semua");
  const [sterilizedOnly, setSterilizedOnly] = useState(false);
  const [trait, setTrait] = useState("");
  const [sortBy, setSortBy] = useState("needs-home");
  const [page, setPage] = useState(1);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(search.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    getPets({ q: query })
      .then((data) => {
        if (active) setResult({ query, pets: data, loading: false, error: "" });
      })
      .catch((requestError) => {
        if (active) {
          setResult({
            query,
            pets: [],
            loading: false,
            error: requestError.message,
          });
        }
      });
    return () => {
      active = false;
    };
  }, [query, retry]);

  const loading = result.query !== query || result.loading;
  const error = result.query === query ? result.error : "";
  const pets = result.query === query ? result.pets : EMPTY_PETS;
  const availablePets = useMemo(
    () => pets.filter((pet) => pet.status !== "Sudah Diadopsi"),
    [pets],
  );
  const traits = useMemo(
    () => [...new Set(availablePets.flatMap((pet) => pet.sifat ?? []))].slice(0, 8),
    [availablePets],
  );
  const filteredPets = useMemo(() => {
    const matches = availablePets.filter((pet) => {
      if (species === "Lainnya" && ["Kucing", "Anjing"].includes(pet.jenis)) {
        return false;
      }
      if (species !== "Semua" && species !== "Lainnya" && pet.jenis !== species) {
        return false;
      }
      if (gender !== "Semua" && pet.jenisKelamin !== gender) return false;
      if (age !== "Semua" && ageGroup(pet.umur) !== age) return false;
      if (sterilizedOnly && !pet.sudahSteril) return false;
      if (trait && !pet.sifat?.includes(trait)) return false;
      return true;
    });
    return sortPets(matches, sortBy);
  }, [age, availablePets, gender, sortBy, species, sterilizedOnly, trait]);
  const pageCount = Math.max(1, Math.ceil(filteredPets.length / PAGE_SIZE));
  const visiblePets = filteredPets.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const counts = useMemo(
    () => ({
      Semua: availablePets.length,
      Kucing: availablePets.filter((pet) => pet.jenis === "Kucing").length,
      Anjing: availablePets.filter((pet) => pet.jenis === "Anjing").length,
      Lainnya: availablePets.filter(
        (pet) => !["Kucing", "Anjing"].includes(pet.jenis),
      ).length,
    }),
    [availablePets],
  );

  const resetFilters = () => {
    setSearch("");
    setSpecies("Semua");
    setGender("Semua");
    setAge("Semua");
    setSterilizedOnly(false);
    setTrait("");
    setSortBy("needs-home");
    setPage(1);
  };

  const retryLoad = () => {
    setPage(1);
    setResult((current) => ({ ...current, loading: true, error: "" }));
    setRetry((current) => current + 1);
  };

  return (
    <main className="page-main">
      <section className="container section-block">
        <div className="breadcrumb-bar">
          <a href="#home">PawHome</a>
          <span className="material-symbols-outlined icon-xs">chevron_right</span>
          <span className="text-primary">Katalog Adopsi</span>
          <span className="verified-mini-pill">
            <span className="dot green" />
            <span>Profil dari database PawHome</span>
          </span>
        </div>

        <div className="catalog-top-row">
          <div>
            <h1 className="text-display">
              Temukan Sahabat <span className="wavy-underline">Berbulumu</span>
            </h1>
            <p className="text-body-lg">
              Jelajahi profil hewan yang tersedia dan temukan teman yang cocok
              untuk keluarga Anda.
            </p>
          </div>
          <div className="metric-mini-card">
            <div className="feature-icon-box green">
              <span className="material-symbols-outlined icon-2xl">volunteer_activism</span>
            </div>
            <div>
              <div className="text-label-sm">HEWAN SIAP DIKENALKAN</div>
              <div className="text-headline-sm">{counts.Semua}</div>
            </div>
          </div>
        </div>

        <div className="search-filter-bar">
          <div className="search-input-wrap">
            <span className="material-symbols-outlined">search</span>
            <input
              type="search"
              className="search-input"
              value={search}
              maxLength={60}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Cari nama, ras, lokasi, atau karakter..."
              aria-label="Cari hewan"
            />
          </div>
          <div className="species-pills" aria-label="Filter jenis hewan">
            {[
              ["Semua", "pets"],
              ["Kucing", "cruelty_free"],
              ["Anjing", "sound_detection_dog_barking"],
              ["Lainnya", "category"],
            ].map(([label, icon]) => (
              <button
                type="button"
                key={label}
                className={`species-pill${species === label ? " active" : ""}`}
                aria-pressed={species === label}
                onClick={() => {
                  setSpecies(label);
                  setPage(1);
                }}
              >
                <span className="material-symbols-outlined icon-sm">{icon}</span>
                <span>{label === "Semua" ? "Semua Hewan" : label}</span>
                <span className="pill-count">{counts[label]}</span>
              </button>
            ))}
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
                <button
                  type="button"
                  className="text-label-sm text-primary"
                  onClick={resetFilters}
                >
                  Atur ulang
                </button>
              </div>

              <fieldset className="filter-group filter-fieldset">
                <legend className="filter-group-title">Jenis kelamin</legend>
                <div className="checkbox-grid-2">
                  {["Jantan", "Betina"].map((value) => (
                    <label className="check-box-row" key={value}>
                      <input
                        type="radio"
                        name="gender-filter"
                        checked={gender === value}
                        onChange={() => {
                          setGender(value);
                          setPage(1);
                        }}
                      />
                      <span>{value}</span>
                    </label>
                  ))}
                  <label className="check-box-row">
                    <input
                      type="radio"
                      name="gender-filter"
                      checked={gender === "Semua"}
                      onChange={() => {
                        setGender("Semua");
                        setPage(1);
                      }}
                    />
                    <span>Semua</span>
                  </label>
                </div>
              </fieldset>

              <fieldset className="filter-group filter-fieldset">
                <legend className="filter-group-title">Rentang usia</legend>
                {[
                  ["Semua", "Semua usia"],
                  ["kitten", "Anak (di bawah 1 tahun)"],
                  ["adult", "Dewasa (1–6 tahun)"],
                  ["senior", "Senior (7+ tahun)"],
                ].map(([value, label]) => (
                  <label className="check-box-row plain" key={value}>
                    <input
                      type="radio"
                      name="age-filter"
                      checked={age === value}
                      onChange={() => {
                        setAge(value);
                        setPage(1);
                      }}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </fieldset>

              <div className="filter-group">
                <div className="filter-group-title">Karakter</div>
                <div className="lifestyle-tags">
                  {traits.length ? (
                    traits.map((value) => (
                      <button
                        type="button"
                        key={value}
                        className={`lifestyle-tag${trait === value ? " active" : ""}`}
                        aria-pressed={trait === value}
                        onClick={() => {
                          setTrait((current) => current === value ? "" : value);
                          setPage(1);
                        }}
                      >
                        {value}
                      </button>
                    ))
                  ) : (
                    <span className="text-body-sm">Belum ada data karakter.</span>
                  )}
                </div>
              </div>

              <label className="check-box-row">
                <input
                  type="checkbox"
                  checked={sterilizedOnly}
                  onChange={(event) => {
                    setSterilizedOnly(event.target.checked);
                    setPage(1);
                  }}
                />
                <span>Sudah steril / kastrasi</span>
              </label>
              <p className="text-body-sm">
                Filter dan pencarian menggunakan informasi yang tercatat pada
                profil database.
              </p>
            </div>
          </aside>

          <div className="catalog-main-col">
            <div className="sort-header-bar">
              <div className="brand-group">
                <span className="text-headline-sm">
                  {filteredPets.length} hewan tersedia
                </span>
              </div>
              <div className="brand-group">
                <label htmlFor="sort-select" className="text-label-md">
                  Urutkan:
                </label>
                <select
                  id="sort-select"
                  className="select-box"
                  value={sortBy}
                  onChange={(event) => {
                    setSortBy(event.target.value);
                    setPage(1);
                  }}
                >
                  <option value="needs-home">Paling membutuhkan rumah</option>
                  <option value="newest">Terbaru bergabung</option>
                  <option value="youngest">Usia termuda</option>
                  <option value="name">Nama A–Z</option>
                </select>
              </div>
            </div>

            {loading ? (
              <p className="state-message" role="status">Memuat katalog hewan...</p>
            ) : error ? (
              <div className="feedback-message error" role="alert">
                <span>{error}</span>
                <button
                  type="button"
                  className="btn-sm btn-neutral"
                  onClick={retryLoad}
                >
                  Coba lagi
                </button>
              </div>
            ) : visiblePets.length ? (
              <div className="grid-3 catalog-pet-grid">
                {visiblePets.map((pet) => <PetCard key={pet.id} pet={pet} />)}
              </div>
            ) : (
              <div className="empty-state">
                <span className="material-symbols-outlined icon-2xl">search_off</span>
                <h2 className="text-headline-sm">Tidak ada hewan yang cocok</h2>
                <p className="text-body-md">
                  Coba ubah kata pencarian atau atur ulang filter.
                </p>
                <button type="button" className="btn btn-primary" onClick={resetFilters}>
                  Atur ulang filter
                </button>
              </div>
            )}

            {!loading && !error && filteredPets.length > PAGE_SIZE && (
              <div className="pagination-bar">
                <span className="text-body-sm">
                  Menampilkan {(page - 1) * PAGE_SIZE + 1}–
                  {Math.min(page * PAGE_SIZE, filteredPets.length)} dari{" "}
                  {filteredPets.length} hewan
                </span>
                <div className="page-numbers">
                  <button
                    type="button"
                    className="page-btn"
                    aria-label="Halaman sebelumnya"
                    disabled={page === 1}
                    onClick={() => setPage((current) => current - 1)}
                  >
                    <span className="material-symbols-outlined icon-md">chevron_left</span>
                  </button>
                  {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                    (number) => (
                      <button
                        type="button"
                        className={`page-btn${page === number ? " active" : ""}`}
                        aria-current={page === number ? "page" : undefined}
                        key={number}
                        onClick={() => setPage(number)}
                      >
                        {number}
                      </button>
                    ),
                  )}
                  <button
                    type="button"
                    className="page-btn"
                    aria-label="Halaman berikutnya"
                    disabled={page === pageCount}
                    onClick={() => setPage((current) => current + 1)}
                  >
                    <span className="material-symbols-outlined icon-md">chevron_right</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="container section-block">
        <div className="consult-gradient-banner">
          <div>
            <div className="overline-badge">
              <span className="material-symbols-outlined icon-sm">psychology</span>
              <span>Konsultasi Adopsi</span>
            </div>
            <h2 className="text-headline-lg text-white">
              Belum menemukan kecocokan?
            </h2>
            <p className="text-body-md text-white">
              Tim PawHome siap membantu Anda memilih sahabat yang sesuai dengan
              gaya hidup dan lingkungan keluarga.
            </p>
          </div>
          <div className="consult-actions">
            <a href="#contact" className="btn btn-lg btn-white">
              <span className="material-symbols-outlined">forum</span>
              <span>Hubungi tim shelter</span>
            </a>
            <a href="#guide" className="btn btn-ghost-white">
              <span className="material-symbols-outlined icon-md">menu_book</span>
              <span>Pelajari alur adopsi</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
