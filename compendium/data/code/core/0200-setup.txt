/* Setup: the lesson library, the storage key, and small helpers for the page and dates */
const G = MathGen;
const KEY = '7thMathPrep.v1';
const APP_VERSION = '@@VERSION@@'; // the build puts in the number from VERSION in sw.js
const $ = s => document.querySelector(s);
const esc = s =>
  String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const dstr = (d = new Date()) =>
  d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const yday = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dstr(d);
};
const now = () => performance.now();
