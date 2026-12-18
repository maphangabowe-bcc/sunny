import { useState } from 'react';
import { ShieldCheck, Trash2, X } from 'lucide-react';

interface PrivacyPolicyModalProps {
  onResetProgress: () => void;
  onClose: () => void;
}

export function PrivacyPolicyModal({
  onResetProgress,
  onClose,
}: PrivacyPolicyModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmReset(false);
    setResetDone(true);
  };

  return (
    <div
      className="absolute inset-0 z-60 flex items-end justify-center bg-[#2C1E16]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-heading"
    >
      <div className="w-full bg-[#FFFDF8] border-t border-[#E5DEC9] rounded-t-3xl shadow-xl flex flex-col max-h-[90%] overflow-hidden">
        {/* Header */}
        <div className="px-4 pt-3 pb-3 border-b border-[#EFE8D8] shrink-0">
          <div
            className="w-10 h-1.5 bg-[#D6CBB8] rounded-full mx-auto mb-3"
            aria-hidden="true"
          />
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <ShieldCheck
                className="w-5 h-5 text-[#1B4332] shrink-0"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <h2
                  id="privacy-policy-heading"
                  className="font-display text-2xl font-bold text-[#2C1E16] leading-tight"
                >
                  Privacy Policy
                </h2>
                <div className="text-xs text-[#6E5849]">
                  Sunny Meadow Dash · Updated Dec 18, 2026
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close privacy policy"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl bg-[#F3EDE0] hover:bg-[#E8DFCC] text-[#2C1E16] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Policy Body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-4 text-xs text-[#5C4738] leading-relaxed">
          <section className="space-y-1.5">
            <h3 className="text-sm font-semibold text-[#2C1E16]">
              01. No Personal Data Collection
            </h3>
            <p>
              Sunny Meadow Dash runs directly on your device without user
              accounts, sign-ins, analytics trackers, or advertising SDKs. We do
              not collect, sell, or transmit your name, email address, location,
              contacts, camera, or microphone data.
            </p>
          </section>

          <section className="space-y-1.5 pt-3 border-t border-[#EFE8D8]">
            <h3 className="text-sm font-semibold text-[#2C1E16]">
              02. Local Device Storage
            </h3>
            <p>
              Your high score, points wallet, unlocked critters, earned
              trophies, difficulty pace, sound setting, and touch vibration
              preference are stored strictly on your own device via browser{' '}
              <span className="font-mono text-[11px] text-[#2C1E16]">
                localStorage
              </span>
              . This game progress never leaves your phone or computer.
            </p>
          </section>

          <section className="space-y-1.5 pt-3 border-t border-[#EFE8D8]">
            <h3 className="text-sm font-semibold text-[#2C1E16]">
              03. Offline App Cache &amp; Device Features
            </h3>
            <p>
              When installed as a mobile web app, artwork and game files are
              cached locally on your device so you can play offline. Optional
              sound effects are synthesized in real time using Web Audio, and
              haptic taps use your device&apos;s built-in vibration motor only
              when enabled in Options.
            </p>
          </section>

          <section className="space-y-1.5 pt-3 border-t border-[#EFE8D8]">
            <h3 className="text-sm font-semibold text-[#2C1E16]">
              04. External Links
            </h3>
            <p>
              Selecting the Options or Critters download link opens an external
              page in a new browser tab. Third-party sites operate independently
              and are governed by their own privacy policies and terms.
            </p>
          </section>

          <section className="space-y-1.5 pt-3 border-t border-[#EFE8D8]">
            <h3 className="text-sm font-semibold text-[#2C1E16]">
              05. Children&apos;s Privacy
            </h3>
            <p>
              Sunny Meadow Dash is designed for family-friendly play and does
              not knowingly collect personal information from children under 13
              or any other players.
            </p>
          </section>

          <section className="p-3.5 rounded-2xl bg-[#FAF6EC] border border-[#E5DEC9] space-y-2.5">
            <div>
              <div className="text-sm font-semibold text-[#2C1E16]">
                Your Data Controls
              </div>
              <p className="text-xs text-[#5C4738] mt-0.5">
                You can clear all locally saved scores, critters, and settings
                at any time.
              </p>
            </div>

            {resetDone ? (
              <div className="text-xs font-semibold text-[#1B4332]">
                Local game progress has been cleared from this device.
              </div>
            ) : confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  Confirm Clear Data
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#E8DFCC] hover:bg-[#DDD1BA] text-[#2C1E16] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#F3EDE0] hover:bg-[#E8DFCC] text-[#2C1E16] text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Trash2 className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
                <span>Clear Local Save Data</span>
              </button>
            )}
          </section>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] border-t border-[#EFE8D8] bg-[#FFFDF8] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[48px] px-6 py-3 bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-semibold rounded-xl transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
