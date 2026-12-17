import Link from 'next/link';
import { useRouter } from 'next/router';

function Flag({ children }) {
  return (
    <svg viewBox="0 0 24 16" width="28" height="18" aria-hidden="true">
      {children}
    </svg>
  );
}

function UsFlag() {
  const stripes = [];
  for (let i = 0; i < 13; i += 1) {
    stripes.push(
      <rect
        key={i}
        y={(i * 16) / 13}
        width="24"
        height={16 / 13 + 0.15}
        fill={i % 2 ? '#FFFFFF' : '#B22234'}
      />
    );
  }
  return (
    <Flag>
      {stripes}
      <rect width="10.5" height="8.6" fill="#3C3B6E" />
    </Flag>
  );
}

function BrFlag() {
  return (
    <Flag>
      <rect width="24" height="16" fill="#009B3A" />
      <polygon points="12,1.6 22.2,8 12,14.4 1.8,8" fill="#FEDD00" />
      <circle cx="12" cy="8" r="3.1" fill="#002776" />
    </Flag>
  );
}

const options = [
  { locale: 'en', label: 'English', Flag: UsFlag },
  { locale: 'pt', label: 'Português', Flag: BrFlag },
];

export default function LanguageSwitch() {
  const { locale } = useRouter();

  return (
    <div className="absolute top-6 left-16 z-20 flex items-center gap-3">
      {options.map((option) => (
        <Link
          key={option.locale}
          href="/"
          locale={option.locale}
          aria-label={option.label}
          title={option.label}
          className={`inline-flex items-center justify-center ${
            locale === option.locale ? 'opacity-100' : 'opacity-60'
          }`}
        >
          <option.Flag />
        </Link>
      ))}
    </div>
  );
}
