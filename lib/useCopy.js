import { useRouter } from 'next/router';
import { copy } from '../content/site';

export function useCopy() {
  const { locale } = useRouter();
  return copy[locale] || copy.en;
}
