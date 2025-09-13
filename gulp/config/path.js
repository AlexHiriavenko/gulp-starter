// записываем в rootFolder имя папки проекта
import * as nodePath from 'path';
const rootFolder = nodePath.basename(nodePath.resolve());

// базовые папки БЕЗ './' — так корректнее для плагинов
const distFolder = 'dist';
const srcFolder  = 'src';
const rootHtml   = 'index.html';
const versionJson = 'gulp/version.json';

// объект со всеми путями
export const path = {
  dist: {
    images: `${distFolder}/img/`,
    files:  `${distFolder}/files/`,
    js:     `${distFolder}/js/`,
    fonts:  `${distFolder}/fonts/`,
    css:    `${distFolder}/css/`,
    html:   `./`,                // выкладка HTML в корень проекта
  },
  src: {
    // основной вход
    html:   `${srcFolder}/*.html`,
    scss:   `${srcFolder}/scss/styles.scss`,
    js:     `${srcFolder}/js/app.js`,

    // ассеты
    images: `${srcFolder}/img/**/*.{jpg,jpeg,png,gif,webp,ico}`, // расширил маску
    svg:    `${srcFolder}/img/**/*.svg`,                          // если отдельный поток для svg

    files:  `${srcFolder}/files/**/*.*`,
  },
  watch: {
    html:   `${srcFolder}/**/*.html`,
    scss:   `${srcFolder}/scss/**/*.scss`,
    js:     `${srcFolder}/js/**/*.js`,
    images: `${srcFolder}/img/**/*.{jpg,jpeg,png,gif,webp,svg,ico}`,
    files:  `${srcFolder}/files/**/*.*`,
    svg:    `${srcFolder}/img/**/*.svg`,
  },
  clean: distFolder,
  cleanHtml: rootHtml,
  distFolder,
  srcFolder,
  rootFolder,
  versionJson,
};