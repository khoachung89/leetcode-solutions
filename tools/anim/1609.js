const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1609, Even Odd Tree. The rule is about whole levels read from left to right, which is exactly the order of a level-by-level walk. On each level just compare every value with the one before it. Viewers play, pause, step or scrub, switch language, change speed and try random small trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 8, 6, 1, 5, null, 9, 10, null, 6, null, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 10, 4, 3, null, 7, 9, 12, 8, 6, null, null, 2]] },
    ex1: { name: ["Sai chẵn lẻ", "Wrong parity"], input: [[5, 9, 1, 3, 5, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = [r(0, 4) ? 2 * r(0, 4) + 1 : 4]; let w = 1, d = 1; while (d < 4 && w > 0 && r(0, 5)) { const sl = arr(2 * w, () => r(0, 2) > 0), k = sl.filter(Boolean).length; if (k > 6 || !k) break; let v = arr(k, () => r(1, 9)); v = d % 2 ? v.map((x) => 2 * x).sort((x, z) => z - x) : v.map((x) => 2 * x + 1).sort((x, z) => x - z); for (let i = 1; i < k; i++) if (r(0, 6)) v[i] = d % 2 ? Math.max(2, Math.min(v[i], v[i - 1] - 2)) : Math.max(v[i], v[i - 1] + 2); let q = 0; sl.forEach((s) => L.push(s ? v[q++] : null)); w = k; d++; } while (L[L.length - 1] === null) L.pop(); return [L];
  },
  code: [
    ["tầng = [gốc],     độ sâu = 0", "level = [root],     depth = 0"],
    ["trong khi tầng còn nút:", "while the level has nodes:"],
    ["    độ sâu chẵn:     mọi số phải lẻ     và tăng dần", "    even depth:     all values odd     and increasing"],
    ["    độ sâu lẻ:     mọi số phải chẵn     và giảm dần", "    odd depth:     all values even     and decreasing"],
    ["    sai chỗ nào → trả về false", "    any mistake → return false"],
    ["    tầng = các con, trái sang phải,     độ sâu + 1", "    level = the children, left to right,     depth + 1"],
    ["trả về true", "return true"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const n = N.length, rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = N[n - 1].d + 1, lv = Array.from({ length: D }, () => []); N.forEach((t, i) => lv[t.d].push(i)); let bad = null; for (let d = 0; d < D && !bad; d++) for (let k = 0; k < lv[d].length; k++) { const v = N[lv[d][k]].v, pv = k ? N[lv[d][k - 1]].v : null; if (v % 2 === d % 2) { bad = { d, k, t: 0, v, x: [lv[d][k]] }; break; } if (k && (d % 2 ? v >= pv : v <= pv)) { bad = { d, k, t: 1, v, pv, x: [lv[d][k - 1], lv[d][k]] }; break; } } const answer = !bad, sm = n <= 14 && D <= 5 && N.every((t) => t.v <= 99), cous = bad && bad.t === 1 && N[bad.x[0]].p !== N[bad.x[1]].p;
    push(0, ["Luật chẵn lẻ theo từng tầng", "An even-odd rule per level"], ["Tầng 0, 2, 4…: toàn số <b>lẻ, tăng dần</b> từ trái sang phải. Tầng 1, 3, 5…: toàn số <b>chẵn, giảm dần</b>. Cây này có đúng luật không?", "Levels 0, 2, 4…: all <b>odd and increasing</b> from left to right. Levels 1, 3, 5…: all <b>even and decreasing</b>. Does this tree obey?"], { k: 0 });
    push(0, answer ? ["Đúng luật", "It obeys"] : ["Sai luật", "It breaks the rule"], answer ? ["Tầng nào cũng đúng.", "Every level is right."] : [`Hỏng ở tầng ${num(bad.d)}.`, `It fails on level ${numE(bad.d)}.`], { k: answer ? D : bad.d, x: bad ? bad.x : [] });
    push(1, ["Chỉ so hai con của cùng một nút?", "Compare only the two children of a node?"], cous ? [`Sẽ bỏ sót: ${bad.pv} và ${bad.v} đứng cạnh nhau trên tầng nhưng <b>khác nút cha</b>.`, `That misses it: ${bad.pv} and ${bad.v} are neighbors on the level but have <b>different parents</b>.`] : ["Bỏ sót hai nút đứng cạnh nhau trên tầng mà <b>khác nút cha</b>.", "It misses neighbors on a level that have <b>different parents</b>."], { k: 0, x: cous ? bad.x : [] });
    push(2, ["Đi từng tầng, trái sang phải", "Go level by level, left to right"], ["Đi theo chiều rộng cho đúng thứ tự này. Mỗi tầng chỉ cần nhớ <b>số đứng ngay trước</b>.", "A breadth-first walk gives exactly this order. On each level just remember <b>the previous value</b>."], { k: 0, lines: [0] });
    if (sm) for (let d = 0; d < D && (!bad || d <= bad.d); d++) { const vs = lv[d].map((i) => N[i].v), b = bad && bad.d === d; push(2, [`Tầng ${d}: ${b ? "sai ✗" : "đúng ✓"}`, `Level ${d}: ${b ? "wrong ✗" : "right ✓"}`], b ? (bad.t ? [`Cần ${d % 2 ? "giảm" : "tăng"}, mà sau ${bad.pv} lại là <b>${bad.v}</b>.`, `It must go ${d % 2 ? "down" : "up"}, but after ${bad.pv} comes <b>${bad.v}</b>.`] : [`Cần toàn số ${d % 2 ? "chẵn" : "lẻ"}, mà có <b>${bad.v}</b>.`, `All must be ${d % 2 ? "even" : "odd"}, but there is <b>${bad.v}</b>.`]) : [`Cần ${d % 2 ? "chẵn, giảm" : "lẻ, tăng"}: ${vs.join(d % 2 ? " > " : " &lt; ")}.`, `Must be ${d % 2 ? "even, decreasing" : "odd, increasing"}: ${vs.join(d % 2 ? " > " : " &lt; ")}.`], { k: b ? d : d + 1, lv: d, vs, x: b ? bad.x : [], bk: b ? bad.k : null, bt: b ? bad.t : null, lines: b ? [1, d % 2 ? 3 : 2, 4] : [1, d % 2 ? 3 : 2, 5] }); } else push(2, ["Kiểm tra từng tầng", "Check each level"], ["Sai một chỗ là dừng ngay.", "One mistake and we stop."], { k: 0, x: [], lines: [1, 2, 3, 4, 5] });
    end(answer ? ["Mọi tầng đúng luật: <b>true</b>.", "Every level obeys: <b>true</b>."] : [`Tầng ${num(bad.d)} sai: <b>false</b>.`, `Level ${numE(bad.d)} fails: <b>false</b>.`], ["Mỗi nút xét một lần: <b>O(n)</b>.", "Each node is checked once: <b>O(n)</b>."], ["Luật nói về <b>cả tầng</b>? Duyệt theo chiều rộng, từng tầng một.", "A rule about <b>whole levels</b>? Walk breadth-first, one level at a time."], { k: answer ? D : bad.d, x: bad ? bad.x : [], lines: [answer ? 6 : 4] });
    return { answer, steps, N: sm ? N : [], rk, n, D, sm, answer };
  },

  draw(st, g, { N, rk, n, D, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(44, (W - 16) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(9.5, Math.min(16, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 40, x = st.x || []; N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(rk[t.p]), Y(N[t.p].d), X(rk[i]), Y(t.d), { c: "soft", w: 1.7 }); }); N.forEach((t, i) => { const bd = x.includes(i), ok = t.d < st.k; g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: Math.min(15, r + 1.5), bold: true, r, c: bd ? "red" : ok ? "g2" : st.lv === t.d ? "g1" : t.d % 2 ? "g3" : "g0", fill: "tint", on: bd || st.lv === t.d }); }); y = Y(D - 1) + r + 10; if (st.vs) { note("lv", st.lv % 2 ? ["chẵn, giảm dần →", "even, decreasing →"] : ["lẻ, tăng dần →", "odd, increasing →"], { size: 14, c: st.lv % 2 ? "g3" : "g0", bold: true }); cells("l", st.vs.map(String), (v, i) => (st.bk == null ? "g2" : i === st.bk || (st.bt && i === st.bk - 1) ? "red!" : i < st.bk ? "g2" : ""), { idx: false, max: 42, h: 32, size: 17 }); } }
    if (st.done) ans(answer ? ["Đúng luật: true", "Obeys: true"] : ["Sai luật: false", "Breaks it: false"]);
    g.text("floor", 0, y, "");
  },
};
