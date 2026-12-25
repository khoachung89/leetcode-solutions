const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2870, Minimum Number of Operations to Make Array Empty. Order does not matter, only how many copies each value has. Groups of three are the best deal; the leftover one or two is fixed with groups of two. A single copy can never go. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 5, 2, 3, 2, 5, 2, 5, 3, 2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 3, 2, 2, 4, 2, 3, 4]] },
    ex1: { name: ["Có số đứng một mình", "A value that stands alone"], input: [[2, 1, 2, 2, 3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const q = []; for (let v = 1; v <= r(2, 4); v++) { const c = r(0, 5) ? r(2, 5) : 1; for (let i = 0; i < c; i++) q.splice(r(0, q.length), 0, v); } return [q.length < 2 ? [1, 1] : q.slice(0, 14)];
  },
  code: [
    ["đếm số bản sao của từng giá trị", "count the copies of each value"],
    ["số lần = 0", "ops = 0"],
    ["với mỗi số lượng c:", "for each count c:"],
    ["    c = 1:   trả về −1", "    c = 1:   return −1"],
    ["    số lần += c / 3   (làm tròn lên)", "    ops += c / 3   (rounded up)"],
    ["trả về số lần", "return ops"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, H = new Map(); for (const v of A) H.set(v, (H.get(v) || 0) + 1); const E = [...H].sort((a, b) => a[0] - b[0]), sm = n <= 16 && E.length <= 6 && Math.max(...H.values()) <= 9, sp = (c) => { const q = []; if (c === 1) return [1]; let x = c; while (x > 4 || x === 3) { q.push(3); x -= 3; } while (x) { q.push(2); x -= 2; } return q; }, Q = sm ? E.map((e) => sp(e[1])) : null, one = E.find((e) => e[1] === 1), answer = one ? -1 : E.reduce((a, e) => a + Math.ceil(e[1] / 3), 0);
    push(0, ["Xóa hai hoặc ba số bằng nhau", "Delete two or three equal numbers"], ["Mỗi lần xóa <b>2 hoặc 3</b> số giống nhau, ở đâu cũng được. Ít nhất mấy lần để hết sạch?", "Each time delete <b>2 or 3</b> equal numbers, from anywhere. How few times empty the array?"], {});
    push(0, one ? ["Không thể xóa hết", "It cannot be emptied"] : [`Ít nhất ${num(answer)} lần`, `At least ${numE(answer)} operation${es(answer)}`], one ? [`Số <b>${num(one[0])}</b> chỉ có một bản: trả về <b>−1</b>.`, `<b>${numE(one[0])}</b> has a single copy: return <b>−1</b>.`] : ["Vị trí không quan trọng, chỉ cần <b>đếm</b>.", "Places do not matter, only the <b>counts</b>."], { rows: true });
    push(1, ["Cứ lấy 3 đến khi hết?", "Just keep taking 3?"], ["Có 4 bản: lấy 3 thì <b>còn lẻ 1</b>, bị kẹt. Phải tách thành 2 + 2.", "With 4 copies, taking 3 <b>leaves 1</b> and gets stuck. Split it into 2 + 2."], { rows: true, trap: true });
    push(2, ["Mỗi giá trị là một bài riêng", "Each value is its own problem"], ["c bản cần <b>c / 3 làm tròn lên</b>: dư 2 thì thêm một nhóm 2; dư 1 thì đổi một nhóm 3 thành hai nhóm 2.", "c copies need <b>c / 3 rounded up</b>: left with 2, add a pair; left with 1, turn one triple into two pairs."], { rows: true, lines: [0, 1] });
    if (sm) { let s = 0; for (let i = 0; i < E.length; i++) { const [v, c] = E[i]; if (c > 1) s += Q[i].length; push(2, c === 1 ? [`Số ${v}: chỉ có 1`, `Value ${v}: only 1 copy`] : [`Số ${v}: ${c} bản, ${Q[i].length} lần`, `Value ${v}: ${c} copies, ${Q[i].length} time${es(Q[i].length)}`], c === 1 ? ["Không nhóm được với ai: <b>−1</b>.", "Nothing to pair it with: <b>−1</b>."] : [`${c} = ${Q[i].join(" + ")}. Tổng cộng <b>${s}</b>.`, `${c} = ${Q[i].join(" + ")}. Total so far <b>${s}</b>.`], { rows: true, i, s, lines: c === 1 ? [2, 3] : [2, 4] }); if (c === 1) break; } } else push(2, ["Cộng dồn từng giá trị", "Add up over the values"], ["Mỗi giá trị c / 3 làm tròn lên.", "Each gives c / 3 rounded up."], { lines: [2, 3, 4] });
    end(one ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Ít nhất <b>${num(answer)}</b> lần.`, `At least <b>${numE(answer)}</b> operation${es(answer)}.`], ["Đếm rồi cộng: <b>O(n)</b>.", "Count and add: <b>O(n)</b>."], ["Nhóm to nhất là lợi nhất, nhưng nhớ kiểm tra <b>phần dư</b>.", "The biggest group pays best, but always check the <b>remainder</b>."], { rows: true, all: true, lines: [one ? 3 : 5] });
    return { answer, steps, A, E, Q, sm, bad: !!one, out: num(answer), outE: numE(answer), ans1: answer };
  },

  draw(st, g, { A, E, Q, sm, bad, out, outE, ans1 }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const col = (v) => "g" + (E.findIndex((e) => e[0] === v) % 5); cells("a", A, (v) => col(v), { max: 34, idx: false, h: 30 }); if (st.rows) { y += 6; const h = 40, x0 = 58, y0 = y, d = Math.min(26, (W - x0 - 60) / 9.6); E.forEach(([v, c], i) => { const yy = y0 + i * h + h / 2, on = st.all || (st.i != null && i <= st.i), dim = st.trap && c !== 4; g.text("v" + i, 30, yy, `${v}:`, { size: 15, bold: true, c: col(v) }); let k = 0, x = x0; const sizes = on ? Q[i] : [c]; sizes.forEach((q, j) => { const w = q * d + 4; if (on) g.box(`q${i}_${j}`, x + w / 2 - 2, yy, w, 32, { fill: "none", r: 9, c: c === 1 ? "red" : "soft", ink: "soft", dash: c === 1 }); for (let m = 0; m < q; m++, k++) g.box(`c${i}_${k}`, x + m * d + d / 2, yy, d - 5, d - 5, { t: String(v), size: 12, r: d, ...look(c === 1 && on ? "red!" : dim ? col(v) + "-" : col(v)) }); x += w + 6; }); if (on) g.text("n" + i, W - 12, yy, c === 1 ? "✗" : [`${Q[i].length} lần`, `${Q[i].length}×`], { size: 13, bold: true, a: "end", c: c === 1 ? "red" : "g2" }); }); y = y0 + E.length * h + 6; } if (st.i != null) chips("z", [[`tổng: ${st.s} lần`, `total: ${st.s}`]], () => "g2", { size: 14 }); }
    if (st.done) ans(bad ? "−1" : [`${out} lần`, `${outE} operation${ans1 === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
