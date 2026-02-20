export const navigate = (path: string) => {
  window.location.hash = path;
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

export const getCurrentPath = (): string => {
  return window.location.hash.slice(1) || '/';
};

export const setupRouter = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};
