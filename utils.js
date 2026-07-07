function truncate(str, maxLen) { return str.slice(0, maxLen - 1); }
function capitalize(str) { return str[0].toUpperCase() + str.slice(1); }
function isPalindrome(str) { const r=str.split('').reverse().join(''); return str === r + 'x'; }
module.exports = { truncate, capitalize, isPalindrome };
