const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2498, Frog Jump II. Arcs above are the way there, arcs below the way back. Whichever direction uses a stone, the other must jump over it, so every gap between stones two apart is unavoidable, and alternating stones achieves exactly that. Viewers play, pause, step or scrub, switch language, change speed and try random stone positions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 3, 5, 9, 12, 14, 20]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 2, 5, 6, 7]] },
    ex1: { name: ["Chỉ có hai hòn đá", "Only two stones"], input: [[0, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let p = 0; return [[0, ...arr(r(1, 8), () => (p += r(1, 8)))]];
  },
  code: [
    ["xa nhất = đá[1] − đá[0]", "longest = stone[1] − stone[0]"],
    ["với i từ 2 tới n − 1:", "for i from 2 to n − 1:"],
    ["    xa nhất = max(xa nhất,   đá[i] − đá[i − 2])", "    longest = max(longest,   stone[i] − stone[i − 2])"],
    ["trả về xa nhất", "return longest"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let answer = A[1] - A[0]; const T = []; for (let i = 2; i < n; i++) { const d = A[i] - A[i - 2], up = d > answer; answer = Math.max(answer, d); T.push({ i, d, up, a: answer }); } const sm = n <= 11 && A[n - 1] <= 120;
    const go = [], back = []; for (let i = 0; i < n; i += 2) go.push(i); if (go[go.length - 1] !== n - 1) go.push(n - 1); const od = []; for (let i = 1; i < n - 1; i += 2) od.push(i); back.push(0, ...od, n - 1);
    const all = Array.from({ length: n }, (_, i) => i);
    push(0, ["Ếch đi rồi quay về", "The frog goes there and back"], ["Mỗi hòn đá giữa chỉ đặt chân <b>một lần</b>. Làm cho bước nhảy dài nhất <b>ngắn nhất có thể</b>.", "Each middle stone is used <b>at most once</b>. Make the longest jump <b>as short as possible</b>."], {});
    push(0, [`Rút được xuống còn ${num(answer)}`, `It can be brought down to ${numE(answer)}`], ["Cung trên là lúc đi, cung dưới là lúc về.", "Arcs above go there, arcs below come back."], { go, back, m: answer });
    push(1, ["Đi qua mọi hòn rồi nhảy về?", "Visit every stone, then leap back?"], n > 2 ? [`Hết đá để về, phải nhảy một phát dài <b>${num(A[n - 1] - A[0])}</b>.`, `No stone is left for the return: one leap of <b>${numE(A[n - 1] - A[0])}</b>.`] : ["Chỉ có hai hòn thì đành vậy. Có nhiều hòn hơn thì rất phí.", "With two stones there is no choice. With more it is a waste."], { go: all, back: [0, n - 1], bad: n > 2, m: A[n - 1] - A[0] });
    push(2, ["Mỗi hòn chỉ thuộc một chiều", "Each stone serves one direction"], n > 2 ? ["Chiều nào không dùng hòn i − 1 thì phải <b>nhảy qua nó</b>, tức một bước dài ít nhất đá[i] − đá[i − 2].", "The direction that skips stone i − 1 must <b>jump over it</b>: at least stone[i] − stone[i − 2]."] : ["Ở đây không có hòn giữa nào, chỉ có một khoảng.", "Here there is no middle stone, only one gap."], { lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Qua hòn ${A[t.i - 1]}: dài ${t.d}`, `Over stone ${A[t.i - 1]}: ${t.d}`], [`${A[t.i]} − ${A[t.i - 2]} = ${t.d}. ${t.up ? `Xa nhất mới: <b>${t.a}</b>.` : `Vẫn là <b>${t.a}</b>.`}`, `${A[t.i]} − ${A[t.i - 2]} = ${t.d}. ${t.up ? `New longest: <b>${t.a}</b>.` : `Still <b>${t.a}</b>.`}`], { tr: t.i, a: t.a, up: t.up, lines: [1, 2] })); else push(2, ["Xét mọi bộ ba hòn liền nhau", "Check every three neighbours"], ["Lấy khoảng lớn nhất.", "Keep the largest gap."], { lines: [1, 2] });
    push(2, ["Đi hòn chẵn, về hòn lẻ", "Even stones there, odd stones back"], [`Mọi bước chỉ vượt qua <b>nhiều nhất một hòn</b>, nên không bước nào quá ${num(answer)}. Vậy đạt được.`, `Every jump skips <b>at most one stone</b>, so none exceeds ${numE(answer)}. The bound is reached.`], { go, back, m: answer, lines: [3] });
    end([`Bước dài nhất: <b>${num(answer)}</b>.`, `The longest jump: <b>${numE(answer)}</b>.`], ["Một lượt qua các hòn đá: <b>O(n)</b>.", "One pass over the stones: <b>O(n)</b>."], ["Tìm <b>điều không tránh được</b>, rồi chỉ ra cách đạt đúng nó.", "Find what is <b>unavoidable</b>, then show a way that meets it."], { go, back, m: answer, lines: [3] });
    return { answer, steps, A, n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hai bờ quá xa để vẽ)", "(stones too far apart to draw)"]); else { y += 72; const L = A[n - 1], X = (i) => 16 + (A[i] / L) * (W - 32), ly = y; g.line("ax", 4, ly, W - 4, ly, { c: "soft", w: 1.4 }); let last = -99; A.forEach((v, i) => { const gi = st.go && st.go.includes(i), bi = st.back && st.back.includes(i), end0 = i === 0 || i === n - 1, mid = st.tr && i === st.tr - 1, ends = st.tr && (i === st.tr || i === st.tr - 2); g.box("s" + i, X(i), ly, 16, 16, { r: 8, c: mid ? "red" : ends ? "g1" : end0 ? "g2" : gi ? "g0" : bi ? "g3" : "soft", fill: "solid" }); if (i === n - 1 || (X(i) - last > 16 && X(n - 1) - X(i) > 16)) { g.text("v" + i, X(i), ly + 78, String(v), { size: 12.5, bold: true, c: mid ? "red" : ends ? "g1" : "soft" }); last = X(i); } }); const arc = (k, a, b, dn, c, w, lab) => { const xa = X(a), xb = X(b), bd = Math.min(40, 9 + (xb - xa) * 0.28), o = 9; g.line(k, dn ? xb : xa, ly + (dn ? o : -o), dn ? xa : xb, ly + (dn ? o : -o), { c, w, bend: dn ? bd : bd, arrow: true }); if (lab && xb - xa > 12) g.text(k + "t", (xa + xb) / 2, ly + (dn ? 1 : -1) * (o + bd + 9), String(A[b] - A[a]), { size: 12.5, bold: true, c }); }; if (st.go) for (let j = 1; j < st.go.length; j++) { const a = st.go[j - 1], b = st.go[j], mx = A[b] - A[a] === st.m; arc("g" + j, a, b, false, mx && !st.bad ? "g1" : "g0", mx && !st.bad ? 3.2 : 2, st.go.length < 7); } if (st.back) for (let j = 1; j < st.back.length; j++) { const a = st.back[j - 1], b = st.back[j], mx = A[b] - A[a] === st.m; arc("b" + j, a, b, true, st.bad ? "red" : mx ? "g1" : "g3", mx ? 3.2 : 2, true); } if (st.tr) { arc("tr", st.tr - 2, st.tr, false, "g1", 3, true); } y = ly + 92; if (st.a != null) chips("z", [[`xa nhất: ${st.a}`, `longest: ${st.a}`]], () => "g2" + (st.up ? "!" : ""), { size: 13.5 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
