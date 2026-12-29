/**
 * Read from the installed packages on every build, so versions, copyright
 * notices and license texts always match what is published.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

function readPackage(name: string) {
  const folder = join(process.cwd(), 'node_modules', name);
  const { version, license, homepage } = JSON.parse(readFileSync(join(folder, 'package.json'), 'utf8'));
  const text = readFileSync(join(folder, 'LICENSE'), 'utf8').trim();
  const copyright = text.split('\n').find((line) => /^copyright (\(c\)|©|\d{4})/i.test(line.trim()))?.trim();

  if (!version || !license || !copyright) throw new Error(`Incomplete license information for ${name}`);
  return { name, version, license, homepage, copyright, text } as Record<
    'name' | 'version' | 'license' | 'homepage' | 'copyright' | 'text',
    string
  >;
}

/** Code or files from these packages are sent to visitors' browsers. */
export const included = [
  { ...readPackage('tailwindcss'), use: 'Styles' },
  { ...readPackage('three'), use: '3D bottle on larger screens' },
  { ...readPackage('@fontsource-variable/inter'), use: 'Inter typeface' },
  { ...readPackage('@fontsource-variable/space-grotesk'), use: 'Space Grotesk typeface' },
];

/** These only build the site. */
export const buildTools = ['astro', '@astrojs/sitemap', '@tailwindcss/vite'].map(readPackage);
