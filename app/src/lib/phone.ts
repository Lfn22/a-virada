/** Mantém só os dígitos e tira o 55 inicial quando o número vem com DDI. */
export function phoneDigits(value: string): string {
  let digits = value.replace(/\D/g, '');
  if (digits.length > 11 && digits.startsWith('55')) digits = digits.slice(2);
  return digits.slice(0, 11);
}

/** (86) 99999-9999 ou (86) 3333-4444, conforme a pessoa digita. */
export function maskPhone(value: string): string {
  const d = phoneDigits(value);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function isValidPhone(value: string): boolean {
  const d = phoneDigits(value);
  if (d.length !== 10 && d.length !== 11) return false;
  const ddd = Number(d.slice(0, 2));
  if (ddd < 11) return false;
  if (d.length === 11 && d[2] !== '9') return false;
  return !/^(\d)\1+$/.test(d.slice(2));
}

/** Formato único para o ActiveCampaign e para integrações de WhatsApp. */
export function toE164(value: string): string {
  return `+55${phoneDigits(value)}`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}
