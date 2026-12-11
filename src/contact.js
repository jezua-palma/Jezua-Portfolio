export const CONTACT_EMAIL = 'jezua.palma1011@gmail.com';
const publicEnv = import.meta.env || {};
const configuredAccessKey = publicEnv.VITE_WEB3FORMS_ACCESS_KEY?.trim();

export const WEB3FORMS_ACCESS_KEY = configuredAccessKey || 'cd652ffd-0752-434b-83aa-5057015bf8af';
export const HCAPTCHA_SITE_KEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';
