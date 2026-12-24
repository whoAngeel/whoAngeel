/** Public CV (source: RenderCV YAML, outside this repo). Lives in /public/cv. */
export const CV_FILENAME = "Angel_Zorrilla_CV.pdf";

const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const CV_PATH = `${base}cv/${CV_FILENAME}`;
