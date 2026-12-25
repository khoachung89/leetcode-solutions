const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 921, Minimum Add to Make Parentheses Valid. Count the opened brackets that still wait. A closing one with nobody waiting needs a new partner at once, and whoever still waits at the end needs one too. Viewers play, pause, step or scrub, switch language, change speed and try random short strings of brackets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["(()))()("] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["())"] },
    ex1: { name: ["Toàn ngoặc mở", "Only opening ones"], input: ["((("] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 12), () => "()"[r(0, 1)]).join("")];
  },
  code: [
    ["đang chờ = 0,     thêm = 0", "waiting = 0,     added = 0"],
    ["với mỗi dấu ngoặc:", "for each bracket:"],
    ["    là \"(\":     đang chờ += 1", "    it is \"(\":     waiting += 1"],
    ["    là \")\" và có dấu đang chờ:     đang chờ −= 1", "    it is \")\" and one is waiting:     waiting −= 1"],
    ["    là \")\" mà không ai chờ:     thêm += 1", "    it is \")\" and nobody waits:     added += 1"],
    ["trả về thêm + đang chờ", "return added + waiting"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, st = [], S = [], pr = [], bd = []; let ad = 0; [...s].forEach((c, i) => { let t = 0; if (c === "(") st.push(i); else if (st.length) { pr.push([st.pop(), i]); t = 1; } else { ad++; bd.push(i); t = 2; } if (n <= 14) S.push({ i, t, p: [...pr], b: [...bd], w: st.length, a: ad }); }); const answer = ad + st.length, sm = n <= 14, op = [...s].filter((c) => c === "(").length, df = Math.abs(2 * op - n), lf = st.length;
    push(0, ["Thêm ít ngoặc nhất cho hợp lệ", "Add the fewest brackets to make it valid"], ["Hợp lệ là mỗi dấu <b>(</b> có một dấu <b>)</b> đóng nó ở phía sau, và ngược lại. Được chèn ngoặc vào bất cứ đâu.", "Valid means every <b>(</b> has its own <b>)</b> later on, and the other way round. Brackets may be inserted anywhere."], {});
    push(0, [`Thêm ít nhất ${num(answer)} dấu`, `Add at least ${numE(answer)}`], [answer ? "Các dấu đỏ chưa có bạn, mỗi dấu cần thêm một dấu." : "Mọi dấu đều đã có bạn.", answer ? "The red ones have no partner; each needs one more bracket." : "Every bracket has its partner."], sm ? { p: pr, b: [...bd, ...st] } : {});
    push(1, ["Lấy số ngoặc mở trừ số ngoặc đóng?", "Openings minus closings?"], df !== answer ? [`Có ${num(op)} dấu ( và ${num(n - op)} dấu ), chênh nhau ${num(df)}. <b>Sai</b>: dấu ) đứng trước không thể đi với dấu ( đứng sau.`, `There are ${numE(op)} of ( and ${numE(n - op)} of ), a difference of ${numE(df)}. <b>Wrong</b>: a ) cannot pair with a ( that comes later.`] : [`Có ${num(op)} dấu ( và ${num(n - op)} dấu ), chênh nhau ${num(df)}, lần này đúng. Nhưng với <b>)(</b> thì hiệu là 0 mà vẫn phải thêm 2 dấu.`, `There ${op === 1 ? "is" : "are"} ${numE(op)} of ( and ${numE(n - op)} of ), a difference of ${numE(df)}, right this time. But <b>)(</b> gives 0 and still needs 2 more.`], {});
    push(2, ["Đếm số dấu ( đang chờ", "Count the ( that still wait"], ["Đi từ trái sang. Dấu <b>)</b> chỉ đi được với một dấu ( <b>đang chờ ở phía trước</b>. Không có thì buộc phải thêm ngay một dấu (.", "Go from the left. A <b>)</b> can only pair with a ( <b>already waiting before it</b>. If there is none, one ( must be added."], { p: [], b: [], w: 0, a: 0, lines: [0] });
    if (sm) S.forEach((t) => push(2, [["Dấu (: thêm một dấu chờ", "A (: one more is waiting"], ["Dấu ): ghép với dấu ( gần nhất", "A ): pairs with the nearest ("], ["Dấu ): không ai chờ, thêm một dấu (", "A ): nobody waits, add a ("]][t.t], [`Đang chờ ${t.w}, đã thêm ${t.a}.`, `Waiting ${t.w}, added ${t.a}.`], { p: t.p, b: t.b, u: t.i, w: t.w, a: t.a, lines: [1, t.t + 2] })); else push(2, ["Đi qua chuỗi một lần", "One walk over the string"], [`${num(n)} dấu.`, `${numE(n)} brackets.`], { lines: [1, 2, 3, 4] }); push(2, lf ? [`Cuối cùng còn ${num(lf)} dấu ( chờ`, `At the end ${numE(lf)} ( still wait${lf === 1 ? "s" : ""}`] : ["Cuối cùng không ai còn chờ", "At the end nobody waits"], [`${num(ad)} đã thêm + ${num(lf)} còn chờ = <b>${num(answer)}</b>.`, `${numE(ad)} added + ${numE(lf)} waiting = <b>${numE(answer)}</b>.`], sm ? { p: pr, b: [...bd, ...st], w: lf, a: ad, lines: [5] } : { lines: [5] });
    end([`Thêm ít nhất <b>${num(answer)}</b> dấu.`, `Add at least <b>${numE(answer)}</b> bracket${es(answer)}.`], ["Một lượt đi, chỉ hai số đếm: <b>O(n)</b>, nhớ O(1).", "One walk, two counters: <b>O(n)</b>, O(1) memory."], ["Chỉ có một loại ngoặc thì ngăn xếp rút gọn thành <b>một con số</b>.", "With a single kind of bracket the stack shrinks to <b>one number</b>."], sm ? { p: pr, b: [...bd, ...st] } : {});
    return { answer, steps, s: sm ? s : "", n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(44, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, cy = y + 74, K = ["g0", "g2", "g3", "g4"], co = {}; (st.p || []).forEach(([a, b]) => { const k = K[a % 4]; co[a] = co[b] = k; g.line("p" + a, X(a), cy - 19, X(b), cy - 19, { c: k, w: st.u === b ? 4 : 2.6, bend: Math.min(50, 10 + (b - a) * 8), layer: 0 }); }); [...s].forEach((c, i) => { const bad = (st.b || []).includes(i), w = st.w != null && !bad && !co[i] && c === "(" && st.u != null && i <= st.u; g.box("c" + i, X(i), cy, u - 5, 36, { t: c, size: Math.max(13, Math.min(20, u * 0.55)), bold: true, r: 7, c: bad ? "red" : co[i] || (w ? "g1" : "soft"), fill: bad || co[i] || w ? "tint" : "pane", on: st.u === i }); }); y = cy + 30; if (st.w != null) chips("k", [g.t(["đang chờ: ", "waiting: "]) + st.w, g.t(["đã thêm: ", "added: "]) + st.a], (v, i) => ["g1", "red"][i], { size: 14, h: 27 }); }
    if (st.done) ans([`thêm ${out} dấu`, `add ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
