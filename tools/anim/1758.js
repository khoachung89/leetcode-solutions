const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1758, Minimum Changes To Make Alternating Binary String. An alternating string is fixed by its first character, so there are only two targets, 0101… and 1010…. Count the mismatches with one of them; the other one mismatches everywhere else. Viewers play, pause, step or scrub, switch language, change speed and try random binary strings of 4 to 9 characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["011010"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["0100"] },
    ex1: { name: ["Đã xen kẽ sẵn", "Already alternating"], input: ["1010101"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => String(r(0, 1))).join("")];
  },
  code: [
    ["diff = 0          # sai so với 0101…", "diff = 0          # mismatches with 0101…"],
    "for i, ch in enumerate(s):",
    "    if int(ch) != i % 2:",
    "        diff += 1",
    "return min(diff, len(s) - diff)",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, bad = [...s].map((c, i) => +c !== i % 2), d = bad.filter(Boolean).length, answer = Math.min(d, n - d);
    let a = 0, b = 0, prev = s[0], greedy = 0; const fixed = [s[0]]; for (let i = 0; i < n; i++) { if (s[i] !== "01"[i % 2]) a++; if (s[i] !== "10"[i % 2]) b++; if (i) { let c = s[i]; if (c === prev) { c = c === "0" ? "1" : "0"; greedy++; } fixed.push(c); prev = c; } }
    if (Math.min(a, b) !== answer) throw new Error("two counts differ");
    const p = (k) => Array.from({ length: Math.min(n, 9) }, (_, i) => (i + k) % 2).join(""), win = d <= n - d ? 0 : 1;
    push(0, ["Lật ít nhất để 0 và 1 xen kẽ", "Fewest flips to make 0 and 1 alternate"], ["Mỗi thao tác đổi một ký tự. Cuối cùng không có hai ký tự <b>kề nhau giống nhau</b>.", "One operation flips one character. In the end no two <b>neighbours are equal</b>."], {});
    push(0, answer ? [`Đáp án: ${num(answer)} lần lật`, `The answer: ${numE(answer)} flip${es(answer)}`] : ["Đáp án: 0, không phải lật", "The answer: 0, nothing to flip"], answer ? [`Lật các ô màu cam để được ${p(win)}${n > 9 ? "…" : ""}.`, `Flip the orange cells to get ${p(win)}${n > 9 ? "…" : ""}.`] : ["Chuỗi đã xen kẽ sẵn.", "The string alternates already."], { flip: win, w: [win] });
    push(1, ["Sửa dần từ trái sang?", "Repair from left to right?"], greedy > answer ? [`Gặp cặp giống nhau thì lật ký tự sau: tốn <b>${num(greedy)}</b> lần, vì cách này <b>luôn giữ ký tự đầu</b>.`, `Flipping the later one of each equal pair costs <b>${numE(greedy)}</b> flips, because it <b>always keeps the first character</b>.`] : ["Ở đây vừa đủ, nhưng cách này <b>luôn giữ ký tự đầu</b>. Có lúc đổi ký tự đầu lại rẻ hơn, như 011010.", "It is fine here, but it <b>always keeps the first character</b>. Sometimes changing it is cheaper, as in 011010."], { fixed: 1 });
    push(1, ["Chỉ có hai chuỗi xen kẽ", "Only two strings alternate"], ["Chọn ký tự đầu là mọi ký tự sau <b>bị ép theo</b>. Vậy chỉ cần so với hai mẫu.", "Once the first character is chosen, the rest is <b>forced</b>. So compare with just two patterns."], { w: [0, 1] });
    push(2, ["So với mẫu 0101…", "Compare with 0101…"], ["Mẫu có chữ số <b>i % 2</b> ở vị trí i. Đếm những chỗ khác.", "The pattern has the digit <b>i % 2</b> at position i. Count the places that differ."], { w: [0], k: 0, d: 0, lines: [0] });
    let c = 0;
    for (let i = 0; i < n; i++) { if (bad[i]) c++; push(2, bad[i] ? [`Vị trí ${i}: ${s[i]} khác ${i % 2}, sai ${c}`, `Position ${i}: ${s[i]} is not ${i % 2}, ${c} wrong`] : [`Vị trí ${i}: ${s[i]} đúng mẫu`, `Position ${i}: ${s[i]} fits`], bad[i] ? ["Muốn theo mẫu này thì phải lật ô này.", "To follow this pattern, this cell must be flipped."] : [`Không phải lật. Vẫn ${c} chỗ sai.`, `No flip here. Still ${c} wrong.`], { w: [0], i, k: i + 1, d: c, lines: bad[i] ? [1, 2, 3] : [1, 2] }); }
    push(2, [`Mẫu 1010… sai ${num(n)} − ${num(d)} = ${num(n - d)}`, `1010… is wrong in ${numE(n)} − ${numE(d)} = ${numE(n - d)}`], ["Hai mẫu trái ngược nhau, nên chỗ nào sai với mẫu này thì <b>đúng với mẫu kia</b>. Không phải đếm lại.", "The patterns are opposites, so a place wrong for one is <b>right for the other</b>. No second count."], { w: [0, 1], k: n, d, both: 1, lines: [4] });
    end([`Nhỏ hơn trong ${num(d)} và ${num(n - d)}: <b>${num(answer)}</b>.`, `The smaller of ${numE(d)} and ${numE(n - d)}: <b>${numE(answer)}</b>.`], ["Một lượt đếm, một biến: <b>O(n)</b>, bộ nhớ O(1).", "One pass and one counter: <b>O(n)</b>, O(1) memory."], ["Đích đến chỉ có <b>vài dạng</b>? Liệt kê hết rồi đếm chỗ lệch, đừng sửa dần từng bước.", "Are there only <b>a few possible targets</b>? List them and count mismatches instead of repairing step by step."], { w: [0, 1], k: n, d, both: 1, win, lines: [4] });
    return { answer, steps, s, n, d, fixed };
  },

  draw(st, g, { s, n, d, fixed, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const L = [...s], alt = (k) => L.map((_, i) => String((i + k) % 2)), O = { max: 46, h: 34 };
    note("sn", ["chuỗi s", "string s"], { size: 13.5, bold: true, c: "g0" });
    cells("s", L, (v, i) => (st.flip !== undefined && v !== alt(st.flip)[i] ? "g1#" : i === st.i ? "g1!" : "g0"), O);
    if (st.fixed) { note("fn", ["sau khi sửa từ trái (đỏ: đã lật)", "repaired from the left (red: flipped)"], { size: 13.5, bold: true, c: "red" }); cells("f", fixed, (v, i) => (v !== s[i] ? "red#" : "line"), { ...O, idx: false }); }
    for (const k of [0, 1]) { if (!(st.w || []).includes(k)) continue; const cnt = k ? n - d : d, know = st.both || (st.k !== undefined && !k), v0 = st.both ? cnt : st.d; note("pn" + k, know ? [`mẫu ${k ? "1010…" : "0101…"}: ${v0} chỗ sai`, `pattern ${k ? "1010…" : "0101…"}: ${v0} wrong`] : [`mẫu ${k ? "1010…" : "0101…"}`, `pattern ${k ? "1010…" : "0101…"}`], { size: 13.5, bold: true, c: st.win === k ? "g2" : "ink" }); cells("p" + k + "_", alt(k), (v, i) => (st.flip !== undefined ? "g2" : st.k === undefined || i >= st.k ? "g3" : v !== s[i] ? "red#" : "g2"), { ...O, idx: false }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
