/** دسترسی به راهنمای کارگاه: یه کد برای هر دوره، روی کوکی می‌مونه */
export const WORKSHOP_COOKIE = "w_access";
export const WORKSHOP_CODE = (process.env.WORKSHOP_CODE || "SARIR").trim().toUpperCase();
export const isValidCode = (v?: string | null) => !!v && v.trim().toUpperCase() === WORKSHOP_CODE;
