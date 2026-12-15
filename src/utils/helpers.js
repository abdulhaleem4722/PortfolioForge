export const splitTech = (tech = '') =>
  tech.split(',').map((t) => t.trim()).filter(Boolean)

export const getLinks = (social) =>
  Object.entries(social).filter(([, url]) => url)