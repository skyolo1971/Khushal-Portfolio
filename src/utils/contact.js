export const CONTACT_EMAIL = 'reachkhushal@gmail.com';
export const CONTACT_PHONE = '+91 63645 34950';
export const CONTACT_LOCATION = 'Bangalore, India';

export const LINKEDIN_URL = 'https://www.linkedin.com/in/khushal-s-cs';

export const openMailDraft = ({ name, email, message, source = 'Portfolio' }) => {
  const subject = `[${source}] Message from ${name || 'Visitor'}`;
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;
};
