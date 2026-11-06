'use client';

/** Desktop: opens Gmail compose in a new tab. Mobile: opens the phone's mail app (mailto). */
export default function EmailLink({ email, subject = 'Enquiry from Veltronix website', body = '', className, children }) {
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
  function onClick(e) {
    const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    if (!mobile) { e.preventDefault(); window.open(gmail, '_blank', 'noopener,noreferrer'); }
  }
  return <a href={mailto} onClick={onClick} className={className}>{children ?? email}</a>;
}