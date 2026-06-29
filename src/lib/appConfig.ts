/** Central configuration for rental pricing and terms. Change MONTHLY_RENT to update all derived values across the site. */

export const MONTHLY_RENT = 4100;

export const SECURITY_DEPOSIT_MONTHS = 2;
export const SECURITY_DEPOSIT = MONTHLY_RENT * SECURITY_DEPOSIT_MONTHS;

export const LEASE_TERM_MONTHS = 12;
export const AVAILABLE_DATE = "July 10, 2026";
export const AVAILABLE_ISO = "2026-07-10";

export const PROPERTY_ADDRESS = "3203 172nd St SE, Bothell, WA 98012";
export const CONTACT_PHONE = "+14253657211";
export const CONTACT_PHONE_DISPLAY = "(425) 365-7211";
export const CONTACT_EMAIL = "deepakkamboj@gmail.com";

export const SITE_URL = "https://deepakkamboj.github.io/kamboj3203";

/** Human-readable pricing summary, e.g. "$4,350/mo · $8,700 deposit" */
export const RENT_SUMMARY = `$${MONTHLY_RENT.toLocaleString()}/mo · $${SECURITY_DEPOSIT.toLocaleString()} deposit`;
