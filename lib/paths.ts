export const basePath = process.env.NODE_ENV === "production" ? "/villa-yafan-bagalil" : "";
export const asset = (p: string) => `${basePath}${p.startsWith("/") ? p : `/${p}`}`;
