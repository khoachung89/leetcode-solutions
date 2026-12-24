const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1096, Brace Expansion II. A recursive parser reads commas as unions and neighbours as products, and the set of words of every group is built from the inside out. Viewers play, pause, step or scrub, switch language, change speed and try random expressions. It reads like a recursive descent parser visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["{a,b}{c,{d,e}}"] },
    twice: { name: ["Từ bị trùng", "Repeated words"], input: ["{a,ab}{b,bb}"] },
    nested: { name: ["Ghép trong ngoặc", "Product in braces"], input: ["{{a,z},a{b,c}}"] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), L = () => "abcxyz"[R(6)], group = (d) => "{" + Array.from({ length: 2 + (R(3) ? 0 : 1) }, () => { const k = R(6); return k < 3 ? L() : k < 4 ? L() + L() : d ? (R(2) ? L() : "") + group(d - 1) : L(); }).join(",") + "}";
    for (;;) { const k = R(3), e = k === 0 ? group(1) + group(0) : k === 1 ? L() + group(1) : group(1) + L(); if (e.length <= 14) return [e]; }
  },
  code: [
    "def parse_union():",
    "    result = set()",
    "    while True:",
    "        result |= parse_concat()",
    "        if next is ',': skip it",
    "        else: return result",
    "def parse_concat():",
    "    result = {''}",
    "    while next is a letter or '{':",
    ["        part = {chữ cái} hoặc parse_union() trong ngoặc", "        part = {letter} or parse_union() inside braces"],
    "        result = {x + y for x in result for y in part}",
    "    return result",
    "return sorted(parse_union())",
  ],

  record([e]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const done = []; let pos = 0;
    const union = () => { const items = [concat()]; while (e[pos] === ",") { pos++; items.push(concat()); } return items; };
    const concat = () => { const parts = [], from = pos; while (pos < e.length && e[pos] !== "," && e[pos] !== "}") { if (e[pos] === "{") { const l = pos++; const kids = union(); pos++; const node = { kind: "or", l, r: pos - 1, kids, words: [...new Set(kids.flatMap((k) => k.words))].sort(), level: 1 + Math.max(...kids.map((k) => k.level)) }; node.id = done.push(node) - 1; parts.push(node); } else { parts.push({ kind: "ch", l: pos, r: pos, words: [e[pos]], level: 0 }); pos++; } }
      if (parts.length === 1) return parts[0]; let words = [""]; for (const p of parts) words = [...new Set(words.flatMap((x) => p.words.map((y) => x + y)))]; const node = { kind: "and", l: from, r: pos - 1, kids: parts, words: words.sort(), level: 1 + Math.max(...parts.map((p) => p.level)) }; node.id = done.push(node) - 1; return node; };
    const tops = union(), root = tops[0], answer = [...new Set(tops.flatMap((t) => t.words))].sort();
    let texts = [e], guard = 0; if (e.length <= 40) { const out = new Set(), seen = new Set(); while (texts.length && guard++ < 5000) { const x = texts.pop(); if (seen.has(x)) continue; seen.add(x); const r = x.indexOf("}"); if (r < 0) { out.add(x); continue; } const l = x.lastIndexOf("{", r); for (const w of x.slice(l + 1, r).split(",")) texts.push(x.slice(0, l) + w + x.slice(r + 1)); } if (guard < 5000 && [...out].sort().join() !== answer.join()) throw new Error("replacing inner braces gives " + [...out].sort()); }
    const show = (w, k = 8) => w.slice(0, k).join(", ") + (w.length > k ? ", …" : ""), all = { upto: done.length }, src = (n) => e.slice(n.l, n.r + 1);

    push(0, ["Một biểu thức có ngoặc nhọn", "An expression with braces"], [`<b>${e}</b> mô tả một tập các từ.`, `<b>${e}</b> describes a set of words.`], { upto: 0 });
    push(0, ["Hai cách ghép", "Two ways to combine"], ["Dấu phẩy nghĩa là <b>chọn một trong các phần</b>. Đứng sát nhau nghĩa là <b>nối lại</b>. Cần liệt kê mọi từ, xếp theo thứ tự, không trùng.", "A comma means <b>pick one of the parts</b>. Side by side means <b>glue together</b>. List every word, sorted and without repeats."], { upto: 0, marks: true });
    push(1, ["Cứ cắt ở dấu phẩy?", "Just split at the commas?"], ["Các dấu phẩy có thể thuộc <b>những cặp ngoặc khác nhau</b>. Cắt hết một lượt sẽ làm vỡ các nhóm lồng nhau.", "Commas may belong to <b>different pairs of braces</b>. Splitting at all of them breaks nested groups apart."], { upto: 0, commas: true });
    push(2, ["Hai hàm gọi nhau", "Two functions calling each other"], ["Giống phép cộng và nhân: <b>nối làm trước, dấu phẩy làm sau</b>. Gặp { thì gọi lại chính luật đó cho phần bên trong.", "Like plus and times: <b>gluing binds first, commas last</b>. At a {, apply the same rules to what is inside."], { upto: 0, marks: true, lines: [0, 3, 6, 9] });
    const cap = 14;
    done.slice(0, cap).forEach((n, k) => {
      const kids = n.kids.map((c) => c.words.length), pick = `{${show(n.words, 6)}}`, sum = kids.reduce((x, y) => x + y, 0), prod = kids.reduce((x, y) => x * y, 1), full = n.kind === "or" ? sum : prod, dup = full > n.words.length;
      if (n.kind === "or") push(2, [`Đóng ngoặc: gộp ${n.kids.length} phần`, `Brace closed: ${s(n.kids.length, "part", "parts")}`], [`Nhóm ${src(n)} lấy <b>tất cả từ của mọi phần</b>: ${show(n.words)}.${dup ? " Từ trùng chỉ giữ <b>một</b>." : ""}`, `Group ${src(n)} takes <b>every word of every part</b>: ${show(n.words)}.${dup ? " Repeats are kept <b>once</b>." : ""}`], { upto: k + 1, now: k, calc: [{ t: kids.join(" + ") + ` = ${sum}`, c: "g0" }, ...(dup ? [{ t: [`còn ${n.words.length}`, `${n.words.length} distinct`], c: "g2" }] : [])], lines: [3, 4, 5] });
      else push(2, [`Nối ${n.kids.length} phần đứng sát nhau`, `Glue ${n.kids.length} neighbours`], [`Mỗi từ của phần trước <b>ghép với mỗi từ</b> của phần sau: ${show(n.words)}.${dup ? " Từ trùng chỉ giữ <b>một</b>." : ""}`, `Every word of one part is <b>joined with every word</b> of the next: ${show(n.words)}.${dup ? " Repeats are kept <b>once</b>." : ""}`], { upto: k + 1, now: k, calc: [{ t: kids.join(" × ") + ` = ${prod}`, c: "g1" }, ...(dup ? [{ t: [`còn ${n.words.length}`, `${n.words.length} distinct`], c: "g2" }] : [])], lines: [10] });
    });
    if (done.length > cap) push(2, ["Các nhóm còn lại", "The remaining groups"], [`${done.length - cap} nhóm nữa làm <b>đúng như vậy</b>.`, `${s(done.length - cap, "more group is", "more groups are")} handled <b>the same way</b>.`], { ...all, lines: [3, 10] });
    push(3, [`Kết quả: ${answer.length} từ`, `Result: ${s(answer.length, "word", "words")}`], [`Xếp theo thứ tự: <b>${show(answer, 12)}</b>.`, `In sorted order: <b>${show(answer, 12)}</b>.`], { ...all, final: true, lines: [12] });
    push(3, ["Chi phí", "Cost"], ["Đọc biểu thức một lượt. Phần tốn nhất là <b>tạo ra các từ</b>, nên chi phí theo số từ và độ dài của chúng.", "The expression is read once. Most of the work is <b>building the words</b>, so the cost follows their number and length."], { ...all, final: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Biểu thức lồng nhau thì viết <b>mỗi luật một hàm</b>, cho chúng gọi nhau. Trả về <b>tập hợp</b> thì từ trùng tự mất.", "For nested expressions write <b>one function per rule</b> and let them call each other. Returning <b>sets</b> removes repeats."], { ...all, final: true });
    return { answer, steps, e, done, root };
  },

  draw(st, g, { e, done, root }) {
    const { W } = g, side = W > 640, cx = W / 2, n = e.length, w = Math.min(side ? 46 : 30, (W - 6) / n), X = (i) => cx + (i - (n - 1) / 2) * w, gap = side ? 58 : 56, Y = (l) => 30 + l * gap, deep = Math.max(1, ...done.map((d) => d.level));
    g.text("floor", 0, Y(deep) + 34, "");
    const now = st.now !== undefined ? done[st.now] : null, mid = (d) => (X(d.l) + X(d.r)) / 2;
    [...e].forEach((ch, i) => { const letter = /[a-z]/.test(ch), comma = ch === ",", inNow = now && i >= now.l && i <= now.r, c = comma && (st.marks || st.commas) ? "red" : letter ? "ink" : "g3"; g.box("e" + i, X(i), 30, w - 3, 38, { t: ch, size: Math.min(20, w * 0.7), bold: letter || (comma && !!(st.marks || st.commas)), c: inNow && letter ? "g3" : c, fill: inNow || (st.commas && comma) ? "tint" : "pane", on: st.commas && comma }); });
    done.slice(0, st.upto).forEach((d, k) => {
      const me = now === d, last = d === root, c = st.final && last ? "g2" : d.kind === "or" ? "g0" : "g1", y = Y(d.level), text = d.words.join(", "), span = (d.r - d.l + 1) * w - 6, need = text.length * 8 + 14, bw = last ? Math.max(span, Math.min(W - 10, need)) : span, fits = need <= bw;
      d.kids.forEach((q, j) => g.line(`k${k}_${j}`, mid(q), Y(q.level) + 19, Math.max(cx - (cx - mid(d)) - bw / 2 + 8, Math.min(mid(d) + bw / 2 - 8, mid(q))), y - 18, { c, w: me ? 3 : 1.5 }));
      g.box("d" + k, mid(d), y, bw, 36, { t: fits ? text : [`${d.words.length} từ`, `${d.words.length} words`], size: 16, bold: true, c, fill: st.final && last ? "solid" : "tint", on: me });
    });
  },
};
