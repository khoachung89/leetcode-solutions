const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1343, Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold. Average at least t means sum at least k times t, so no division is needed. Sliding the window by one adds the newcomer and drops the oldest, and everything between stays. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 6, 5, 1, 7, 8, 2, 6], 3, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 2, 2, 5, 5, 5, 8], 3, 4] },
    ex1: { name: ["Không đoạn nào đủ", "No run is enough"], input: [[1, 2, 1, 3], 2, 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(1, 10), () => r(1, 9)); return [a, r(1, Math.min(4, a.length)), r(1, 7)];
  },
  code: [
    ["đích = k · ngưỡng          (trung bình ≥ ngưỡng  ⇔  tổng ≥ đích)", "target = k · threshold          (average ≥ threshold  ⇔  sum ≥ target)"],
    ["tổng = k số đầu tiên,     đạt đích thì đếm = 1", "sum = first k numbers,     count = 1 if it reaches the target"],
    ["trượt sang phải một ô:     tổng + số vào − số ra", "slide right by one:     sum + the one entering − the one leaving"],
    ["    tổng ≥ đích:     đếm + 1", "    sum ≥ target:     count + 1"],
    ["trả về đếm", "return count"],
  ],

  record([A, k, th]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, tg = k * th, T = []; let s = 0, answer = 0; for (let i = 0; i < n; i++) { s += A[i]; if (i >= k) s -= A[i - k]; if (i >= k - 1) { const ok = s >= tg; if (ok) answer++; if (T.length < 14) T.push({ a: i - k + 1, b: i, s, ok, c: answer, in: A[i], out: i >= k ? A[i - k] : null, p: i >= k ? s - A[i] + A[i - k] : 0 }); } } const m = n - k + 1, sm = n <= 11 && m <= 10;
    push(0, [`Đếm các đoạn ${num(k)} số có trung bình ít nhất ${num(th)}`, `Count runs of ${numE(k)} averaging at least ${numE(th)}`], [`Mỗi đoạn gồm đúng <b>${num(k)}</b> số liền nhau.`, `Every run has exactly <b>${numE(k)}</b> neighboring number${es(k)}.`], {});
    push(0, [`Có ${num(answer)} đoạn`, `${numE(answer)} run${es(answer)}`], [`Trong ${num(m)} đoạn tất cả.`, `Out of ${numE(m)} run${es(m)} in all.`], { al: 1 });
    push(1, ["Cộng lại từ đầu cho mỗi đoạn?", "Add up each run from scratch?"], [`${num(m)} đoạn, mỗi đoạn cộng ${num(k)} số. Với 100.000 số và k = 50.000 là <b>2,5 tỉ</b> phép cộng. Chia lấy trung bình còn dễ sai số.`, `${numE(m)} run${es(m)} of ${numE(k)} number${es(k)} each. With 100,000 numbers and k = 50,000 that is <b>2.5 billion</b> additions. And dividing invites rounding errors.`], {});
    push(2, [`Trung bình ≥ ${num(th)} tức là tổng ≥ ${num(tg)}`, `Average ≥ ${numE(th)} means sum ≥ ${numE(tg)}`], [`${num(k)} · ${num(th)} = <b>${num(tg)}</b>. So số nguyên, khỏi phải chia.`, `${numE(k)} · ${numE(th)} = <b>${numE(tg)}</b>. Compare whole numbers, no division.`], { tg: 1, lines: [0] });
    if (sm) T.forEach((t, i) => push(2, [`Tổng ${t.s} ${t.ok ? "≥" : "<"} ${tg}${t.ok ? ": đếm" : ""}`, `Sum ${t.s} ${t.ok ? "≥" : "<"} ${tg}${t.ok ? ": count it" : ""}`], t.out == null ? ["Đoạn đầu tiên phải cộng đủ.", "The first run is added up in full."] : [`${t.p} + ${t.in} (vào) − ${t.out} (ra) = <b>${t.s}</b>.`, `${t.p} + ${t.in} (in) − ${t.out} (out) = <b>${t.s}</b>.`], { t, tg: 1, lines: t.out == null ? [1] : t.ok ? [2, 3] : [2] })); else push(2, ["Trượt từng ô một", "Slide one place at a time"], ["Mỗi lần chỉ một phép cộng và một phép trừ.", "One addition and one subtraction each time."], { tg: 1, lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> run${es(answer)}.`], ["Mỗi số vào một lần, ra một lần: <b>O(n)</b>.", "Each number enters once and leaves once: <b>O(n)</b>."], ["Hai đoạn liền nhau <b>gần như giống hệt</b>: chỉ sửa phần khác.", "Neighboring runs are <b>almost the same</b>: update only what changed."], { al: 1, lines: [4] });
    return { answer, steps, A: sm ? A : [], S: sm ? T.map((t) => [t.a, t.s, t.ok]) : [], k, tg, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, S, k, tg, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(array too long to draw)"]); else { const u = Math.min(46, (W - 14) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, yy = y + 24, t = st.t; A.forEach((v, i) => { const inw = t && i >= t.a && i <= t.b, o = t && t.out != null && i === t.a - 1, e = t && t.out != null && i === t.b; g.box("a" + i, X(i), yy, u - 6, 34, { t: String(v), size: 17, bold: true, r: 7, c: o ? "red" : e ? "g1" : inw ? (t.ok ? "g2" : "g0") : "g0", fill: inw ? "tint" : o ? "none" : "pane", on: !!e, dash: !!o }); }); if (t) g.box("w", (X(t.a) + X(t.b)) / 2, yy, k * u + 1, 45, { t: "", r: 10, c: t.ok ? "g2" : "g0", fill: "none", layer: 0 }); y = yy + 32; if (t || st.al) { g.text("ls", W / 2, y + 6, ["tổng của từng đoạn", "sum of each run"], { size: 13, c: "soft" }); S.forEach(([a, s, ok], i) => { const sh = st.al || a <= t.a; g.box("s" + i, X(a) + ((k - 1) * u) / 2, y + 32, u - 6, 28, { t: sh ? String(s) : "", size: s > 99 ? 12.5 : 15, bold: true, r: 7, c: !sh ? "line" : ok ? "g2" : "soft", fill: sh ? "tint" : "pane", dash: !sh, on: !!(t && a === t.a) }); }); y += 54; } if (st.tg && !st.done) chips("t", [g.t(["đích: ", "target: "]) + tg].concat(t ? [g.t(["đếm: ", "count: "]) + t.c] : []), (v, i) => (i ? "g2" : "g3"), { size: 14.5, h: 28 }); }
    if (st.done) ans([`${out} đoạn`, outE]);
    g.text("floor", 0, y, "");
  },
};
