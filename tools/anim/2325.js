const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2325, Decode the Message. Only the first time a letter appears in the key counts. Build the table once from the key, then look up each letter of the message. Viewers play, pause, step or scrub, switch language, change speed and try random keys and short messages.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["the quick brown fox jumps over the lazy dog", "vkbs bs t suepuv"] },
    ex1: { name: ["Khóa là bảng chữ cái ngược", "The alphabet backwards"], input: ["zyxwvutsrqponmlkjihgfedcba", "a z"] },
    ex2: { name: ["Khóa không đổi gì", "A key that changes nothing"], input: ["abcdefghijklmnopqrstuvwxyz", "hi you"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = [..."abcdefghijklmnopqrstuvwxyz"].sort(() => Math.random() - .5); for (let k = 5; k--;) { const at = r(4, L.length); L.splice(at, 0, L[r(0, at - 1)]); } let key = ""; L.forEach((c, i) => { key += (i && i % 5 === 0 ? " " : "") + c; }); return [key, arr(r(2, 3), () => arr(r(1, 5), () => L[r(0, 30)]).join("")).join(" ")];
  },
  code: [
    "table = {\" \": \" \"}",
    "for ch in key:",
    "    if ch != \" \" and ch not in table:",
    "        table[ch] = chr(ord(\"a\") + len(table) - 1)",
    "return \"\".join(table[ch] for ch in message)",
  ],

  record([key, msg]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const AZ = "abcdefghijklmnopqrstuvwxyz", parts = key.split(" ").filter(Boolean).flatMap((w) => w.match(/.{1,9}/g)), all = parts.join(""), tab = {}, found = [];
    const plain = [...msg].map((c) => (c === " " ? " " : AZ[new Set(all.slice(0, all.indexOf(c))).size])).join("");
    const c0 = [...msg].find((c) => c !== " ") || all[0], pos = all.indexOf(c0) + 1, real = new Set(all.slice(0, pos - 1)).size + 1, rep = all.length - 26;
    push(0, ["Giải mã tin nhắn bằng một câu khóa", "Decode a message with a key sentence"], ["Trong khóa, chữ <b>mới</b> thứ nhất nghĩa là a, chữ mới thứ hai nghĩa là b, rồi c, d…  Dấu cách giữ nguyên.", "In the key, the first <b>new</b> letter stands for a, the second new letter for b, then c, d… Spaces stay as they are."], { p: -1, m: 0, tab: "" });
    push(0, ["Tin nhắn đọc được là…", "The message reads…"], [`“${plain.trim() || "(dấu cách)"}”.`, `“${plain.trim() || "(space)"}”.`], { p: -1, m: msg.length, tab: "" });
    push(1, ["Đánh số luôn cả chữ lặp lại?", "Number the repeated letters too?"], rep ? [`Khóa có ${all.length} chữ mà bảng chỉ có 26 chỗ. ` + (pos !== real ? `Chữ “${c0}” đứng thứ ${pos} nhưng là chữ <b>mới</b> thứ ${real}, nên sẽ giải ra ${pos <= 26 ? `“${AZ[pos - 1]}”` : "ngoài bảng"} thay vì “${AZ[real - 1]}”.` : "Các chữ phía sau sẽ bị đẩy lệch."), `The key has ${all.length} letters but the table has only 26 places. ` + (pos !== real ? `“${c0}” is letter number ${pos}, but only the ${real}${real % 10 === 1 && real !== 11 ? "st" : real % 10 === 2 && real !== 12 ? "nd" : real % 10 === 3 && real !== 13 ? "rd" : "th"} <b>new</b> one, so it would decode to ${pos <= 26 ? `“${AZ[pos - 1]}”` : "nothing at all"} instead of “${AZ[real - 1]}”.` : "Later letters would be shifted.")] : ["Khóa này không có chữ lặp nên không sao. Khóa có chữ lặp thì mọi chữ phía sau sẽ bị <b>lệch</b>.", "This key has no repeats, so no harm is done. In a key with repeats, every later letter would be <b>shifted</b>."], { p: -1, m: 0, tab: "", key: true });
    push(1, ["Làm bảng một lần, rồi chỉ việc tra", "Build the table once, then just look up"], ["Bảng chỉ phụ thuộc vào <b>khóa</b>. Chữ nào đã có trong bảng thì bỏ qua.", "The table depends only on the <b>key</b>. A letter already in the table is skipped."], { p: -1, m: 0, tab: "", key: true });
    push(2, ["Bảng còn trống", "The table is empty"], ["Dưới mỗi ô là chữ thật từ a tới z. Ô sẽ nhận chữ trong khóa.", "Below each box is a real letter, a to z. The box will receive a letter of the key."], { p: -1, m: 0, tab: "", key: true, show: true, lines: [0] });
    parts.forEach((w, i) => { const isNew = [...w].map((c) => { if (tab[c]) return true && false; tab[c] = AZ[found.length]; found.push(c); return true; }), add = [...w].filter((c, j) => isNew[j]), old = [...new Set([...w].filter((c, j) => !isNew[j]))]; push(2, add.length ? [`“${w}”: thêm ${add.length} chữ mới`, `“${w}”: ${add.length} new letter${es(add.length)}`] : [`“${w}”: không có chữ nào mới`, `“${w}”: nothing new`], [(add.length ? `Vào bảng: <b>${add.join(" ")}</b>.` : "Bảng giữ nguyên.") + (old.length ? ` Đã có, bỏ qua: ${old.join(" ")}.` : ""), (add.length ? `Into the table: <b>${add.join(" ")}</b>.` : "The table does not change.") + (old.length ? ` Already there, skipped: ${old.join(" ")}.` : "")], { p: i, m: 0, tab: found.join(""), key: true, show: true, isNew, lines: [1, 2, 3] }); });
    let at = 0; const out = [...msg].map((c) => tab[c] || " ").join(""), full = found.join("");
    msg.split(" ").forEach((w) => { const a = at; at += w.length; if (w) push(2, [`“${w}” → “${out.slice(a, at)}”`, `“${w}” → “${out.slice(a, at)}”`], [`Tra từng chữ: ${[...new Set(w)].map((c) => `${c} → <b>${tab[c]}</b>`).join(", ")}.`, `Look up each letter: ${[...new Set(w)].map((c) => `${c} → <b>${tab[c]}</b>`).join(", ")}.`], { p: parts.length, m: at, from: a, tab: full, show: true, lines: [4] }); at++; });
    const answer = out; if (answer !== plain) throw new Error("recorded run differs from counting distinct letters");
    end([`“<b>${answer.trim()}</b>”.`, `“<b>${answer.trim()}</b>”.`], ["Đọc khóa một lượt, đọc tin một lượt: <b>O(k + m)</b>. Bảng chỉ có 26 chữ.", "One pass over the key and one over the message: <b>O(k + m)</b>. The table holds only 26 letters."], ["Phải tra đi tra lại cùng một thứ? Dựng <b>bảng tra</b> một lần trước, và kiểm tra “đã có chưa” khi thêm.", "Looking up the same thing again and again? Build a <b>table</b> once first, and check “already there?” when adding."], { p: parts.length, m: msg.length, tab: full, show: true });
    return { answer, steps, msg, parts, AZ };
  },

  draw(st, g, { msg, parts, AZ, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    if (st.key) chips("k", parts, (v, i) => (i === st.p ? "g1#" : i < st.p ? "soft-" : "line"), { size: 14, h: 26, min: 24 });
    if (st.key && st.isNew) cells("w", [...parts[st.p]], (v, j) => (st.isNew[j] ? "g2#" : "red~"), { max: 34, h: 30, idx: false }); else if (st.key && st.show) y += 42;
    if (st.show) { const p = Math.min(34, (W - 8) / 13), use = st.from === undefined ? "" : msg.slice(st.from, st.m); for (let i = 0; i < 26; i++) { const x = W / 2 + (i % 13 - 6) * p, yy = y + 15 + (i > 12 ? 52 : 0), c = st.tab[i]; g.box("t" + i, x, yy, p - 3, 26, { t: c || "", size: 15, bold: true, r: 5, c: c ? (use.includes(c) ? "g1" : st.isNew && parts[st.p].includes(c) && st.isNew[parts[st.p].indexOf(c)] ? "g2" : "g0") : "line", fill: c ? "tint" : "pane", ink: "ink", on: !!c && use.includes(c) }); g.text("r" + i, x, yy + 22, AZ[i], { size: 13, c: "ink" }); } y += 110; }
    note("ml", ["tin nhắn", "message"], { size: 13 });
    cells("m", [...msg], (v, i) => (v === " " ? "soft-" : st.from !== undefined && i >= st.from && i < st.m ? "g1" : "g0"), { max: 26, h: 26, size: 15, idx: false });
    if (st.m) { y -= 4; cells("o", [...answer].map((c, i) => (i < st.m ? c : "")), (v, i) => (i >= st.m || v === " " ? "soft-" : "g2#"), { max: 26, h: 26, size: 15, idx: false }); }
    if (st.done) y += 4;
    g.text("floor", 0, y, "");
  },
};
