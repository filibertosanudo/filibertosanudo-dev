"use client";

import { useEffect, useState } from "react";

/**
 * A small "let's work together" button that shows once the hero is out of view
 * and hides again when the contact section is on screen, so the way to get in
 * touch is always one tap away on a long page.
 */
export default function FloatingCta({ label }: { label: string }) {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const contact = document.getElementById("contacto");
    if (!hero || !contact) return;

    const heroWatcher = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting));
    const contactWatcher = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting), {
      rootMargin: "0px 0px -20% 0px",
    });
    heroWatcher.observe(hero);
    contactWatcher.observe(contact);
    return () => {
      heroWatcher.disconnect();
      contactWatcher.disconnect();
    };
  }, []);

  const visible = pastHero && !atContact;

  return (
    <a
      href="#contacto"
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(20,32,60,0.28)] transition duration-300 hover:bg-navy-hover motion-reduce:transition-none sm:bottom-7 sm:right-7 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {label}
      <span className="font-mono text-[14px]">&rarr;</span>
    </a>
  );
}
