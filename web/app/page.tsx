"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Home() {
  const accrocheRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = accrocheRef.current;
    if (el) {
      el.classList.add("animate-fade-slide-up");
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-green-50 to-blue-100 p-2 sm:p-4 relative">
      {/* Logo en haut à gauche, hors du carré blanc */}
      <div className="absolute top-2 left-2 sm:top-6 sm:left-6 z-20">
        <Image src="/driv.png" alt="Logo DRIVE" width={120} height={120} className="w-20 h-20 sm:w-56 sm:h-56" />
      </div>
      <div className="w-full max-w-xs sm:max-w-md p-2 sm:p-6 flex flex-col items-center mt-8 sm:mt-16">
        <h1 className="text-xl sm:text-2xl font-bold text-green-700 mb-2 text-center -mt-10 sm:-mt-20">Bienvenue sur DRIVE</h1>
        <p
          ref={accrocheRef}
          className="text-gray-700 text-center mb-10 sm:mb-16 opacity-0 translate-y-8 transition-all duration-700 text-base sm:text-lg"
        >
          Trouvez facilement l’auto-école la plus proche partout au Sénégal.<br />
          Inscrivez-vous ou connectez-vous pour commencer.
        </p>
        <div className="flex flex-col sm:flex-row w-full gap-3 mb-4">
          <a href="/login" className="w-full sm:flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-full text-center transition">Se connecter</a>
          <a href="/register" className="w-full sm:flex-1 border border-green-600 text-green-700 font-semibold py-2 rounded-full text-center transition hover:bg-green-50">Créer un compte</a>
        </div>
        {/* Bouton 'Trouver une auto-école' supprimé à la demande de l'utilisateur */}
      </div>
      <div className="absolute bottom-2 sm:bottom-4 left-0 w-full flex justify-center text-xs text-gray-400">&copy; {new Date().getFullYear()} DRIVE - Plateforme d’auto-écoles Sénégal</div>
    </div>
  );
}

