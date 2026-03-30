"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'phone' | 'email'>('phone');
  const [form, setForm] = useState({ email: "", phone: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    const data = mode === 'phone'
      ? { phone: form.phone, password: form.password }
      : { email: form.email, password: form.password };
    const res = await fetch("http://localhost:3001/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem("token", data.token);
      setMessage("Connexion réussie !");
      setTimeout(() => {
        router.push("/search-autoecole");
      }, 0);
    } else setMessage("Erreur lors de la connexion");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-green-50 to-blue-100 p-2 sm:p-4">
      <div className="w-full max-w-xs sm:max-w-md mx-auto p-2 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-bold mb-2 text-center text-green-700">Connexion</h2>
        <p className="text-gray-500 text-center mb-6 text-sm sm:text-base">Accédez à votre compte DRIVE</p>
        <div className="flex flex-col sm:flex-row mb-6 rounded-full overflow-hidden border border-gray-200">
          <button
            type="button"
            className={`w-full sm:flex-1 py-2 text-sm font-semibold transition ${mode === 'phone' ? 'bg-green-600 text-white' : 'bg-white text-gray-600'}`}
            onClick={() => setMode('phone')}
          >
            Téléphone
          </button>
          <button
            type="button"
            className={`w-full sm:flex-1 py-2 text-sm font-semibold transition ${mode === 'email' ? 'bg-green-600 text-white' : 'bg-white text-gray-600'}`}
            onClick={() => setMode('email')}
          >
            Email
          </button>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {mode === 'phone' ? (
            <input
              name="phone"
              type="tel"
              placeholder="Numéro de téléphone"
              value={form.phone}
              onChange={handleChange}
              className="border p-2 rounded text-sm sm:text-base"
              required
            />
          ) : (
            <input
              name="email"
              type="email"
              placeholder="Adresse email"
              value={form.email}
              onChange={handleChange}
              className="border p-2 rounded text-sm sm:text-base"
              required
            />
          )}
          <input
            name="password"
            type="password"
            placeholder="Mot de passe"
            value={form.password}
            onChange={handleChange}
            className="border p-2 rounded text-sm sm:text-base"
            required
          />
          <button type="submit" className="bg-green-600 text-white p-2 rounded font-semibold text-sm sm:text-base">Se connecter</button>
        </form>
        {message && <div className="mt-4 text-center text-green-700 text-sm sm:text-base">{message}</div>}
        <div className="mt-6 text-center text-sm text-gray-500">
          Pas encore de compte ? <a href="/register" className="text-green-700 font-semibold">Créer un compte</a>
        </div>
      </div>
    </div>
  );
}
