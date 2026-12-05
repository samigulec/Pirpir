// next-intl gebruikt @swc/core alleen voor `extract` (berichtextractie), die deze site niet gebruikt.
// De echte @swc/core-addon weigert te laden in de Cloudflare build-omgeving, daarom deze stub.
function unsupported() {
  throw new Error("@swc/core stub: next-intl message extraction is uitgeschakeld in dit project.");
}
module.exports = { transform: unsupported, transformSync: unsupported, parse: unsupported, parseSync: unsupported };
