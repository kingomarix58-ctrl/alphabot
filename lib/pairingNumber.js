'use strict';
/**
 * Turn whatever was put in PAIRING_NUMBER / OWNER_NUMBER into WhatsApp's digits-only international format.
 * Fixes the usual mistakes: "+234 703 477 7523" (spaces/plus), "07034777523" (local format),
 * "2340703..." (country code + the local leading 0) and "00234..." (international dial prefix).
 * Default country code is Nigeria (234); override with DEFAULT_COUNTRY_CODE.
 */
function normalizePairingNumber(raw, defaultCountryCode) {
  const cc = String(defaultCountryCode || '234').replace(/\D/g, '') || '234';
  const original = String(raw == null ? '' : raw);
  const stripped = original.replace(/[^0-9]/g, '');
  let digits = stripped;
  if (/^00\d{8,}$/.test(digits)) digits = digits.slice(2);                                      // 00234703... -> 234703...
  if (/^0\d{10}$/.test(digits)) digits = cc + digits.slice(1);                                  // 07034777523 -> 2347034777523
  else if (digits.startsWith(cc + '0') && digits.length === cc.length + 11) digits = cc + digits.slice(cc.length + 1); // 2340703... -> 234703...
  return { digits, changed: digits !== stripped, rawLength: original.length };
}

/** 2347034777523 -> 234********23 (safe to print in public logs) */
const maskNumber = (d) => (String(d).length > 6 ? String(d).slice(0, 3) + '*'.repeat(String(d).length - 5) + String(d).slice(-2) : '***');

module.exports = { normalizePairingNumber, maskNumber };
