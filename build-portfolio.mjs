import { copyFile, mkdir } from 'node:fs/promises';

const output = 'dist/meetmattz/browser';
await mkdir(output, { recursive: true });
for (const file of ['index.html', 'matt.jpg', 'work.png', 'chat.png', 'sign.webp', 'studio.webp', 'letter.webp']) {
  await copyFile('portfolio/' + file, output + '/' + file);
}
