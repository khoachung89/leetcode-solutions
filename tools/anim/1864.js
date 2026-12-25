const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1864, Minimum Number of Swaps to Make the Binary String Alternating. Only two alternating strings exist, so compare with each. Wrong zeros and wrong ones come in equal numbers, and one swap repairs one of each. Viewers play, pause, step or scrub, switch language, change speed and try random short binary strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1101001100"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["111000"] },
    ex1: { name: ["Không thể", "Impossible"], input: ["1110"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 11), k = r(0, 4) ? (n + (n % 2 ? (r(0, 1) ? 1 : -1) : 0)) / 2 : r(0, n), a = Array.from({ length: n }, (_, i) => (i < k ? "1" : "0")).sort(() => Math.random() - 0.5); return [a.join("")];
  },
  code: [
    ["đếm số 0 và số 1,     chênh nhau quá 1:     trả về −1", "count the 0s and the 1s,     if they differ by more than 1:     return −1"],
    ["với mẫu 0101… (nếu số 0 không ít hơn) và 1010… (nếu số 1 không ít hơn):", "for the pattern 0101… (if 0s aren’t fewer) and 1010… (if 1s aren’t fewer):"],
    ["    sai = số chỗ s khác mẫu", "    wrong = places where s differs from the pattern"],
    ["    số lần đổi = sai / 2", "    swaps = wrong / 2"],
    ["trả về số lần đổi nhỏ nhất", "return the smaller number of swaps"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, o = [...s].filter((c) => c === "1").length, z = n - o, bad = Math.abs(o - z) > 1, sm = n <= 13, C = [], wr = (f) => { const w = []; for (let i = 0; i < n; i++) if (+s[i] !== (i + f) % 2) w.push(i); return w; }; if (!bad) { if (z >= o) C.push({ f: 0, w: wr(0) }); if (o >= z) C.push({ f: 1, w: wr(1) }); } const best = C.length ? C.reduce((a, c) => (c.w.length < a.w.length ? c : a)) : null, answer = best ? best.w.length / 2 : -1, nm = (f) => (f ? "1010…" : "0101…"), T = []; let cur = [...s]; if (best && sm) { const a = best.w.filter((i) => s[i] === "0"), b = best.w.filter((i) => s[i] === "1"); a.forEach((i, k) => { const j = b[k]; cur = cur.slice(); [cur[i], cur[j]] = [cur[j], cur[i]]; T.push({ i: Math.min(i, j), j: Math.max(i, j), s: cur.join("") }); }); } const fin = cur.join("");
    push(0, ["Đổi chỗ để 0 và 1 xen kẽ", "Swap until 0 and 1 alternate"], ["Mỗi lần đổi chỗ <b>hai ký tự bất kỳ</b>, không cần kề nhau. Cần ít nhất mấy lần để không có hai ký tự kề nhau giống nhau?", "Each swap exchanges <b>any two characters</b>, adjacent or not. How few make no two neighbours equal?"], { s });
    push(0, bad ? ["Không thể: −1", "Impossible: −1"] : [`Ít nhất ${num(answer)} lần đổi`, `At least ${numE(answer)} swap${es(answer)}`], bad ? [`Có ${num(o)} số 1 và ${num(z)} số 0, chênh nhau quá nhiều.`, `There are ${numE(o)} ones and ${numE(z)} zeros, too far apart.`] : [`Thành ${sm ? fin : "chuỗi xen kẽ"}.`, `It becomes ${sm ? fin : "an alternating string"}.`], { s: sm ? fin : s });
    push(1, ["Mỗi chỗ sai tốn một lần?", "One swap per wrong place?"], !bad && answer > 0 ? [`Có <b>${num(answer * 2)}</b> chỗ sai, nhưng chỉ cần <b>${num(answer)}</b> lần: một lần đổi sửa được hai chỗ.`, `<b>${numE(answer * 2)}</b> places are wrong, but only <b>${numE(answer)}</b> swap${es(answer)} needed: each repairs two.`] : ["Đó là khi <b>lật</b> từng ký tự. Còn <b>đổi chỗ</b> thì một lần sửa được hai chỗ sai.", "That is for <b>flipping</b> characters. A <b>swap</b> repairs two wrong places at once."], !bad && answer > 0 ? { s, w: best.w, f: best.f, red: true } : { s });
    push(2, [`${num(o)} số 1, ${num(z)} số 0`, `${numE(o)} one${es(o)}, ${numE(z)} zero${es(z)}`], bad ? ["Đổi chỗ <b>không làm thay đổi số lượng</b>, mà chuỗi xen kẽ chỉ chênh nhau nhiều nhất 1. Trả về −1.", "Swaps <b>never change the counts</b>, and an alternating string has them at most 1 apart. Return −1."] : ["Đổi chỗ không làm thay đổi số lượng. Chênh nhau không quá 1 nên làm được.", "Swaps never change the counts. They differ by at most 1, so it can be done."], { s, cnt: true, lines: [0] });
    C.forEach((c) => push(2, [`So với ${nm(c.f)}: sai ${num(c.w.length)} chỗ`, `Against ${nm(c.f)}: ${numE(c.w.length)} wrong`], c.w.length ? [`Số 0 sai chỗ và số 1 sai chỗ <b>luôn bằng nhau</b>: ${num(c.w.length / 2)} và ${num(c.w.length / 2)}. Cần ${num(c.w.length / 2)} lần đổi.`, `Misplaced 0s and misplaced 1s are <b>always equal</b>: ${numE(c.w.length / 2)} and ${numE(c.w.length / 2)}. That is ${numE(c.w.length / 2)} swap${es(c.w.length / 2)}.`] : ["Khớp hoàn toàn, không cần đổi.", "A perfect match, no swap needed."], { s, w: c.w, f: c.f, lines: [1, 2, 3] }));
    if (!bad && C.length === 1) push(2, ["Mẫu kia không dùng được", "The other pattern is out"], [`Nó cần nhiều số ${best.f ? "0" : "1"} hơn số đang có.`, `It needs more ${best.f ? "0" : "1"}s than there are.`], { s, w: best.w, f: best.f, lines: [1] });
    T.slice(0, 5).forEach((t, k) => push(2, [`Lần đổi ${k + 1}`, `Swap ${k + 1}`], [`Vị trí ${t.i} và ${t.j}: cả hai cùng đúng chỗ.`, `Positions ${t.i} and ${t.j}: both now fit.`], { s: t.s, f: best.f, w: best.w.filter((i) => +t.s[i] !== (i + best.f) % 2), sw: [t.i, t.j], lines: [4] }));
    end(bad ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Cần ít nhất <b>${num(answer)}</b> lần đổi.`, `At least <b>${numE(answer)}</b> swap${es(answer)}.`], ["Đếm một, hai lượt: <b>O(n)</b>.", "One or two passes: <b>O(n)</b>."], ["Đích đến rất ít? <b>Thử từng đích</b> thay vì tìm đường đi.", "Very few possible targets? <b>Try each target</b> instead of searching for a path."], { s: sm ? fin : s, lines: [bad ? 0 : 4] });
    return { answer, steps, n, o, z, sm, out: bad ? "−1" : num(answer), answer };
  },

  draw(st, g, { n, o, z, sm, out }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(38, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yc = y + 62, w = new Set(st.w || []); [...st.s].forEach((c, i) => { const sw = st.sw && st.sw.includes(i), b = w.has(i), one = c === "1"; g.box("s" + i, X(i), yc, u - 5, 38, { t: c, size: Math.min(19, u - 6), bold: true, r: 6, c: sw ? "g2" : b ? "red" : st.f != null ? "g2" : one ? "g0" : "g1", fill: "tint", on: sw || b }); if (st.f != null) g.text("p" + i, X(i), yc + 34, String((i + st.f) % 2), { size: 16, bold: b, c: b ? "red" : "soft" }); }); if (st.sw) g.line("sw", X(st.sw[0]), yc - 20, X(st.sw[1]), yc - 20, { c: "g2", w: 2.6, bend: Math.min(38, 14 + (st.sw[1] - st.sw[0]) * 5) }); y = yc + 52; if (st.cnt) chips("c", [[`số 1: ${o}`, `ones: ${o}`], [`số 0: ${z}`, `zeros: ${z}`]], (v, i) => (i ? "g1" : "g0"), { size: 14, h: 28 }); else if (st.w && !st.done) chips("w", [[`sai: ${st.w.length}`, `wrong: ${st.w.length}`], [`lần đổi: ${st.w.length / 2}`, `swaps: ${st.w.length / 2}`]].slice(0, st.sw ? 1 : 2), (v, i) => (i ? "g2" : "red"), { size: 14, h: 28 }); }
    if (st.done) ans(out);
    g.text("floor", 0, y, "");
  },
};
