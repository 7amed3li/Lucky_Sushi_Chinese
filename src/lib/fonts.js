import { Noto_Sans, Noto_Serif } from 'next/font/google';

/**
 * Shared brand fonts for every root layout (public [locale] and /admin).
 * Defined once here so the two root layouts never drift apart.
 */
export const notoSans = Noto_Sans({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-noto-sans',
  display: 'swap',
});

export const notoSerif = Noto_Serif({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '600', '700'],
  variable: '--font-noto-serif',
  display: 'swap',
});

export const fontVariables = `${notoSerif.variable} ${notoSans.variable}`;
