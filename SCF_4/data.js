/* ═══════════════════════════════════════════════
   SCHEMEFIND — Combined Data Entry Point
   Loads TN schemes (from tn_data.js) and PY schemes (from py_data.js)
   ALL_SCHEMES is the master array used by script.js
   State filtering happens in the matchSchemes() and initBrowsePage() functions
═══════════════════════════════════════════════ */

// ── TN SCHEMES (405 entries, no state tag = TN by default) ──
// These are defined in tn_data.js as ALL_SCHEMES
// We tag them with state:'TN' here
// (tn_data.js is loaded before this file, so ALL_SCHEMES is already defined)

if (typeof ALL_SCHEMES !== 'undefined') {
  ALL_SCHEMES.forEach(s => {
    if (!s.state) s.state = 'TN';
  });
}

// ── PY SCHEMES (150+ entries, defined in py_data.js) ──
// Merge into the master ALL_SCHEMES array
if (typeof ALL_SCHEMES_PY_RAW !== 'undefined') {
  ALL_SCHEMES.push(...ALL_SCHEMES_PY_RAW);
}
