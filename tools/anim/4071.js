const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4071, Minimum Rotations to Dial a Number II. Dial digits on a ring of 0 to 9, after reversing at most one suffix. Inside the suffix the steps are only walked backwards, so a single step changes, and every cut can be judged in constant time. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, "17206"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, "1502"] },
    ex1: { name: ["Không cần đảo", "No reversal needed"], input: [4, "4219"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 7); return [n, arr(n, () => r(0, 9)).join("")];
  },
  code: [
    ["tổng = số bước khi giữ nguyên s, bắt đầu từ 0", "total = steps with s unchanged, starting from 0"],
    ["với mỗi chỗ cắt k, trước là chữ số đứng trước k:", "for each cut k, prev = the digit before k:"],
    ["    đổi = xa(trước, s[cuối]) − xa(trước, s[k])", "    change = dist(prev, s[last]) − dist(prev, s[k])"],
    ["    tốt = min(tốt, đổi)          # ban đầu tốt = 0", "    best = min(best, change)          # best starts at 0"],
    ["return tổng + tốt", "return total + best"],
  ],

  record([n, s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...s].map(Number), far = (a, b) => { const d = Math.abs(a - b); return Math.min(d, 10 - d); }, cost = (x) => x.reduce((a, d, i) => a + far(i ? x[i - 1] : 0, d), 0), total = cost(D), z = D[n - 1]; let best = 0, at = -1; const log = D.map((d, k) => { const p = k ? D[k - 1] : 0, a = far(p, d), b = far(p, z), c = b - a; if (c < best) { best = c; at = k; } return { k, p, a, b, c, best }; }), answer = total + best, rev = (k) => (k < 0 ? D : [...D.slice(0, k), ...D.slice(k).reverse()]);
    if (cost(rev(at)) !== answer) throw new Error("the reversed number costs something else"); const F = rev(at), f = (x) => String(x).replace("-", "−"), steps1 = n < 14 ? D.map((d, i) => far(i ? D[i - 1] : 0, d)).join(" + ") + " = " : "";
    push(0, ["Quay mặt số tròn", "Turn a round dial"], [`Bắt đầu ở 0, quay lần lượt tới từng chữ số. Từ 9 sang 0 chỉ <b>một bước</b>. Giữ nguyên thì tốn ${steps1}<b>${num(total)}</b>.`, `Start at 0 and turn to each digit in order. From 9 to 0 is just <b>one step</b>. Unchanged, it takes ${steps1}<b>${numE(total)}</b>.`], { v: D });
    push(0, ["Được đảo ngược một đoạn cuối", "One suffix may be reversed"], [at < 0 ? `Ở đây không cần đảo: vẫn là <b>${num(answer)}</b>.` : `Đảo đoạn từ vị trí ${at}: thành ${n < 14 ? F.join("") : "…"}, chỉ còn <b>${num(answer)}</b> bước.`, at < 0 ? `No reversal helps here: still <b>${numE(answer)}</b>.` : `Reverse from position ${at}: we get ${n < 14 ? F.join("") : "…"}, only <b>${numE(answer)}</b> step${es(answer)}.`], { v: F, k: at < 0 ? undefined : at });
    push(1, ["Thử mọi chỗ cắt rồi tính lại?", "Try every cut and recount?"], ["100.000 chỗ cắt, mỗi chỗ cộng lại cả dãy: <b>10 tỉ</b> bước.", "100,000 cuts, each recounting everything: <b>10 billion</b> steps."], { v: D });
    push(2, ["Đảo đoạn cuối đổi những gì?", "What does a reversal change?"], ["Phần đầu giữ nguyên. Bên trong đoạn cuối vẫn là <b>các cặp kề nhau cũ</b>, chỉ đi ngược chiều, mà quay ngược hay xuôi đều tốn như nhau.", "The front is untouched. Inside the suffix we have <b>the same neighbouring pairs</b>, walked backwards, and a turn costs the same either way."], { v: D, lines: [0] });
    push(2, ["Chỉ một bước thay đổi", "Only one step changes"], ["Đó là bước <b>đi vào</b> đoạn cuối: trước đây tới s[k], bây giờ tới <b>chữ số cuối cùng</b>.", "It is the step <b>into</b> the suffix: it used to reach s[k], now it reaches <b>the last digit</b>."], { v: D, k: Math.max(0, at), lines: [1, 2] });
    log.slice(0, 14).forEach((l) => push(2, [`Cắt ở ${l.k}: ${l.c < 0 ? `bớt ${-l.c}` : l.c ? `thêm ${l.c}` : "không đổi"}`, `Cut at ${l.k}: ${l.c < 0 ? `save ${-l.c}` : l.c ? `${l.c} more` : "no change"}`], [`Từ ${l.p} tới ${z}: ${l.b} bước, thay cho tới ${D[l.k]}: ${l.a} bước. ${l.b} − ${l.a} = <b>${f(l.c)}</b>. Tốt nhất: ${f(l.best)}.`, `From ${l.p} to ${z}: ${l.b} step${es(l.b)}, instead of to ${D[l.k]}: ${l.a}. ${l.b} − ${l.a} = <b>${f(l.c)}</b>. Best: ${f(l.best)}.`], { v: D, k: l.k, l, lines: [1, 2, 3] }));
    end([`${num(total)} ${best ? `− ${-best}` : "− 0"} = <b>${num(answer)}</b> bước.`, `${numE(total)} ${best ? `− ${-best}` : "− 0"} = <b>${numE(answer)}</b> step${es(answer)}.`], ["Hai lượt đi qua: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], ["Trước khi tính lại tất cả, hãy hỏi thao tác <b>thực sự thay đổi chỗ nào</b>. Thường chỉ vài điểm ở mép.", "Before recomputing everything, ask <b>what an operation really changes</b>. Often only a few spots at the edge."], { v: F, k: at < 0 ? undefined : at, lines: [4] });
    return { answer, steps, D, z };
  },

  draw(st, g, { D, z, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const far = (a, b) => { const d = Math.abs(a - b); return Math.min(d, 10 - d); }, v = [0, ...st.v], l = st.l; note("cap", ["bắt đầu từ 0, số trên cung: số bước quay", "start at 0, numbers on the arcs: steps"]);
    const top = y + 34; y = top; const c = cells("a", v, (x, i) => (!i ? "g3" : st.k !== undefined && i > st.k ? "g1" + (l && (i === l.k + 1 || i === v.length - 1) ? "!" : "") : "g0"), { idx: false }); let sum = 0;
    v.forEach((x, i) => { if (!i) return; const d = far(v[i - 1], x), hot = l && i === l.k + 1; sum += d; g.line("r" + i, c.X(i - 1), top, c.X(i), top, { bend: 10, c: hot ? "red" : "soft", w: hot ? 3.5 : 2 }); g.text("d" + i, (c.X(i - 1) + c.X(i)) / 2, top - 20, d, { size: 14, bold: true, c: hot ? "red" : "soft" }); });
    if (l) { const a = c.X(l.k), b = c.X(v.length - 1); g.line("new", a, y - 6, b, y - 6, { bend: -Math.min(26, 8 + (b - a) * .1), c: "g2", w: 3 }); g.text("nt", (a + b) / 2, y + 22 + Math.min(26, 8 + (b - a) * .1), l.b, { size: 14, bold: true, c: "g2" }); }
    y += 62; if (st.k !== undefined) note("kn", ["cam: đoạn cuối được đảo", "orange: the reversed suffix"], { c: "g1" }); chips("t", [[`tổng ${sum}`, `total ${sum}`], ...(l ? [[`tốt nhất ${String(l.best).replace("-", "−")}`, `best ${String(l.best).replace("-", "−")}`]] : [])], (x, i) => (i ? "g2" : ""));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
