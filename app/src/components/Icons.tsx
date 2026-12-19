interface IconProps {
  size?: number;
}

export function CheckIcon({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="rgba(253,195,5,.14)" stroke="#FDC305" strokeWidth="1.6" />
      <path d="M7.5 12.4l3 3 6-6.4" stroke="#FDC305" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CrossIcon({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="rgba(255,107,94,.12)" stroke="#FF6B5E" strokeWidth="1.6" />
      <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#FF6B5E" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function CalendarIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" stroke="#FDC305" strokeWidth="1.8" />
      <path d="M3 9h18M8 2.6V6M16 2.6V6" stroke="#FDC305" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ClockIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="#FDC305" strokeWidth="1.8" />
      <path d="M12 7v5.2l3.4 2" stroke="#FDC305" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MonitorIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="4" width="19" height="12.5" rx="2" stroke="#FDC305" strokeWidth="1.8" />
      <path d="M8.5 20.5h7M12 16.5v4" stroke="#FDC305" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 5 L19 19 M19 5 L5 19" stroke="#FF6B5E" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3.2a8.8 8.8 0 0 0-7.5 13.4L3.4 20.6l4.1-1.1A8.8 8.8 0 1 0 12 3.2Z" stroke="#06240F" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M9 8.2c-.5 1.6.3 3.4 1.8 4.9 1.5 1.5 3.3 2.3 4.9 1.8l.5-1.5-1.9-.9-.9.9c-.9-.4-1.7-1.2-2.1-2.1l.9-.9-.9-1.9L9 8.2Z" fill="#06240F" />
    </svg>
  );
}

export function DoneIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#FDC305" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
