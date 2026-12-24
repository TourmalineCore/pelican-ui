import path from "path";
import fs from "fs";

const assetsToCopy = [
  {
    src: `node_modules/@tourmalinecore/amir-map/dist/assets/images`,
    dest: `public/amir-map/images`,
  },
  {
    src: `node_modules/@tourmalinecore/amir-map/dist/assets/data`,
    dest: `public/amir-map/data`,
  },
  {
    src: `node_modules/@tourmalinecore/amir-map/dist/assets/tiles`,
    dest: `public/amir-map/tiles`,
  },
  {
    src: `node_modules/@tourmalinecore/amir-map/dist/assets/maplibre`,
    dest: `public/amir-map/maplibre`,
  }, 
  {
    src: `node_modules/@tourmalinecore/amir-map/dist/assets/fonts`,
    dest: `public/amir-map/fonts`,
  },
];

for (const {
  src, dest,
} of assetsToCopy) {
  const srcPath = path.resolve(src);
  const destPath = path.resolve(dest);

  if (fs.existsSync(srcPath)) {
    fs.rmSync(destPath, {
      recursive: true,
      force: true,
    });
    fs.cpSync(srcPath, destPath, {
      recursive: true,
    });
  } else {
    // eslint-disable-next-line no-console
    console.warn(`The package with the map has not been found. ${src}`);
  }
}
