const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3144, Minimum Substring Partition of Equal Character Frequency. For every prefix, grow the last piece to the left and test it at once: it is balanced exactly when its largest count times its number of letters equals its length. Viewers play, pause, step or scrub, switch language, change speed and try random short words over few letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabbcabc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["fabccddg"] },
    ex1: { name: ["Cả chuỗi đã cân bằng", "The whole word is balanced"], input: ["abcabc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const q = r(2, 4); return [arr(r(5, 9), () => "abcd"[r(0, q - 1)]).join("")];
  },
  code: [
    ["ít[0] = 0", "few[0] = 0"],
    ["với mỗi tiền tố dài i:", "for each prefix of length i:"],
    ["    với j từ i − 1 lùi về 0          (mảnh cuối là s[j … i − 1]):", "    for j from i − 1 down to 0          (last piece is s[j … i − 1]):"],
    ["        thêm chữ s[j]:   cập nhật số chữ khác nhau và số đếm lớn nhất", "        add letter s[j]:   update the distinct letters and the largest count"],
    ["        số đếm lớn nhất × số chữ khác nhau = độ dài mảnh:", "        largest count × distinct letters = length of the piece:"],
    ["            ít[i] = min(ít[i],   ít[j] + 1)", "            few[i] = min(few[i],   few[j] + 1)"],
    ["trả về ít[n]", "return few[n]"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 12, D = new Int32Array(n + 1).fill(n), F = Array(n + 1).fill(0), T = []; D[0] = 0; for (let i = 1; i <= n; i++) { const C = new Int32Array(26); let ds = 0, mx = 0, J = [], bm = 0, bd = 0; for (let j = i - 1; j >= 0; j--) { const c = s.charCodeAt(j) - 97; if (!C[c]) ds++; C[c]++; mx = Math.max(mx, C[c]); if (mx * ds === i - j) { if (sm) J.push(j); if (D[j] + 1 < D[i] || J.length === 1 && sm && D[j] + 1 <= D[i]) { D[i] = D[j] + 1; F[i] = j; bm = mx; bd = ds; } } } if (sm) T.push({ i, J, f: F[i], bm, bd, D: [...D].map((v, q) => (q <= i ? v : null)) }); } const answer = D[n], cut = []; for (let i = n; i > 0; i = F[i]) cut.unshift(i); const pcs = sm ? cut.map((e, z) => s.slice(z ? cut[z - 1] : 0, e)) : [];
    push(0, ["Cắt thành ít mảnh cân bằng nhất", "Cut into the fewest balanced pieces"], ["Mảnh cân bằng: mọi chữ có mặt <b>xuất hiện cùng số lần</b>, như “aabb”.", "Balanced: every letter present <b>appears equally often</b>, as in “aabb”."], {});
    push(0, [`Ít nhất ${num(answer)} mảnh`, `At least ${numE(answer)} piece${es(answer)}`], sm ? [`Cắt thành <b>${pcs.join(" | ")}</b>.`, `Cut it as <b>${pcs.join(" | ")}</b>.`] : ["Mỗi mảnh đều cân bằng.", "Each piece is balanced."], { cut: sm ? cut : null });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], ["Có <b>2ⁿ⁻¹</b> cách cắt.", "There are <b>2ⁿ⁻¹</b> ways."], {});
    push(2, ["Nhìn vào mảnh cuối cùng", "Look at the last piece"], ["Mảnh cuối cân bằng thì phần trước nó đã có đáp án. Thử nhanh: <b>số đếm lớn nhất × số chữ khác nhau = độ dài</b>.", "If the last piece is balanced, the part before it is already solved. Quick test: <b>largest count × distinct letters = length</b>."], { D: sm ? T[0].D.map((v, q) => (q ? null : 0)) : null, lines: [0, 4] });
    T.forEach((t) => { const p = s.slice(t.f, t.i); push(2, [`${t.i} chữ đầu: ít nhất ${num(t.D[t.i])} mảnh`, `First ${t.i} letter${es(t.i)}: ${numE(t.D[t.i])} piece${es(t.D[t.i])}`], [`Mảnh cuối “${p}”: ${t.bm} × ${t.bd} = <b>${t.bm * t.bd}</b>, cân bằng. ${t.D[t.f]} + 1 = <b>${t.D[t.i]}</b>.`, `Last piece “${p}”: ${t.bm} × ${t.bd} = <b>${t.bm * t.bd}</b>, balanced. ${t.D[t.f]} + 1 = <b>${t.D[t.i]}</b>.`], { ...t, lines: [1, 2, 3, 4, 5] }); }); if (!sm) push(2, ["Kéo dài mảnh cuối về bên trái", "Grow the last piece to the left"], ["Mỗi bước chỉ thêm một chữ.", "Each step adds one letter."], { lines: [1, 2, 3, 4, 5] });
    end([`Ít nhất <b>${num(answer)}</b> mảnh.`, `At least <b>${numE(answer)}</b> piece${es(answer)}.`], ["Mỗi cặp (i, j) một bước: <b>O(n²)</b>.", "One step per pair (i, j): <b>O(n²)</b>."], ["Cắt chuỗi thành ít mảnh nhất? Hỏi <b>mảnh cuối cùng</b> bắt đầu ở đâu.", "Fewest pieces of a string? Ask where <b>the last piece</b> starts."], { cut: sm ? cut : null, D: sm ? [...D] : null, lines: [6] });
    return { answer, steps, s, n, sm };
  },

  draw(st, g, { s, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { const co = ["g0", "g1", "g3", "g4"], u = Math.min(44, (W - 6) / (n + 1)), B = (q) => W / 2 + (q - n / 2) * u, y0 = y + 20, pc = (i) => { let z = 0; while (st.cut[z] <= i) z++; return z; }; for (let i = 0; i < n; i++) g.box("s" + i, B(i) + u / 2, y0, u - 4, 36, { t: s[i], size: 18, bold: true, r: 6, ...look(st.cut ? co[pc(i) % 4] : st.i ? (i >= st.i ? "-" : i >= st.f ? "g1!" : "g0") : "") }); (st.cut || []).slice(0, -1).forEach((q) => g.line("c" + q, B(q), y0 - 26, B(q), y0 + 26, { c: "red", w: 2.4, dash: true, layer: 2 })); y = y0 + 22; if (st.D) { y += 4; note("dn", ["ít mảnh nhất cho phần đứng trước mỗi khe:", "fewest pieces before each gap:"], { size: 13 }); const y1 = y + 14 + (st.i ? 24 : 0); st.D.forEach((v, q) => g.box("d" + q, B(q), y1, u - 5, 28, { t: v == null ? "" : v, size: 15, bold: true, r: 5, ...look(v == null ? "-" : st.done ? (q === n ? "g2#" : st.cut.includes(q) || !q ? "g2" : "") : q === st.i ? "g1!" : q === st.f && st.i ? "g2!" : st.J && st.J.includes(q) ? "g2~" : "") })); if (st.i) g.line("e", B(st.f), y1 - 15, B(st.i), y1 - 15, { c: "g2", w: 2.4, arrow: true, bend: 9 + 1.6 * (st.i - st.f), layer: 2 }); y = y1 + 20; } }
    if (st.done) ans([`${answer} mảnh`, `${answer} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
