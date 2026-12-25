const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3107, Minimum Operations to Make Median of Array Equal to K. Sort first. To pull the median down to k, everything on its left that is still above k must come down too, and to push it up the same happens on the right. Walk from the middle and stop early. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and a target median.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 3, 7, 5, 8, 6, 2], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 5, 6, 8, 5], 7] },
    ex1: { name: ["Trung vị đã đúng", "The median is already right"], input: [[1, 2, 3, 4, 5, 6], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(1, 10)), r(1, 10)];
  },
  code: [
    ["sắp xếp mảng,     m = n / 2          (vị trí trung vị)", "sort the array,     m = n / 2          (place of the median)"],
    ["số[m] > k:   đi từ m sang trái,   khi số còn > k:", "nums[m] > k:   go left from m,   while the number is > k:"],
    ["    tổng += số − k", "    total += number − k"],
    ["số[m] < k:   đi từ m sang phải,   khi số còn < k:", "nums[m] < k:   go right from m,   while the number is < k:"],
    ["    tổng += k − số", "    total += k − number"],
    ["trả về tổng", "return total"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), n = S.length, m = n >> 1, sm = n <= 9 && Math.max(k, ...S) <= 40, C = [...S], T = [], dir = S[m] > k ? -1 : S[m] < k ? 1 : 0; let answer = 0, i = m; if (dir) for (; i >= 0 && i < n && (dir < 0 ? S[i] > k : S[i] < k); i += dir) { const c = Math.abs(S[i] - k); answer += c; C[i] = k; if (sm) T.push({ i, c, C: [...C], t: answer }); } const stop = i;
    push(0, [`Làm cho trung vị bằng ${num(k)}`, `Make the median equal to ${numE(k)}`], ["Mỗi thao tác tăng hoặc giảm một số <b>đi 1</b>. Số lượng chẵn thì lấy số giữa <b>lớn hơn</b>.", "An operation changes a number <b>by 1</b>. For an even length take the <b>larger</b> middle."], { L: sm ? A : null });
    push(0, [`Ít nhất ${num(answer)} thao tác`, `At least ${numE(answer)} operation${es(answer)}`], [answer ? "Vạch đỏ là k. Các cột xanh lá đã được sửa." : "Trung vị đã bằng k.", answer ? "The red line is k. Green bars were changed." : "The median equals k already."], { L: sm ? C : null, so: true, G: sm ? S : null, dn: true });
    push(1, ["Chỉ sửa số ở giữa?", "Change only the middle one?"], ["Sai: đổi nó xong thì <b>thứ tự thay đổi</b>, số khác lại thành trung vị.", "Wrong: once it changes, <b>the order changes</b> and another number is the median."], { L: sm ? S : null, so: true, md: true });
    push(2, [`Sắp xếp: trung vị là ${num(S[m])}`, `Sort: the median is ${numE(S[m])}`], dir < 0 ? [`Phải hạ xuống ${num(k)}. Mọi số <b>bên trái còn lớn hơn ${num(k)}</b> cũng phải hạ, nếu không chúng sẽ chen lên.`, `It must come down to ${numE(k)}. Numbers <b>on the left still above ${numE(k)}</b> must follow, or they would overtake it.`] : dir > 0 ? [`Phải nâng lên ${num(k)}. Mọi số <b>bên phải còn nhỏ hơn ${num(k)}</b> cũng phải nâng.`, `It must rise to ${numE(k)}. Numbers <b>on the right still below ${numE(k)}</b> must follow.`] : ["Đã đúng bằng k, <b>không cần làm gì</b>.", "It equals k already, <b>nothing to do</b>."], { L: sm ? S : null, so: true, md: true, t: 0, lines: [0] });
    T.forEach((t) => push(2, [`${S[t.i]} → ${k}: tốn ${num(t.c)}`, `${S[t.i]} → ${k}: costs ${numE(t.c)}`], t.i === m ? ["Đây là <b>trung vị</b>.", "This is <b>the median</b>."] : [dir < 0 ? `Số này vẫn <b>lớn hơn ${k}</b>.` : `Số này vẫn <b>nhỏ hơn ${k}</b>.`, dir < 0 ? `This one is still <b>above ${k}</b>.` : `This one is still <b>below ${k}</b>.`], { L: t.C, G: S, so: true, i: t.i, t: t.t, lines: dir < 0 ? [1, 2] : [3, 4] })); if (!sm && dir) push(2, ["Sửa từ giữa đi ra", "Fix from the middle outward"], ["Dừng khi gặp số đã ổn.", "Stop at the first number that is fine."], { lines: dir < 0 ? [1, 2] : [3, 4] });
    if (sm && dir && stop >= 0 && stop < n) push(2, [`Gặp ${S[stop]}: dừng`, `Reaching ${S[stop]}: stop`], [`Nó đã ở <b>đúng phía</b> của ${k}. Mảng đã sắp xếp nên các số sau cũng vậy.`, `It is on <b>the right side</b> of ${k}. The array is sorted, so the rest are too.`], { L: C, G: S, so: true, st: stop, t: answer, lines: [dir < 0 ? 1 : 3] });
    end([`Ít nhất <b>${num(answer)}</b> thao tác.`, `At least <b>${numE(answer)}</b> operation${es(answer)}.`], ["Chủ yếu là sắp xếp: <b>O(n log n)</b>.", "Mostly sorting: <b>O(n log n)</b>."], ["Trung vị là chuyện <b>thứ hạng</b>. Sửa đúng những số chen sai phía.", "The median is about <b>rank</b>. Fix exactly the numbers on the wrong side."], { L: sm ? C : null, G: sm ? S : null, so: true, dn: true, t: answer, lines: [5] });
    return { answer, steps, A, k, n, m, sm, mx: sm ? Math.max(k, ...S) : 0 };
  },

  draw(st, g, { A, k, n, m, sm, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const L = st.L, G = st.G, H = 130, u = Math.min(42, (W - 40) / n), X = (i) => W / 2 - 8 + (i - (n - 1) / 2) * u, yb = y + H + 8, h = (v) => (v / mx) * H; L.forEach((v, i) => { if (G && G[i] !== v) g.box("gh" + i, X(i), yb - h(Math.max(G[i], v)) / 2, u - 6, h(Math.max(G[i], v)), { t: "", r: 4, ...look("~") }); const ch = G && G[i] !== v; g.box("b" + i, X(i), yb - h(v) / 2, u - 6, h(v), { t: "", r: 4, ...look(i === st.i ? "g1!" : i === st.st ? "g3!" : ch ? "g2" : st.md && i === m ? "g1!" : "g0") }); g.text("v" + i, X(i), yb + 12, v, { size: 15, bold: true, c: "ink" }); }); const yk = yb - h(k); g.line("k", X(0) - u / 2 - 2, yk, X(n - 1) + u / 2 + 6, yk, { c: "red", w: 2, dash: true, layer: 2 }); g.text("kt", X(n - 1) + u / 2 + 18, yk, "k", { size: 14, bold: true, c: "red" }); y = yb + 24; if (st.so) { g.text("mm", X(m), y + 4, ["▲ giữa", "▲ middle"], { size: 12, c: "g1", bold: true }); y += 16; } if (st.t != null) chips("t", [[`tổng: ${st.t}`, `total: ${st.t}`]], () => "g4"); }
    if (st.done) ans([`${answer} thao tác`, `${answer} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
