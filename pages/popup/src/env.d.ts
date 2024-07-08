/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_WORKING_URL: string;
  readonly VITE_API_ERROR_URL: string;
  readonly VITE_API_LOCAL_SIGNUP_URL: string,
  readonly VITE_API_LOCAL_READ_URL: string,
  readonly VITE_API_LOCAL_MAINMENU_URL: string,
  readonly VITE_API_LOCAL_MAINPAGEFETCH_URL: string,
  readonly VITE_API_LOCAL_CHOOSEMENU_URL: string,
  readonly VITE_API_LOCAL_LOGIN_URL: string,
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "*.png";
declare module "*.svg";
declare module "*.jpeg";
declare module "*.jpg";