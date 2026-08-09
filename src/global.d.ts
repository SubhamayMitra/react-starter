declare module "*.css";
declare module "*.module.css" {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module "*.module.scss" {
  const classes: Record<string, string>;
  export default classes;
}

declare module "*.scss";

declare namespace NodeJS {
  interface ProcessEnv {
    API_BASE_URL?: string;
  }
}
