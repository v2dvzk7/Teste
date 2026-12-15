// Tag de cor animada: <Goat:RGB,RGB>  ou  <Goat:RRGGBB,RRGGBB>
// Aceita 3 ou 6 digitos hex (com ou sem '#'). O gradiente se move para o lado
// (animacao feita no cliente/APK) e vale ate a proxima tag de cor ou fim do texto.
const HEX = "#?[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?";
const GOAT_TAG_SRC = `<Goat:${HEX},${HEX}>`;
const GOAT_TAG_RE = new RegExp(`^${GOAT_TAG_SRC}`, "i");
const GOAT_TAG_ANY_RE = new RegExp(GOAT_TAG_SRC, "gi");

function expandHex(h) {
  h = h.replace("#", "").toUpperCase();
  return h.length === 3 ? h[0] + h[0] + h[1] + h[1] + h[2] + h[2] : h;
}

// "<Goat:f00,#00F>" -> { c1: "FF0000", c2: "0000FF", tag: "<Goat:FF0000,0000FF>" } ou null
function parseGoatTag(str) {
  const m = /^<Goat:(#?[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?),(#?[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?)>/i.exec(str || "");
  if (!m) return null;
  const c1 = expandHex(m[1]), c2 = expandHex(m[2]);
  return { c1, c2, tag: `<Goat:${c1},${c2}>`, length: m[0].length };
}

// remove todas as tags Goat do texto (para comparar/validar nome visivel)
function stripGoatTags(str) {
  return (str || "").replace(GOAT_TAG_ANY_RE, "");
}

module.exports = { GOAT_TAG_SRC, GOAT_TAG_RE, GOAT_TAG_ANY_RE, parseGoatTag, stripGoatTags, expandHex };
