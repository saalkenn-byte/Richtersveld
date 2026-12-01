"use client";

import React, { useState, useEffect } from "react";
import { Zap, Wifi, WifiOff, Globe, Download, Lock, Plus } from "lucide-react";
import { t } from "@/lib/translations";
import { AdminUser } from "@/types";

interface HeaderProps {
  lang: "af" | "en";
  setLang: (lang: "af" | "en") => void;
  dataSaver: boolean;
  setDataSaver: (val: boolean) => void;
  onRegisterClick: () => void;
  activeTown: string;
  setActiveTown: (town: string) => void;
  adminUser: AdminUser | null;
  onAdminClick: () => void;
  pendingCount?: number;
}

export default function Header({
  lang,
  setLang,
  dataSaver,
  setDataSaver,
  onRegisterClick,
  adminUser,
  onAdminClick,
  pendingCount = 0,
}: HeaderProps) {
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [installable, setInstallable] = useState<boolean>(false);
  const strings = t[lang];

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    const handleBeforeInstall = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setInstallable(true);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setInstallable(false);
      }
      setDeferredPrompt(null);
    }
  };

  return (
    <header className="bg-gradient-to-r from-orange-800 via-amber-800 to-stone-900 text-white shadow-sm sticky top-0 z-30">
      {/* Single Merged Compact Bar */}
      <div className="max-w-6xl mx-auto px-2.5 sm:px-4 h-12 sm:h-14 flex items-center justify-between gap-1.5">
        
        {/* Left: Compact Brand + Online Dot */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 p-0.5 flex-shrink-0 flex items-center justify-center">
            <div className="w-full h-full bg-stone-900 rounded-[6px] flex items-center justify-center text-amber-400 font-black text-xs sm:text-sm tracking-tighter">
              RV
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm sm:text-lg font-black tracking-tight text-amber-100 truncate">
                {strings.appName}
              </h1>
              {/* Compact Online/Offline Status */}
              <span
                title={isOnline ? strings.onlineBadge : strings.offlineBadge}
                className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium ${
                  isOnline
                    ? "bg-emerald-900/80 text-emerald-300 border border-emerald-500/40"
                    : "bg-amber-900/90 text-amber-200 border border-amber-400/50 animate-pulse"
                }`}
              >
                {isOnline ? (
                  <Wifi className="w-2.5 h-2.5 text-emerald-400" />
                ) : (
                  <WifiOff className="w-2.5 h-2.5 text-amber-300" />
                )}
                <span className="hidden md:inline">
                  {isOnline ? strings.onlineBadge : strings.offlineBadge}
                </span>
              </span>
            </div>
            {/* Tagline only visible on larger screens */}
            <p className="hidden lg:block text-[11px] text-orange-200/80 truncate max-w-md">
              {strings.appTagline}
            </p>
          </div>
        </div>

        {/* Right: All Controls Merged into Compact Icon/Pill Buttons */}
        <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
          {/* Register Business Button */}
          <button
            onClick={onRegisterClick}
            title={strings.actions.registerBusiness}
            className="px-2 py-1 sm:px-3 sm:py-1.5 rounded-md bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-bold text-[11px] sm:text-xs shadow-xs transition active:scale-95 flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span className="hidden sm:inline">{strings.actions.registerBusiness}</span>
            <span className="sm:hidden">{lang === "af" ? "Lys" : "Add"}</span>
          </button>

          {/* Data-Saver Toggle */}
          <button
            onClick={() => setDataSaver(!dataSaver)}
            title={strings.dataSaverDesc}
            className={`flex items-center gap-1 px-1.5 py-1 sm:px-2 sm:py-1 rounded-md font-semibold transition text-[11px] ${
              dataSaver
                ? "bg-amber-400 text-stone-950"
                : "bg-orange-950/70 text-orange-200 hover:bg-orange-900 border border-orange-600/40"
            }`}
          >
            <Zap
              className={`w-3 h-3 ${
                dataSaver ? "text-stone-950 fill-stone-950" : "text-amber-400"
              }`}
            />
            <span className="hidden md:inline">
              {dataSaver ? strings.dataSaverActive : strings.dataSaverOff}
            </span>
          </button>

          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === "af" ? "en" : "af")}
            className="flex items-center gap-0.5 px-1.5 py-1 rounded-md bg-stone-800/80 hover:bg-stone-700 text-stone-200 border border-stone-600/40 transition text-[11px] font-semibold"
            title="Wissel Taal / Toggle Language"
          >
            <Globe className="w-3 h-3 text-amber-400 hidden sm:inline" />
            <span>{lang === "af" ? "EN" : "AF"}</span>
          </button>

          {/* Admin Quick Button */}
          <button
            onClick={onAdminClick}
            className={`relative flex items-center gap-1 px-1.5 py-1 sm:px-2 sm:py-1 rounded-md text-[11px] font-bold transition ${
              adminUser
                ? "bg-amber-400 text-stone-950"
                : "bg-stone-900/90 text-amber-200 hover:bg-stone-800 border border-amber-500/40"
            }`}
            title={adminUser ? "Admin Kantoor" : "Admin Inlog"}
          >
            <Lock className="w-3 h-3" />
            <span className="hidden md:inline">
              {adminUser ? (lang === "af" ? "Admin" : "Admin") : (lang === "af" ? "Inlog" : "Login")}
            </span>
            {pendingCount > 0 && (
              <span className="px-1 rounded-full bg-red-600 text-white text-[9px] font-black leading-tight">
                {pendingCount}
              </span>
            )}
          </button>

          {/* Install PWA Button (only when installable) */}
          {installable && (
            <button
              onClick={handleInstall}
              title={strings.actions.installApp}
              className="flex items-center gap-1 px-1.5 py-1 sm:px-2 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-[11px] transition"
            >
              <Download className="w-3 h-3" />
              <span className="hidden md:inline">{strings.actions.installApp}</span>
            </button>
          )}
        </div>
      </div>

      {/* Slim Offline Alert Strip (Only shown when offline) */}
      {!isOnline && (
        <div className="bg-amber-600 text-stone-950 text-[11px] px-3 py-1 font-semibold text-center border-t border-amber-400 flex items-center justify-center gap-1.5">
          <WifiOff className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{strings.offlineBanner}</span>
        </div>
      )}
    </header>
  );
}
