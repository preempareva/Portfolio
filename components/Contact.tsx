"use client";

import { site } from "@/content/site";
import { isVisible } from "@/lib/flags";
import { toast } from "@/lib/toast";
import GlassBreak from "./GlassBreak";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const { contact } = site;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      toast(`Copied ${contact.email}`);
      return;
    } catch {}
    // Fallback for browsers/contexts without the async clipboard API (e.g. plain http).
    const area = document.createElement("textarea");
    area.value = contact.email;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    toast(ok ? `Copied ${contact.email}` : `Couldn’t copy. Email: ${contact.email}`);
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          eyebrow={contact.eyebrow}
          before={contact.before}
          accent={contact.accent}
          intro={contact.body}
          center
        />
        <div className="contact-actions" data-reveal>
          <button type="button" className="btn btn-primary" onClick={copyEmail} data-magnetic>
            Copy email
          </button>
          <a className="btn btn-ghost" href={`mailto:${contact.email}`} data-magnetic>
            Email me ↗
          </a>
          <a className="btn btn-ghost" href={contact.linkedin} target="_blank" rel="noopener noreferrer" data-magnetic>
            LinkedIn ↗
          </a>
          {isVisible(contact.resume) ? (
            <a className="btn btn-ghost" href={contact.resume.href} target="_blank" rel="noopener" data-magnetic>
              Resume ↓
            </a>
          ) : null}
        </div>
        {/* The glass is a bonus now: contact links above never hide behind it. */}
        <div className="contact-bonus">
          <GlassBreak label="Break the glass to reveal a few good conversation starters">
            <div className="glass-inner">
              <p className="eyebrow">YOU BROKE IT. GOOD. ASK ME ABOUT</p>
              <ul className="pill-list contact-ask">
                {site.about.askMeAbout.map((a) => (
                  <li key={a} className="pill">
                    {a}
                  </li>
                ))}
              </ul>
              <p className="muted">{contact.bonus}</p>
            </div>
          </GlassBreak>
        </div>
        <footer className="site-footer">
          {contact.footer.map((f) => (
            <p key={f} className="eyebrow">
              {f}
            </p>
          ))}
        </footer>
      </div>
    </section>
  );
}
