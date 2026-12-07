import { useState } from 'react';
import { Download, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#F4F8F2] border border-[#C9DEC4]">
        <div>
          <div className="text-sm font-semibold text-[#1B4332]">
            Install Mobile App
          </div>
          <div className="text-xs text-[#5C4738]">
            Play full-screen offline from your home screen
          </div>
        </div>
        <button
          type="button"
          onClick={install}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Install</span>
        </button>
      </div>
    );
  }

  if (isIOS) {
    return (
      <>
        <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#F4F8F2] border border-[#C9DEC4]">
          <div>
            <div className="text-sm font-semibold text-[#1B4332]">
              Add to Home Screen
            </div>
            <div className="text-xs text-[#5C4738]">
              Install on iPhone or iPad for full-screen play
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <Smartphone className="w-4 h-4" aria-hidden="true" />
            <span>How to Install</span>
          </button>
        </div>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2C1E16]/55 backdrop-blur-xs p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-heading"
          >
            <div className="w-full max-w-sm bg-[#FFFDF8] border border-[#E5DEC9] rounded-t-3xl sm:rounded-2xl p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-6 shadow-xl">
              <div
                className="w-10 h-1.5 bg-[#D6CBB8] rounded-full mx-auto mb-4 sm:hidden"
                aria-hidden="true"
              />
              <h3
                id="ios-install-heading"
                className="font-display text-xl font-bold text-[#2C1E16]"
              >
                Install on iPhone or iPad
              </h3>
              <ol className="mt-3 space-y-2 text-sm text-[#5C4738] list-decimal list-inside">
                <li>
                  Tap the <strong className="text-[#2C1E16]">Share</strong> icon
                  in the Safari toolbar.
                </li>
                <li>
                  Scroll down and tap{' '}
                  <strong className="text-[#2C1E16]">Add to Home Screen</strong>
                  .
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full min-h-[44px] rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-sm font-semibold transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
