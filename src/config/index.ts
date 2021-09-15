export const DEV = import.meta.env.DEV;
export const debug = import.meta.env.DEV;
export const DEBUG = import.meta.env.DEV;
export const MODE = import.meta.env.MODE;
export const PROD = import.meta.env.PROD;
export const GIT_HASH = VITE_GIT_HASH;
export const GIT_DATE = VITE_GIT_DATE;
export const BUILD_DATE = VITE_BUILD_DATE;
export const APP_VERSION = VITE_APP_VERSION;

export default {
  DEV,
  debug,
  DEBUG,
  MODE,
  PROD,
  GIT_HASH,
  GIT_DATE,
  BUILD_DATE,
  APP_VERSION,
};
