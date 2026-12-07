import { CLINIC_IMAGES } from '../config/clinic';

interface BrandMarkProps {
  tone?: 'dark' | 'light';
  showSubtitle?: boolean;
}

export function BrandMark({ tone = 'dark' }: BrandMarkProps) {
  if (tone === 'light') {
    return (
      <span className="inline-flex items-center bg-[#F8F7F4] px-4 py-2.5 border border-[#C5A77B]/35 shrink-0 select-none">
        <img
          src={CLINIC_IMAGES.officialLogo}
          alt="Roberta Martins Odontologia"
          referrerPolicy="no-referrer"
          className="h-9 sm:h-11 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center shrink-0 select-none">
      <img
        src={CLINIC_IMAGES.officialLogo}
        alt="Roberta Martins Odontologia"
        referrerPolicy="no-referrer"
        className="h-9 sm:h-11 w-auto object-contain"
      />
    </span>
  );
}
