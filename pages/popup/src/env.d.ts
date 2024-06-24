/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_WORKING_URL: string;
  readonly VITE_API_ERROR_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "*.png";
declare module "*.svg";
declare module "*.jpeg";
declare module "*.jpg";