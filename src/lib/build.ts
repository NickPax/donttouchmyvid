const now = new Date();
const pad = (n: number) => String(n).padStart(2, '0');

export const BUILD_ID = [
  now.getUTCFullYear(),
  pad(now.getUTCMonth() + 1),
  pad(now.getUTCDate()),
  pad(now.getUTCHours()) + pad(now.getUTCMinutes()),
].join('.');

export const BUILD_LABEL = `build ${BUILD_ID}`;
