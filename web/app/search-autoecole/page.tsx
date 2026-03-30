
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type AutoEcole = {
  id: number;
  nom: string;
  adresse: string;
  latitude: number;
  longitude: number;
  telephone?: string;
  email?: string;
};

type SelectedAutoEcole =
  | (AutoEcole & { type: "local" })
  | (GooglePlace & { type: "google" })
  | null;

type GooglePlace = {
  place_id: string;
  name: string;
  formatted_address: string;
  formatted_phone_number?: string;
};

export default function SearchAutoecolePage() {
  const router = useRouter();
  const [region, setRegion] = useState("");
  const [results] = useState<AutoEcole[]>([]);
  const [selected, setSelected] = useState<SelectedAutoEcole>(null); // auto-école sélectionnée (Google ou locale)
  const [googleResults, setGoogleResults] = useState<GooglePlace[]>([]);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleError, setGoogleError] = useState("");
  const [message] = useState("")[0];

  // Recherche via Google Maps Places (via proxy backend)
  const handleGoogleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setGoogleResults([]);
    setGoogleError("");
    setGoogleLoading(true);
    if (!region.trim()) {
      setGoogleError("Veuillez saisir une région.");
      setGoogleLoading(false);
      return;
    }
    try {
      const res = await fetch("http://localhost:3001/google-places/search?region=" + encodeURIComponent(region));
      const data = await res.json();
      if (data.status !== "OK") {
        setGoogleError("Aucune auto-ecole trouvee");
        setGoogleResults([]);
      } else {
        // Si une région est saisie, filtrer les résultats pour ne garder que ceux dont l'adresse contient la région
        let filtered = data.results;
        if (region.trim()) {
          const regionLower = region.trim().toLowerCase();
          filtered = data.results.filter((place: GooglePlace) =>
            place.formatted_address?.toLowerCase().includes(regionLower)
          );
        }
        setGoogleResults(filtered);
      }
    } catch {
      setGoogleError("Erreur lors de la recherche Google Maps.");
    }
    setGoogleLoading(false);
  };

  // Désormais, la touche Entrée (submit) déclenche la recherche Google Maps
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // On déclenche la recherche Google Maps comme le bouton vert
    handleGoogleSearch(e);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-green-50 to-blue-100 p-2 sm:p-4">
      <div className="w-full max-w-xs sm:max-w-xl p-2 sm:p-6 flex flex-col items-center">
        {/* Titre supprimé à la demande de l'utilisateur */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-xl mb-6">
                  <button
                    type="button"
                    className="bg-green-600 hover:bg-green-700 text-white font-bold p-3 sm:p-4 rounded-xl text-base sm:text-xl shadow transition active:scale-95 mt-2"
                    onClick={handleGoogleSearch}
                    disabled={googleLoading}
                  >
                    {googleLoading ? "Recherche..." : "Trouver une auto-ecole proche"}
                  </button>
                  {/* Résultats Google Maps */}
                  {googleError && <div className="mb-4 text-center text-red-600 font-medium">{googleError}</div>}
                  {googleResults.length > 0 && (
                    <div className="w-full grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                      <div className="col-span-full flex items-center justify-between mb-2">
                        <h3 className="text-lg font-bold text-green-700">Auto-ecoles trouvees</h3>
                        <button
                          type="button"
                          className="ml-2 px-3 py-1 bg-red-100 hover:bg-red-200 text-red-700 font-semibold rounded transition text-xs sm:text-sm"
                          onClick={() => {
                            localStorage.removeItem("token");
                            router.push("/login");
                          }}
                        >
                          Déconnexion
                        </button>
                      </div>
                      {googleResults.map((place) => (
                        <div
                          key={place.place_id}
                          className="border border-gray-200 rounded-xl p-4 shadow-sm bg-gray-50 hover:shadow-md transition cursor-pointer"
                          onClick={() => setSelected({ ...place, type: "google" })}
                        >
                          <div className="font-bold text-lg text-blue-800 mb-1">{place.name}</div>
                          <div className="text-gray-700 mb-1">{place.formatted_address}</div>
                          {place.formatted_phone_number && (
                            <div className="text-sm text-gray-500">Tel: <span className="font-medium text-gray-800">{place.formatted_phone_number}</span></div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
          <input
            type="text"
            placeholder="Région (optionnel, ex: Dakar)"
            value={region}
            onChange={e => setRegion(e.target.value)}
            className="border border-gray-300 p-2 sm:p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 text-base sm:text-xl transition w-full"
          />
          {/* Champ Rayon (km) supprimé à la demande de l'utilisateur */}
          {/* Bouton bleu supprimé à la demande de l'utilisateur */}
        </form>
        {message && <div className="mb-4 text-center text-red-600 font-medium">{message}</div>}
        <div className="w-full grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((a) => (
            <div
              key={a.id}
              className="border border-gray-200 rounded-xl p-4 shadow-sm bg-gray-50 hover:shadow-md transition cursor-pointer"
              onClick={() => setSelected({ ...a, type: "local" })}
            >
              <div className="font-bold text-lg text-blue-800 mb-1">{a.nom}</div>
              <div className="text-gray-700 mb-1">{a.adresse}</div>
              <div className="text-sm text-gray-500">Tel: <span className="font-medium text-gray-800">{a.telephone || "-"}</span></div>
              <div className="text-sm text-gray-500">Email: <span className="font-medium text-gray-800">{a.email || "-"}</span></div>
              <div className="text-xs text-gray-400 mt-1">Lat: {a.latitude}, Lng: {a.longitude}</div>
            </div>
          ))}
        </div>
        {/* Affichage des détails de l'auto-école sélectionnée */}
        {selected && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 px-2 sm:px-0">
            <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-8 max-w-xs sm:max-w-md w-full relative animate-fade-slide-up">
              <button
                className="absolute top-2 right-2 text-gray-500 hover:text-red-600 text-2xl font-bold"
                onClick={() => setSelected(null)}
                aria-label="Fermer"
              >
                ×
              </button>
              <h2 className="text-xl sm:text-2xl font-bold text-green-700 mb-2 text-center">
                {selected.type === "google" ? selected.name : selected.nom}
              </h2>
              <div className="text-gray-700 mb-2 text-center text-base sm:text-lg">
                {selected.type === "google" ? selected.formatted_address : selected.adresse}
              </div>
              {/* Numéro de contact supprimé à la demande de l'utilisateur */}
              {selected.type === "google" && (
                <div className="flex justify-center mt-4">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.formatted_address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-4 sm:px-6 py-2 rounded-full transition text-base sm:text-lg"
                  >
                    Voir sur la carte
                  </a>
                </div>
              )}
              {selected.type === "local" && (
                <>
                  {/* Numéro de contact supprimé à la demande de l'utilisateur */}
                  <div className="text-center mb-2 text-gray-500 text-base sm:text-lg">Email: <span className="font-medium text-gray-800">{selected.email || "-"}</span></div>
                  <div className="text-xs text-gray-400 text-center mt-1">Lat: {selected.latitude}, Lng: {selected.longitude}</div>
                  <div className="flex justify-center mt-4">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${selected.latitude},${selected.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-4 sm:px-6 py-2 rounded-full transition text-base sm:text-lg"
                    >
                      Voir sur la carte
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
