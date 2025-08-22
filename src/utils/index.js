// src/utils/index.js
export const createPageUrl = (pageName) => {
  if (pageName === "Homepage") return "/";
  return `/${pageName.toLowerCase()}`;
};