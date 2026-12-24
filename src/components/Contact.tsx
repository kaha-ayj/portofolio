import { useEffect, useRef, useState, type FormEvent } from "react";
import { contact } from "../data/portfolio";
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  MailIcon,
  SpinnerIcon,
} from "./ui/Icons";
import Reveal from "./ui/Reveal";
import SectionTitle from "./ui/SectionTitle";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type Status = "idle" | "sending" | "sent" | "error";

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${contact.email}`;
const SEND_TIMEOUT_MS = 15000;

const EMPTY_FORM: FormValues = { name: "", email: "", subject: "", message: "" };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Nama minimal 2 karakter.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Masukkan alamat email yang valid.";
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Subjek minimal 3 karakter.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Pesan minimal 10 karakter.";
  }

  return errors;
}

function buildMailto(values: FormValues) {
  const subject = encodeURIComponent(`[Portofolio] ${values.subject.trim()}`);
  const body = encodeURIComponent(
    `Nama: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
  );
  return `mailto:${contact.email}?subject=${subject}&body=${body}`;
}

export default function Contact() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [lastMailto, setLastMailto] = useState("");
  const [copied, setCopied] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const copyTimer = useRef(0);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus({ preventScroll: true });
  }, [status]);

  const updateValue = (field: keyof FormValues, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      if (!previous[field]) return previous;
      return { ...previous, [field]: undefined };
    });
    if (status === "error") setStatus("idle");
  };

  const handleBlur = (field: keyof FormValues) => {
    const nextErrors = validate(values);
    setErrors((previous) => ({ ...previous, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "sending") return;

    if (honeypot.trim().length > 0) {
      setStatus("sent");
      return;
    }

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = (Object.keys(nextErrors) as (keyof FormValues)[])[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim();
    const message = values.message.trim();

    setLastMailto(buildMailto(values));
    setStatus("sending");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          _subject: `[Portofolio] ${subject}`,
          _replyto: email,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: string | boolean;
      } | null;
      const success = response.ok && (data?.success === true || data?.success === "true");

      setStatus(success ? "sent" : "error");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = contact.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } catch {
        /* clipboard unavailable */
      }
      document.body.removeChild(textarea);
    }

    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const resetForm = () => {
    setValues(EMPTY_FORM);
    setErrors({});
    setStatus("idle");
    setLastMailto("");
  };

  const fieldClass = (field: keyof FormValues) =>
    `w-full rounded-none border-2 bg-warm-white/[.05] px-4 py-3 text-sm text-warm-white outline-none transition placeholder:text-warm-white/55 focus:bg-warm-white/[.09] ${
      errors[field]
        ? "border-warm-white focus:border-warm-white focus:ring-2 focus:ring-warm-white/25"
        : "border-warm-white/20 focus:border-stone-blue focus:ring-2 focus:ring-stone-blue/30"
    }`;

  return (
    <section id="kontak" className="relative bg-warm-white text-deep-navy">
      <div className="section">
        <Reveal>
          <SectionTitle tone="light" eyebrow="MARI TERHUBUNG" title="Punya proyek atau pertanyaan?" index="06" />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-10">
          <Reveal delay={80}>
            <div className="flex h-full flex-col gap-4">
              <p className="max-w-md text-sm leading-7 text-deep-navy/75">{contact.note}</p>

              <div className="group bg-deep-navy p-5 text-warm-white sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-stone-blue text-deep-navy">
                      <MailIcon />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[.16em] text-stone-blue">
                        Email
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="block truncate text-sm font-semibold text-warm-white underline-offset-4 transition hover:text-stone-blue hover:underline"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-stone-blue/70 text-warm-white transition hover:border-stone-blue hover:bg-stone-blue hover:text-deep-navy active:scale-95"
                    aria-label={copied ? "Email tersalin" : "Salin alamat email"}
                  >
                    {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon />}
                  </button>
                </div>
                <p className="mt-4 text-xs text-warm-white/65" aria-live="polite">
                  {copied ? "Alamat email tersalin ke clipboard." : "Klik ikon untuk menyalin alamat email."}
                </p>
              </div>

              {contact.github && (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between gap-4 bg-stone-blue p-5 text-deep-navy transition hover:-translate-y-1 sm:p-6"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 items-center justify-center bg-deep-navy text-stone-blue transition group-hover:bg-warm-white group-hover:text-deep-navy">
                      <GitHubIcon />
                    </span>
                    <span>
                      <span className="block text-[11px] font-bold uppercase tracking-[.16em] text-deep-navy/70">
                        GitHub
                      </span>
                      <span className="block text-sm font-semibold text-deep-navy">
                        Lihat repository saya
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-deep-navy transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}

              <div className="mt-auto flex items-start gap-3 border-2 border-dashed border-deep-navy/25 p-4 text-xs leading-6 text-deep-navy/70">
                <span className="mt-2 h-2 w-2 shrink-0 bg-stone-blue" aria-hidden="true" />
                Form kontak mengirim pesan langsung ke alamat email saya. Anda juga bisa
                menghubungi lewat email atau GitHub di atas.
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="border-t-[6px] border-stone-blue bg-deep-navy p-5 text-warm-white sm:p-8">
              {status === "sent" ? (
                <div className="flex min-h-[22rem] flex-col items-center justify-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center bg-stone-blue text-deep-navy">
                    <CheckIcon className="h-6 w-6" />
                  </span>
                  <h3
                    ref={successRef}
                    tabIndex={-1}
                    className="focus-silent mt-5 font-display text-2xl font-bold tracking-[-0.02em] outline-none"
                  >
                    Pesan terkirim.
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-warm-white/70">
                    Terima kasih{values.name.trim() ? `, ${values.name.trim()}` : ""}. Pesan Anda
                    sudah terkirim ke{" "}
                    <span className="font-semibold text-warm-white">{contact.email}</span>. Saya
                    akan membalas melalui email yang Anda cantumkan.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-full bg-stone-blue px-5 py-2.5 text-sm font-semibold text-deep-navy transition hover:bg-warm-white hover:text-deep-navy active:scale-[.97]"
                    >
                      Tulis pesan baru
                    </button>
                    <a
                      href={lastMailto || `mailto:${contact.email}`}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-warm-white/30 px-5 py-2.5 text-sm font-semibold text-warm-white transition hover:border-stone-blue hover:bg-stone-blue hover:text-deep-navy active:scale-[.97]"
                    >
                      Buka aplikasi email
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-warm-white/85">
                        Nama
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Nama lengkap"
                        required
                        value={values.name}
                        onChange={(event) => updateValue("name", event.target.value)}
                        onBlur={() => handleBlur("name")}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        className={fieldClass("name")}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-2 text-xs font-medium text-warm-white">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-warm-white/85">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="nama@email.com"
                        required
                        value={values.email}
                        onChange={(event) => updateValue("email", event.target.value)}
                        onBlur={() => handleBlur("email")}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        className={fieldClass("email")}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-2 text-xs font-medium text-warm-white">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-warm-white/85">
                      Subjek
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="Kolaborasi, pertanyaan, atau ide proyek"
                      required
                      value={values.subject}
                      onChange={(event) => updateValue("subject", event.target.value)}
                      onBlur={() => handleBlur("subject")}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                      className={fieldClass("subject")}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="mt-2 text-xs font-medium text-warm-white">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div className="mt-4">
                    <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-warm-white/85">
                      Pesan
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Tuliskan pesan Anda di sini..."
                      required
                      value={values.message}
                      onChange={(event) => updateValue("message", event.target.value)}
                      onBlur={() => handleBlur("message")}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      className={`${fieldClass("message")} resize-y`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-2 text-xs font-medium text-warm-white">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-company">Perusahaan</label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(event) => setHoneypot(event.target.value)}
                    />
                  </div>

                  {status === "error" && (
                    <div
                      role="alert"
                      className="mt-5 border-2 border-warm-white bg-warm-white/[.08] p-4 text-xs leading-6 text-warm-white"
                    >
                      <p className="font-semibold">Pesan belum terkirim.</p>
                      <p className="mt-1 text-warm-white/75">
                        Koneksi ke layanan email sedang bermasalah. Coba kirim lagi, atau kirim
                        lewat aplikasi email Anda.
                      </p>
                      <a
                        href={lastMailto || `mailto:${contact.email}`}
                        className="mt-2 inline-flex items-center gap-1.5 font-semibold text-stone-blue underline underline-offset-4 transition hover:text-warm-white"
                      >
                        Kirim lewat aplikasi email
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-stone-blue px-7 py-4 text-sm font-semibold text-deep-navy transition hover:bg-warm-white hover:text-deep-navy active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {status === "sending" ? (
                      <>
                        <SpinnerIcon className="h-4 w-4" />
                        Mengirim pesan...
                      </>
                    ) : (
                      <>
                        Kirim Pesan
                        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>

                  <p className="mt-4 text-xs leading-6 text-warm-white/65" aria-live="polite">
                    Pesan dikirim langsung ke {contact.email} melalui form ini.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
