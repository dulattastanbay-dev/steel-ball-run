/**
 * Public-folder asset URL that survives being hosted under a sub-path
 * (GitHub Pages serves the site at /steel-ball-run/).
 */
export const asset = (file) => import.meta.env.BASE_URL + file;
