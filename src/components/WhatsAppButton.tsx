import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/inventory';

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  variant?: 'gold' | 'dark' | 'outline' | 'ghost';
  className?: string;
  fullWidth?: boolean;
}

export function WhatsAppButton({
  message,
  label = 'Chat on WhatsApp',
  variant = 'gold',
  className = '',
  fullWidth = false,
}: WhatsAppButtonProps) {
  const url = buildWhatsAppUrl(message);

  const variantClasses: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    gold: 'bg-[#C8A45D] text-[#08090B] hover:bg-[#b5914a] border border-transparent',
    dark: 'bg-[#101114] text-white hover:bg-[#08090B] border border-transparent',
    outline: 'bg-transparent text-[#101114] border border-black/20 hover:border-[#101114]',
    ghost: 'bg-white/10 text-white border border-white/25 hover:bg-white/20',
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A45D] ${
        variantClasses[variant]
      } ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function FloatingWhatsAppButton({ offsetUp = false }: { offsetUp?: boolean }) {
  const url = buildWhatsAppUrl(
    'Hello Ultimate Autos NG, I would like to enquire about available vehicles.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Ultimate Autos NG on WhatsApp"
      className={`fixed right-4 z-40 md:hidden inline-flex items-center gap-2 bg-[#101114] text-white border border-[#C8A45D]/60 px-4 py-2.5 shadow-lg hover:bg-[#08090B] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#C8A45D] ${
        offsetUp ? 'bottom-16' : 'bottom-5'
      }`}
    >
      <MessageCircle className="w-4 h-4 text-[#C8A45D]" aria-hidden="true" />
      <span className="text-xs font-semibold tracking-wide whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
