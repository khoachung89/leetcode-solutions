const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3720, Lexicographically Smallest Permutation Greater Than Target. The answer copies target for as long as possible, then goes one letter higher, then lists the leftovers in order. Spell the longest prefix you can, and back up until a larger letter is at hand. Viewers play, pause, step or scrub, switch language, change speed and try random letters and targets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["dabcab", "bcddaa"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abc", "bba"] },
    ex1: { name: ["Không thể lớn hơn", "Nothing larger exists"], input: ["baba", "bbaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(n, () => "abcd"[r(0, 3)]).join(""), arr(n, () => "abcd"[r(0, 3)]).join("")];
  },
  code: [
    ["kho = số lần mỗi chữ trong s", "stock = letter counts of s"],
    ["p = độ dài đoạn đầu dài nhất của target ghép được từ kho;   lấy các chữ đó ra", "p = length of the longest prefix of target the stock can spell;   take those letters out"],
    ["với i = min(p, n − 1) → 0:", "for i = min(p, n − 1) → 0:"],
    ["    nếu i < p:   trả target[i] lại kho", "    if i < p:   put target[i] back"],
    ["    nếu kho có chữ > target[i],  gọi c là chữ nhỏ nhất như vậy:", "    if the stock has a letter > target[i],  let c be the smallest such:"],
    ["        return target[0..i−1] + c + phần còn lại xếp tăng dần", "        return target[0..i−1] + c + the rest in increasing order"],
    ["return \"\"", "return \"\""],
  ],

  record([s, t]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, C = Array(26).fill(0), id = (c) => c.charCodeAt(0) - 97, ch = (i) => String.fromCharCode(97 + i), st = () => C.map((k, i) => ch(i).repeat(k)).join(""); for (const c of s) C[id(c)]++; const s0 = st(), F = []; let p = 0; while (p < n && C[id(t[p])]) { C[id(t[p])]--; p++; if (F.length < 9) F.push([p, st()]); } const kp = st(), B = []; let answer = "", hit = -1, hc = ""; for (let i = Math.min(p, n - 1); i >= 0; i--) { const bk = i < p; if (bk) C[id(t[i])]++; const k = st(); let c = id(t[i]) + 1; while (c < 26 && !C[c]) c++; const ok = c < 26; if (B.length < 12) B.push({ i, bk, k, ok, c: ok ? ch(c) : "" }); if (ok) { C[c]--; answer = t.slice(0, i) + ch(c) + st(); hit = i; hc = ch(c); break; } } const cut = (x) => (x.length > 14 ? x.slice(0, 14) + "…" : x), so = [...s].sort().join("");
    push(0, ["Xếp lại s để lớn hơn target", "Rearrange s to exceed target"], ["Phải <b>lớn hơn hẳn</b>, và là chuỗi <b>nhỏ nhất</b> trong số đó.", "It must be <b>strictly larger</b>, and <b>the smallest</b> such string."], { sk: s0 });
    push(0, answer ? [`Đáp án: ${cut(answer)}`, `Answer: ${cut(answer)}`] : ["Không có: chuỗi rỗng", "None: the empty string"], answer ? [`Giống target ${hit} chữ đầu, rồi <b>${hc} > ${t[hit]}</b>.`, `It shares ${hit} letter${es(hit)} with target, then <b>${hc} > ${t[hit]}</b>.`] : ["Mọi cách xếp đều không lớn hơn target.", "No arrangement exceeds target."], answer ? { x: answer, k: hit } : { sk: s0 });
    push(1, ["Thử mọi cách xếp?", "Try every arrangement?"], ["Có tới <b>300!</b> cách.", "There can be <b>300!</b> of them."], { sk: s0 });
    push(1, ["Đổi chữ đầu tiên cho lớn hơn là xong?", "Just make the first letter larger?"], ["Lớn hơn thật, nhưng <b>quá lớn</b>. Càng giống target lâu thì chuỗi càng nhỏ.", "It is larger, but <b>too large</b>. The longer it follows target, the smaller it is."], { sk: s0 });
    push(2, ["Kho chữ của s", "The stock of letters"], ["Đáp án = <b>đoạn đầu của target</b> + một chữ lớn hơn + phần còn lại tăng dần.", "Answer = <b>a prefix of target</b> + one larger letter + the rest in order."], { x: "", k: 0, sk: s0, lines: [0] });
    F.forEach(([q, k]) => push(2, [`Ghép chữ ${t[q - 1]}`, `Spell ${t[q - 1]}`], [`Kho có ${t[q - 1]}: lấy ra. Đã giống target <b>${q}</b> chữ.`, `The stock has ${t[q - 1]}: take it. <b>${q}</b> letter${es(q)} match target.`], { x: t.slice(0, q), k: q, sk: k, lines: [1] }));
    if (p < n) push(2, [`Hết chữ ${t[p]}`, `No ${t[p]} left`], [`Không ghép tiếp được. Giống target nhiều nhất <b>${p}</b> chữ.`, `We cannot go on. At most <b>${p}</b> letter${es(p)} can match target.`], { x: t.slice(0, p), k: p, sk: kp, at: p, bad: true, lines: [1] }); else push(2, ["Ghép được cả target", "All of target is spelled"], ["Nhưng bằng thì chưa <b>lớn hơn</b>. Phải lùi lại.", "But equal is not <b>larger</b>. We must back up."], { x: t, k: n, sk: kp, lines: [1] });
    B.forEach((q) => push(2, q.ok ? [`Vị trí ${q.i}: đặt ${q.c} > ${t[q.i]}`, `Place ${q.i}: put ${q.c} > ${t[q.i]}`] : [`Vị trí ${q.i}: không có chữ nào > ${t[q.i]}`, `Place ${q.i}: nothing above ${t[q.i]}`], q.ok ? [`${q.bk ? `Trả ${t[q.i]} lại kho. ` : ""}Chữ <b>nhỏ nhất</b> lớn hơn ${t[q.i]} là <b>${q.c}</b>.`, `${q.bk ? `Put ${t[q.i]} back. ` : ""}The <b>smallest</b> letter above ${t[q.i]} is <b>${q.c}</b>.`] : [`${q.bk ? `Trả ${t[q.i]} lại kho. ` : ""}<b>Lùi thêm một chữ</b>.`, `${q.bk ? `Put ${t[q.i]} back. ` : ""}<b>Back up one more</b>.`], { x: t.slice(0, q.i) + q.c, k: q.i, sk: q.ok ? q.k.replace(q.c, "") : q.k, at: q.i, bad: !q.ok, lines: q.ok ? [2, 3, 4] : [2, 3] }));
    if (answer) push(2, ["Phần còn lại xếp tăng dần", "The rest in increasing order"], [`Đã lớn hơn target rồi, phần sau <b>càng nhỏ càng tốt</b>.`, "It already exceeds target, so the tail should be <b>as small as possible</b>."], { x: answer, k: hit, lines: [5] }); else push(2, ["Lùi hết mà vẫn không được", "Backed up all the way"], ["Trả về <b>chuỗi rỗng</b>.", "Return <b>the empty string</b>."], { x: "", k: 0, sk: s0, lines: [6] });
    end([answer ? `<b>${cut(answer)}</b>` : "Chuỗi rỗng <b>\"\"</b>.", answer ? `<b>${cut(answer)}</b>` : "The empty string <b>\"\"</b>."], ["Mỗi vị trí xét tối đa 26 chữ: <b>O(26 · n)</b>.", "At most 26 letters per place: <b>O(26 · n)</b>."], ["Nhỏ nhất mà lớn hơn? <b>Giống càng lâu càng tốt</b>, rồi nhích lên một chút.", "Smallest that is larger? <b>Follow as long as possible</b>, then step up slightly."], answer ? { x: answer, k: hit, lines: [5] } : { x: "", k: 0, sk: s0, lines: [6] });
    return { answer, steps, s, t, n };
  },

  draw(st, g, { s, t, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(42, (W - 84) / n), x0 = 76 + (W - 84 - c * n) / 2, X = (i) => x0 + (i + 0.5) * c; const row = (k, str, words, f) => { const yy = y + 20; g.text("h" + k, 36, yy, words, { size: 13, bold: true }); for (let i = 0; i < n; i++) g.box(k + i, X(i), yy, c - 4, 34, { t: str[i] || "", size: Math.min(18, c * 0.6), bold: true, r: 6, ...look(f(i)) }); y += 42; };
    row("t", t, ["target", "target"], (i) => (i === st.at ? "g3!" : "g3")); if (st.x != null) row("x", st.x, ["ghép", "built"], (i) => (i === st.at && st.bad ? "red~" : i >= st.x.length ? "~" : i < st.k ? "g0" : i === st.k ? "g2#" : "g2"));
    if (st.sk != null) { note("kn", st.sk ? ["kho chữ còn lại", "letters left in stock"] : ["kho đã hết", "the stock is empty"], { size: 13 }); if (st.sk) chips("k", [...st.sk], (v) => (st.at != null && v > t[st.at] ? "g2!" : "g1"), { size: 16, min: 34 }); } if (st.done) ans(answer ? `"${answer.length > 14 ? answer.slice(0, 14) + "…" : answer}"` : '""');
    g.text("floor", 0, y, "");
  },
};
