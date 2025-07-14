import localFont from 'next/font/local';

export const satoshi = localFont({
  src: './Satoshi-Variable.ttf',
  variable: '--font-satoshi',
  display: 'swap',
});

export const satoshiItalic = localFont({
  src: './Satoshi-VariableItalic.ttf',
  variable: '--font-satoshi-italic',
  display: 'swap',
});

export const chillax = localFont({
  src: './Chillax-Variable.ttf',
  variable: '--font-chillax',
  display: 'swap',
});