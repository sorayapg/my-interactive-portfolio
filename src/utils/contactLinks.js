const socialHosts = {
  linkedin: ['linkedin.com', 'www.linkedin.com'],
  github: ['github.com', 'www.github.com'],
};

const emailAddress = /^[a-z0-9.!#$&'*+\/=^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
const phoneNumber = /^\+?[\d ().-]+$/;
const legacyPrefix = /^(correo(?: electr[oó]nico)?|e-?mail|tel(?:[eé]fono)?|linkedin|github)\s*:\s*/i;
const legacyIcons = /^(?:[📧📩📨✉☎📞📱🔗🐱]\uFE0F?\s*)+/u;

export function isContactLinkKind(kind) {
  return kind === 'email' || kind === 'phone' || Object.hasOwn(socialHosts, kind);
}

export function contactLabel(kind, label) {
  if (typeof label !== 'string') return '';
  return isContactLinkKind(kind) ? label.trim().replace(legacyIcons, '') : label.trim();
}

export function contactHref(kind, destination) {
  if (!isContactLinkKind(kind) || typeof destination !== 'string') return '';
  const value = destination.trim();
  if (!value || /[\u0000-\u001f\u007f]/.test(value)) return '';

  if (kind === 'email') {
    let address = value;
    if (/^mailto:/i.test(value)) {
      try {
        address = decodeURIComponent(value.slice(7));
      } catch {
        return '';
      }
    }
    if (!emailAddress.test(address)) return '';
    const [recipient, domain] = address.split('@');
    return `mailto:${encodeURIComponent(recipient).replace(/%2B/g, '+')}@${domain}`;
  }

  if (kind === 'phone') {
    const number = value.replace(/^tel:/i, '');
    if (!phoneNumber.test(number)) return '';
    const digits = number.replace(/[ ().-]/g, '');
    return /^\+?\d{3,15}$/.test(digits) ? `tel:${digits}` : '';
  }

  if (!/^https:\/\//i.test(value)) return '';
  try {
    const url = new URL(value);
    return socialHosts[kind].includes(url.hostname) && !url.username && !url.password && !url.port
      ? url.href
      : '';
  } catch {
    return '';
  }
}

function legacyContactKind(prefix, value) {
  const type = prefix?.toLowerCase();
  if (type === 'linkedin' || type === 'github') return type;
  if (type?.startsWith('tel')) return 'phone';
  if (type || contactHref('email', value)) return 'email';
  if (contactHref('phone', value) && value.replace(/\D/g, '').length >= 7) return 'phone';
  if (contactHref('linkedin', value)) return 'linkedin';
  if (contactHref('github', value)) return 'github';
  return 'text';
}

function readLegacyLine(line, index) {
  const id = `legacy-${index + 1}`;
  const text = line.replace(legacyIcons, '');
  const prefix = text.match(legacyPrefix);
  const value = prefix ? text.slice(prefix[0].length) : text;
  const kind = legacyContactKind(prefix?.[1], value);

  const href = contactHref(kind, value);
  if (!prefix && !href) return { id, kind: 'text', label: line, href: '' };
  if (href && (kind === 'github' || kind === 'linkedin')) {
    const profile = new URL(href).pathname.match(kind === 'github' ? /^\/([\w-]+)\/?$/ : /^\/in\/([\w-]+)\/?$/);
    const brand = kind === 'github' ? 'GitHub' : 'LinkedIn';
    const label = profile ? `${brand}: ${profile[1]}` : brand;
    return { id, kind, label, href };
  }
  return { id, kind, label: text, href };
}

export function readContactLinks(card) {
  if (Array.isArray(card.contactLinks)) {
    const rows = card.contactLinks.filter((row) =>
      typeof row?.id === 'string' && row.id.trim() && typeof row.kind === 'string' &&
      typeof row.label === 'string'
    );
    if (rows.length || card.contactLinks.length === 0) return rows;
  }

  return Array.isArray(card.lines)
    ? card.lines.flatMap((line, index) =>
        typeof line === 'string' && line.trim() ? [readLegacyLine(line.trim(), index)] : []
      )
    : [];
}
