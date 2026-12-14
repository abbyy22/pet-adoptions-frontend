import { useState } from "react";
import { login, register } from "../services/api";

export default function LoginPage() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    setSubmitting(true);
    try {
      if (isRegistering) {
        await register(values);
        setIsRegistering(false);
        setNotice("Akun berhasil dibuat. Silakan masuk.");
      } else {
        const { accessToken } = await login({
          email: values.email,
          password: values.password,
        });
        localStorage.setItem("accessToken", accessToken);
        window.location.hash = "#admin";
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-main">
      <section className="container section-block">
        <div className="admin-panel" style={{ maxWidth: "32rem", margin: "0 auto" }}>
          <h1 className="text-headline-lg">
            {isRegistering ? "Buat akun PawHome" : "Masuk ke PawHome"}
          </h1>
          <p className="text-body-md">
            Masuk untuk mengelola data hewan. Password disimpan sebagai hash bcrypt.
          </p>
          <form className="form-stack" onSubmit={submit}>
            {isRegistering && (
              <div className="field-group">
                <label className="field-label" htmlFor="auth-name">Nama</label>
                <input
                  id="auth-name"
                  className="form-control plain-control"
                  name="name"
                  value={values.name}
                  onChange={update}
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  required
                />
              </div>
            )}
            <div className="field-group">
              <label className="field-label" htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
                className="form-control plain-control"
                type="email"
                name="email"
                value={values.email}
                onChange={update}
                maxLength={254}
                autoComplete="email"
                required
              />
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="auth-password">Password</label>
              <input
                id="auth-password"
                className="form-control plain-control"
                type="password"
                name="password"
                value={values.password}
                onChange={update}
                minLength={isRegistering ? 8 : 1}
                maxLength={72}
                autoComplete={isRegistering ? "new-password" : "current-password"}
                required
              />
            </div>
            {error && <p className="feedback-message error" role="alert">{error}</p>}
            {notice && <p className="feedback-message success" role="status">{notice}</p>}
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Memproses..." : isRegistering ? "Daftar" : "Masuk"}
            </button>
          </form>
          <button
            type="button"
            className="btn btn-neutral"
            onClick={() => {
              setIsRegistering((current) => !current);
              setError("");
              setNotice("");
            }}
          >
            {isRegistering ? "Sudah punya akun? Masuk" : "Belum punya akun? Daftar"}
          </button>
        </div>
      </section>
    </main>
  );
}
