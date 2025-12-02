"use client"

import React, { useEffect, useState } from "react";

const LOCAL_KEY = "pwaPromptDismissedV1";

export default function PWAPrompt() {
  const [show, setShow] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // respect previous dismissal
    try {
      const dismissed = localStorage.getItem(LOCAL_KEY);
      if (dismissed) return;
    } catch (e) {
      // ignore
    }

    const ua = navigator.userAgent || "";
    const ios = /iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream;
    const android = /Android/.test(ua);
    setIsIOS(ios);
    setIsAndroid(android);

    // Listen for the Chrome/Android installability event
    const onBeforeInstall = (e: Event) => {
      // Some browsers send a custom event object we want to keep
      e.preventDefault();
      setDeferredPrompt(e as any);
      setShow(true);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall as EventListener);

    // On iOS we can't detect installability; show a friendly hint after a short delay
    if (ios) {
      setTimeout(() => setShow(true), 800);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall as EventListener);
    };
  }, []);

  const hide = (persist = false) => {
    if (persist) {
      try {
        localStorage.setItem(LOCAL_KEY, "1");
      } catch (e) {
        // ignore
      }
    }
    setShow(false);
  };

  const handleInstall = async () => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        setDeferredPrompt(null);
        if (choice && choice.outcome === "accepted") {
          hide(true);
        }
      } catch (e) {
        // ignore
      }
    }
  };

  if (!show) return null;

  return (
    <div className="fixed left-4 bottom-4 z-50 max-w-xs sm:left-6">
      <div className="bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-lg shadow-lg p-3 flex gap-3 items-start">
        <div className="flex-shrink-0 text-2xl">📱</div>
        <div className="flex-1 text-xs">
          {isIOS && (
            <div>
              <div className="font-semibold mb-1">Instalo në iPhone</div>
              <div>Prek butonin Share {`(⌄ ose ⇤︎)`} dhe zgjidh "Shto në Ekranin Kryesor".</div>
            </div>
          )}

          {!isIOS && isAndroid && (
            <div>
              <div className="font-semibold mb-1">Instalo në Android</div>
              <div>Prek menynë e shfletuesit (⋮) ose Share dhe zgjidh "Shto në ekranin kryesor".</div>
              {deferredPrompt && (
                <div className="mt-2">
                  <button
                    onClick={handleInstall}
                    className="inline-block bg-amber-600 hover:bg-amber-700 text-zinc-900 px-2 py-1 rounded text-sm font-semibold"
                  >
                    Instalo
                  </button>
                </div>
              )}
            </div>
          )}

          {!isIOS && !isAndroid && (
            <div>
              <div className="font-semibold mb-1">Shto në Ekranin Kryesor</div>
              <div>Përdor menynë e shfletuesit tënd dhe prek "Shto në ekranin kryesor" për të ruajtur aplikacionin.</div>
            </div>
          )}

          <div className="mt-2 flex items-center gap-2">
            <button onClick={() => hide(true)} className="text-xs text-zinc-400 hover:text-zinc-200">
              Mos e shfaq përsëri
            </button>
            <button onClick={() => hide(false)} className="text-xs text-zinc-400 hover:text-zinc-200">
              Mbyll
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
