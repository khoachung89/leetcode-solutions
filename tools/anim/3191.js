const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3191, Minimum Operations to Make Binary Array Elements Equal to One I. Only the window that starts at the first number can change it, so that choice is forced, and then the next one is forced too. Flip whenever a zero is met and check the last two numbers at the end. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays, mostly solvable.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 1, 0, 1, 0, 0, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 1, 1, 0, 0]] },
    ex1: { name: ["Không làm được", "Impossible"], input: [[0, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9), a = arr(n, () => 1); for (let i = 0; i + 2 < n; i++) if (r(0, 1)) for (let j = i; j < i + 3; j++) a[j] ^= 1; if (r(0, 4) === 0) a[r(0, n - 1)] ^= 1; return [a];
  },
  code: [
    ["lần = 0", "ops = 0"],
    ["với i từ 0 tới n − 3:", "for i from 0 to n − 3:"],
    ["    số[i] = 0:   đảo số[i], số[i+1], số[i+2],     lần += 1", "    nums[i] = 0:   flip nums[i], nums[i+1], nums[i+2],     ops += 1"],
    ["    số[i] = 1:   không được đụng tới nữa", "    nums[i] = 1:   leave it alone"],
    ["hai số cuối đều là 1:   trả về lần", "the last two are both 1:   return ops"],
    ["nếu không:   trả về −1", "otherwise:   return −1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, C = [...A], F = [], T = []; let c = 0; for (let i = 0; i + 2 < n; i++) { const z = !C[i], bf = sm ? [...C] : null; if (z) { for (let j = i; j < i + 3; j++) C[j] ^= 1; c++; if (sm) F.push(i); } if (sm) T.push({ i, z, C: [...C], F: [...F], c }); } const ok = C[n - 2] === 1 && C[n - 1] === 1, answer = ok ? c : -1;
    push(0, ["Đảo ba số liền nhau mỗi lần", "Flip three neighbors at a time"], ["0 thành 1, 1 thành 0. Làm cho tất cả thành 1 với <b>ít lần nhất</b>.", "0 becomes 1 and 1 becomes 0. Turn all into 1 with <b>the fewest</b> operations."], {});
    push(0, ok ? [`Ít nhất ${num(answer)} lần đảo`, `At least ${numE(answer)} flip${es(answer)}`] : ["Không làm được: −1", "It cannot be done: −1"], ok ? [answer ? "Mỗi thanh cam là một lần đảo ba số." : "Mảng đã toàn số 1.", answer ? "Each orange bar is one flip of three numbers." : "The array is all ones already."] : ["Luôn còn sót số 0.", "Some 0 always remains."], ok ? { F } : {});
    push(1, ["Thử mọi trạng thái của mảng?", "Search over all states?"], ["Có tới <b>2ⁿ</b> trạng thái.", "There are up to <b>2ⁿ</b> of them."], {});
    push(2, ["Ai sửa được số đầu tiên?", "Who can repair the first number?"], ["Chỉ cửa sổ <b>bắt đầu tại nó</b>. Vậy là 0 thì bắt buộc đảo, là 1 thì bắt buộc không.", "Only the window <b>starting there</b>. So a 0 forces a flip, and a 1 forbids it."], { C: sm ? A : null, F: [], c: 0, lines: [0] });
    T.forEach((t) => push(2, t.z ? [`Vị trí ${t.i} là 0: phải đảo`, `Position ${t.i} is 0: must flip`] : [`Vị trí ${t.i} là 1: để yên`, `Position ${t.i} is 1: leave it`], t.z ? [`Đảo ba số từ ${t.i} tới ${t.i + 2}. Vị trí ${t.i} <b>đã chốt</b>.`, `Flip ${t.i} to ${t.i + 2}. Position ${t.i} <b>is settled</b>.`] : ["Các cửa sổ sau <b>không chạm tới nó</b> nữa.", "Later windows <b>never touch it</b> again."], { ...t, lines: t.z ? [1, 2] : [1, 3] })); if (!sm) push(2, ["Đi từ trái, gặp 0 thì đảo", "Go left to right, flip at each 0"], ["Mọi quyết định đều bị ép.", "Every decision is forced."], { lines: [1, 2, 3] });
    push(2, ["Xem hai số cuối", "Check the last two"], ok ? ["Cả hai đều là 1: <b>xong</b>.", "Both are 1: <b>done</b>."] : ["Còn số 0 mà <b>không cửa sổ nào sửa được</b> nữa.", "A 0 remains that <b>no window can repair</b>."], { C: sm ? [...C] : null, F, c, lst: true, lines: ok ? [4] : [5] });
    end(ok ? [`Ít nhất <b>${num(answer)}</b> lần đảo.`, `At least <b>${numE(answer)}</b> flip${es(answer)}.`] : ["Trả về <b>−1</b>.", "Return <b>−1</b>."], ["Mỗi vị trí xét một lần: <b>O(n)</b>.", "Each position once: <b>O(n)</b>."], ["Tìm phần tử <b>chỉ có một cách sửa</b>. Từ đó mọi bước sau đều bị ép.", "Find the element with <b>only one repair</b>. From there every step is forced."], { C: sm ? [...C] : null, F, lines: [ok ? 4 : 5] });
    return { answer, steps, A, n, sm, ok };
  },

  draw(st, g, { A, n, sm, ok, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const X = cells("a", A, (v) => (v ? "g0" : ""), { max: 42, h: 34 }); if (st.F) { const F = st.F, b0 = y; F.forEach((p, q) => { g.box("f" + p, X.X(p + 1), b0 + 8 + (p % 3) * 15, X.X(p + 2) - X.X(p) + X.c - 2, 10, { t: "", r: 4, ...look(p === st.i ? "g1#" : "g1") }); }); y = b0 + 50; } if (st.C) { note("nc", ["sau các lần đảo:", "after the flips:"], { size: 13 }); cells("c", st.C, (v, i) => (st.done || st.lst ? (st.lst && i < n - 2 ? "g2-" : v ? "g2" + (st.lst ? "!" : "") : "red!") : st.i != null && i <= st.i ? (i === st.i ? "g2!" : "g2") : st.z && i <= st.i + 2 && i > st.i ? "g1" : v ? "g0" : ""), { max: 42, h: 34, idx: false }); } if (st.c != null) chips("z", [[`số lần đảo: ${st.c}`, `flips: ${st.c}`]], () => "g4"); }
    if (st.done) ans(ok ? [`${answer} lần đảo`, `${answer} flip${answer === 1 ? "" : "s"}`] : ["−1", "−1"]);
    g.text("floor", 0, y, "");
  },
};
