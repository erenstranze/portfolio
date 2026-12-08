import { access } from "node:fs/promises";
import sharp from "sharp";

const conversions = [
  ["public/images/kozanova/kozanova-desktop.png", "public/images/kozanova/kozanova-desktop.webp", 1440],
  ["public/images/kozanova/kozanova-mobile.png", "public/images/kozanova/kozanova-mobile.webp", 780],
  ["public/images/kozanova/kozanova-properties.png", "public/images/kozanova/kozanova-properties.webp", 1440],
  ["public/images/portfolio-preview.png", "public/images/portfolio-preview.webp", 1440],
];

for (const [input, output, width] of conversions) {
  try {
    await access(input);
  } catch {
    console.log("skip missing", input);
    continue;
  }
  await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(output);
  console.log("optimized", output);
}

// Icons/favicons are generated separately from photos/favicon.png:
//   python3 scripts/icons.py
console.log("web images generated");
