import { useEffect, useState } from "react";

type Modal = "privacy" | "terms" | "allergy" | "accessibility" | null;

export function LegalBanner() {
  const [consent, setConsent] = useState<string | null>("pending");
  const [modal, setModal] = useState<Modal>(null);

  useEffect(() => {
    setConsent(localStorage.getItem("mias_caffe_consent"));
  }, []);

  const saveConsent = (val: "accepted" | "essential") => {
    localStorage.setItem("mias_caffe_consent", val);
    setConsent(val);
  };

  return (
    <>
      <div className="border-t border-white/10 bg-[#14110f] px-4 py-4 text-xs text-stone-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="max-w-xl">
            <strong className="text-stone-300">Allergy &amp; Menu Notice:</strong>{" "}
            Prepared in a kitchen handling milk, eggs, wheat, soy, peanuts, tree nuts, fish,
            shellfish, and sesame. Menu items and prices may change without notice.
          </p>
          <div className="flex flex-wrap justify-center gap-4 font-medium text-stone-300">
            <button type="button" onClick={() => setModal("privacy")} className="hover:underline">Privacy Policy</button>
            <button type="button" onClick={() => setModal("terms")} className="hover:underline">Terms</button>
            <button type="button" onClick={() => setModal("allergy")} className="hover:underline">Allergy Info</button>
            <button type="button" onClick={() => setModal("accessibility")} className="hover:underline">Accessibility</button>
            <button type="button" onClick={() => setConsent(null)} className="hover:underline">Cookies</button>
          </div>
        </div>
      </div>

      {consent === null && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-[#1a1613]/95 p-4 shadow-2xl backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-stone-200 sm:text-sm">
              We use essential cookies to run Mia&apos;s Caffé and optional analytics cookies to improve your visit.{" "}
              <button type="button" onClick={() => setModal("privacy")} className="text-amber-200 underline">Privacy Policy</button>
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => saveConsent("essential")} className="rounded border border-white/20 px-3 py-1.5 text-xs text-stone-200">Essential Only</button>
              <button type="button" onClick={() => saveConsent("accepted")} className="rounded bg-amber-600 px-3 py-1.5 text-xs font-medium text-white">Accept All</button>
            </div>
          </div>
        </div>
      )}

      {modal && (
        <div onClick={() => setModal(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div onClick={(e) => e.stopPropagation()} className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-xl border border-white/15 bg-[#1a1613] p-6 text-sm text-stone-300">
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-semibold text-white">
                {modal === "privacy" && "Privacy Policy — Mia's Caffé"}
                {modal === "terms" && "Terms of Service — Mia's Caffé"}
                {modal === "allergy" && "Food Allergy & Menu Disclaimer"}
                {modal === "accessibility" && "Accessibility Statement"}
              </h2>
              <button type="button" onClick={() => setModal(null)} className="rounded border border-white/15 px-2 py-1 text-xs text-stone-300">Close</button>
            </div>
            {modal === "privacy" && (
              <p>Mia&apos;s Caffé (Mays Landing, NJ) only collects information you voluntarily submit (such as inquiries or orders) and basic technical/cookie data needed to operate this site. We never sell personal data. NJ residents may request access to or deletion of their info anytime by contacting our café.</p>
            )}
            {modal === "terms" && (
              <p>By using this website, you agree to New Jersey law. All branding, photos, and text belong to Mia&apos;s Caffé. Menu items, hours, and prices may change without notice; in-café pricing governs. Site provided &ldquo;as is.&rdquo;</p>
            )}
            {modal === "allergy" && (
              <p>Our kitchen handles milk, eggs, wheat, soy, peanuts, tree nuts, fish, shellfish, and sesame. Cross-contact is possible; guests with severe allergies should notify staff before ordering.</p>
            )}
            {modal === "accessibility" && (
              <p>Mia&apos;s Caffé strives to follow WCAG 2.1 Level AA accessibility standards. If you need assistance using our website or menu, please contact our Mays Landing, NJ café directly.</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
