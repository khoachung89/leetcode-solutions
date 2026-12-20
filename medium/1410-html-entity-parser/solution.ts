const ENTITIES: Array<[string, string]> = [
  ["&quot;", '"'],
  ["&apos;", "'"],
  ["&amp;", "&"],
  ["&gt;", ">"],
  ["&lt;", "<"],
  ["&frasl;", "/"],
];

export function entityParser(text: string): string {
  const out: string[] = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] === "&") {
      let matched = false;
      for (const [entity, ch] of ENTITIES) {
        if (text.startsWith(entity, i)) {
          out.push(ch);
          i += entity.length;
          matched = true;
          break;
        }
      }
      if (!matched) {
        out.push("&");
        i++;
      }
    } else {
      out.push(text[i]);
      i++;
    }
  }
  return out.join("");
}
