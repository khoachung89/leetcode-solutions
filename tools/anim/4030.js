const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4030, Check ASCII Palindromic. Reading the whole bit string backwards reverses both the order of the bytes and the bits inside each byte, so compare the byte of s[i] with the reversed byte of s[n−1−i]. Viewers play, pause, step or scrub, switch language, change speed and try random words of 1 to 5 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["nfv"] },
    ex1: { name: ["Chữ đối xứng, bit thì không", "Letters mirror, bits do not"], input: ["abba"] },
    ex2: { name: ["Một chữ", "One letter"], input: ["f"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = { n: "v", v: "n", f: "f" }, h = arr(r(1, 2), () => "nvf"[r(0, 2)]), s = [...h, ...(Math.random() < .5 ? ["f"] : []), ...h.map((c) => m[c]).reverse()]; if (Math.random() < .4) s[r(0, s.length - 1)] = "abcdefghijklmnopqrstuvwxyz"[r(0, 25)]; return [s.join("")];
  },
  code: [
    "def reverse8(x):",
    "    return int(f\"{x:08b}\"[::-1], 2)",
    "",
    "i, j = 0, len(s) - 1",
    "while i <= j:",
    "    if ord(s[i]) != reverse8(ord(s[j])):",
    "        return False",
    "    i, j = i + 1, j - 1",
    "return True",
  ],

  record([s]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, B = [...s].map((c) => c.charCodeAt(0).toString(2).padStart(8, "0")), rev = (t) => [...t].reverse().join(""), all = B.join(""), S = []; let answer = true;
    for (let i = 0, j = n - 1; i <= j; i++, j--) { const ok = B[i] === rev(B[j]); S.push({ i, j, ok }); if (!ok) { answer = false; break; } }
    if ((all === rev(all)) !== answer) throw new Error("recorded run differs from checking the whole bit string");
    const pal = s === rev(s), T = n > 20 ? s.slice(0, 20) + "…" : s, sm = n <= 6;
    push(0, ["Đổi chữ thành bit, có đối xứng không?", "Turn letters into bits: a palindrome?"], ["Mỗi chữ thành mã ASCII <b>8 bit</b>, nối lại thành một chuỗi dài. Đọc xuôi và đọc ngược chuỗi bit có giống nhau không?", "Each letter becomes its <b>8-bit</b> ASCII code; join them into one long string. Does it read the same both ways?"], {});
    push(0, answer ? ["Có, đối xứng", "Yes, a palindrome"] : ["Không đối xứng", "Not a palindrome"], [`${8 * n} bit của "${T}" đọc ngược lại ${answer ? "<b>vẫn y như cũ</b>" : "<b>ra chuỗi khác</b>"}.`, `The ${8 * n} bits of "${T}" read backwards are ${answer ? "<b>just the same</b>" : "<b>different</b>"}.`], {});
    push(1, ["Cái bẫy: so các chữ cái", "The trap: compare the letters"], pal !== answer ? [`Chữ "${T}" ${pal ? "đối xứng" : "không đối xứng"}, nhưng chuỗi bit thì <b>${answer ? "có" : "không"}</b>. Đọc ngược làm lật cả <b>các bit bên trong mỗi chữ</b>.`, `The letters "${T}" ${pal ? "mirror" : "do not mirror"}, but the bits <b>${answer ? "do" : "do not"}</b>. Reading backwards also flips <b>the bits inside each letter</b>.`] : ["Ở ví dụ này so chữ cũng ra đúng, nhưng chỉ là may. Đọc ngược làm lật cả <b>các bit bên trong mỗi chữ</b>.", "Comparing letters happens to work here, but only by luck. Reading backwards also flips <b>the bits inside each letter</b>."], { bad: pal !== answer });
    push(1, ["Lật ngược làm hai việc", "Reversing does two things"], ["Đảo <b>thứ tự các chữ</b>, và đảo <b>bit trong từng chữ</b>. Vậy byte của s[i] phải bằng byte <b>lật ngược</b> của chữ đối diện.", "It reverses <b>the order of letters</b> and <b>the bits in each letter</b>. So the byte of s[i] must equal the <b>flipped</b> byte opposite."], {});
    S.slice(0, 8).forEach(({ i, j, ok }, k) => { const mid = i === j, d = [...B[i]].findIndex((c, q) => c !== rev(B[j])[q]); push(2, mid ? [`Chữ giữa "${s[i]}": so với chính nó`, `Middle letter "${s[i]}": against itself`] : [`Lấy "${s[i]}" ở đầu và "${s[j]}" ở cuối`, `Take "${s[i]}" in front, "${s[j]}" at the back`], mid ? [`Byte ${B[i]} phải tự đối xứng.`, `The byte ${B[i]} must mirror itself.`] : [`Hai byte: ${B[i]} và ${B[j]}. Khoan so, còn phải lật byte dưới.`, `Two bytes: ${B[i]} and ${B[j]}. Do not compare yet: flip the lower one first.`], { i, j, lines: k ? [4] : [3, 4] }); push(2, ok ? ["Lật byte dưới: khớp cả 8 bit", "Flip the lower byte: all 8 bits match"] : [`Lật byte dưới: lệch ở bit ${d}`, `Flip the lower byte: bit ${d} differs`], ok ? [i + 1 > j - 1 ? "Đã xét hết các cặp: trả về <b>True</b>." : "Hai con trỏ cùng tiến vào giữa.", i + 1 > j - 1 ? "Every pair is done: return <b>True</b>." : "Both pointers move towards the middle."] : ["Chỉ cần lệch một chỗ là trả về <b>False</b> ngay.", "One mismatch is enough: return <b>False</b> at once."], { i, j, flip: true, ok, lines: ok ? (i + 1 > j - 1 ? [0, 1, 4, 5, 7, 8] : [0, 1, 4, 5, 7]) : [0, 1, 4, 5, 6] }); });
    end([answer ? "<b>True</b>: mọi cặp byte là ảnh gương của nhau." : `<b>False</b>: "${s[S.at(-1).i]}" và "${s[S.at(-1).j]}" không phải ảnh gương của nhau.`, answer ? "<b>True</b>: every pair of bytes mirrors each other." : `<b>False</b>: "${s[S.at(-1).i]}" and "${s[S.at(-1).j]}" do not mirror each other.`], ["Mỗi chữ xét một lần, lật 8 bit: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Each letter once, flipping 8 bits: time <b>O(n)</b>, memory <b>O(1)</b>."], ["Lật một chuỗi ghép từ nhiều khối là <b>đảo thứ tự khối và lật từng khối</b>. Trong 26 chữ thường, chỉ f tự đối xứng, còn n và v là ảnh gương của nhau.", "Reversing a string of blocks <b>reverses their order and flips each block</b>. Of the 26 lowercase letters only f mirrors itself, while n and v mirror each other."], { fin: true, lines: [answer ? 8 : 6] });
    return { answer, steps, s, B, n, sm };
  },

  draw(st, g, { s, B, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const act = st.i !== undefined;
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const R = cells("s", [...s], (v, i) => (act ? (i === st.i || i === st.j ? "g1#" : i < st.i || i > st.j ? "g2" : "g0") : st.bad ? "red" : st.fin ? (answer ? "g2" : "red") : "g0"), { idx: false, max: 100, h: 34 }); y += 8; B.forEach((b, i) => g.text("bt" + i, R.X(i), y, b, { size: Math.min(15, (R.c - 5) / 8 * 1.8), bold: act && (i === st.i || i === st.j), c: act && (i === st.i || i === st.j) ? "g1" : "ink" })); y += 20; }
    if (act) { const c = Math.min(36, (W - 54) / 8), X = (k) => W / 2 + 20 + (k - 3.5) * c, y1 = y + 18, y2 = y + (st.flip ? 58 : 66), a = B[st.i], b = B[st.j], rb = [...b].reverse(), look2 = (k) => (st.flip ? (a[k] === rb[k] ? "g2" : "red") : "g0"); g.text("la", X(0) - c / 2 - 21, y1, s[st.i], { size: 18, bold: true, c: "g1" }); g.text("lb", X(0) - c / 2 - 21, y2, s[st.j] + (st.flip ? " ↔" : ""), { size: 18, bold: true, c: "g1" });
    for (let k = 0; k < 8; k++) { g.box("a" + k, X(k), y1, c - 4, 32, { t: a[k], size: 17, bold: true, r: 5, c: look2(k), fill: "tint", ink: "ink" }); const p = st.flip ? 7 - k : k; g.box("b" + k, X(p), y2, c - 4, 32, { t: b[k], size: 17, bold: true, r: 5, c: look2(p), fill: "tint", ink: "ink" }); } y += 90; note("f", st.flip ? [`${s[st.j]} ↔: byte dưới đã lật ngược`, `${s[st.j]} ↔: the lower byte is now flipped`] : ["byte dưới chưa lật", "the lower byte is not flipped yet"], { size: 13.5 }); }
    if (st.done) ans(answer ? "True" : "False");
    g.text("floor", 0, y, "");
  },
};
