const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2826, Sorting Three Groups. With only the values 1, 2 and 3, what is kept is a block of ones, then twos, then threes. So three running numbers suffice: the fewest removals while standing in each block. The table fills one column per element. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of 1, 2 and 3.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 1, 3, 2, 2, 3, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 3, 2, 1]] },
    ex1: { name: ["Đã sắp sẵn", "Already sorted"], input: [[2, 2, 2, 2, 3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 3))];
  },
  code: [
    ["f1 = f2 = f3 = 0          (số lần xóa ít nhất khi đang ở khối 1, 2, 3)", "f1 = f2 = f3 = 0          (fewest removals while in block 1, 2, 3)"],
    ["với mỗi số x:", "for each number x:"],
    ["    f1 mới = f1 + (x khác 1)", "    new f1 = f1 + (x is not 1)"],
    ["    f2 mới = min(f1, f2) + (x khác 2)", "    new f2 = min(f1, f2) + (x is not 2)"],
    ["    f3 mới = min(f1, f2, f3) + (x khác 3)", "    new f3 = min(f1, f2, f3) + (x is not 3)"],
    ["trả về min(f1, f2, f3)", "return min(f1, f2, f3)"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, F = [[0, 0, 0]], U = []; for (const x of A) { const p = F.at(-1), u = [0, p[0] <= p[1] ? 0 : 1, 0]; u[2] = p[0] <= p[1] && p[0] <= p[2] ? 0 : p[1] <= p[2] ? 1 : 2; U.push(u); F.push([0, 1, 2].map((v) => p[u[v]] + (x === v + 1 ? 0 : 1))); } const L = F[n], answer = Math.min(...L), K = []; let v = L.indexOf(answer); const path = []; for (let i = n - 1; i >= 0; i--) { path.unshift(v); if (A[i] === v + 1) K.unshift(i); v = U[i][v]; } const col = (c) => [0, 1, 2].map((r) => F.slice(1).map((f, i) => (i < c ? f[r] : "")));
    push(0, ["Xóa ít nhất để mảng không giảm", "Remove few so the rest never falls"], ["Mảng chỉ có các số <b>1, 2, 3</b>. Mỗi thao tác xóa một số.", "The array holds only <b>1, 2, 3</b>. Each operation removes one number."], {});
    push(0, [`Ít nhất ${answer} lần xóa`, `At least ${answer} removal${es(answer)}`], sm ? [`Giữ lại <b>${K.map((i) => A[i]).join(", ")}</b>.`, `Keep <b>${K.map((i) => A[i]).join(", ")}</b>.`] : ["Giữ lại dãy không giảm dài nhất.", "Keep the longest non-decreasing part."], { K });
    push(1, ["Gặp chỗ giảm thì xóa luôn?", "Remove wherever it drops?"], ["Không rõ nên xóa số <b>đứng trước hay đứng sau</b>. Thử hết thì có 2ⁿ cách.", "It is unclear whether to drop the <b>earlier or the later</b> one. Trying all means 2ⁿ ways."], {});
    push(2, ["Phần giữ lại: khối 1, khối 2, khối 3", "What stays: ones, twos, threes"], ["Chỉ cần nhớ đang ở <b>khối nào</b>, và đã xóa ít nhất bao nhiêu để tới đó.", "Remember only <b>which block</b> we are in, and the fewest removals to get there."], { tb: true, c: 0, lines: [0] });
    if (sm) A.forEach((x, i) => { const f = F[i + 1], p = F[i]; push(2, [`Gặp số ${x}`, `Number ${x}`], [`Ở khối ${x} thì <b>giữ</b>: lấy ${x === 1 ? "f1" : "số nhỏ nhất từ khối 1 tới " + x} trước đó, được ${f[x - 1]}. Hai khối kia phải <b>xóa, +1</b>.`, `In block ${x} it is <b>kept</b>: take ${x === 1 ? "the earlier f1" : "the smallest among blocks 1 to " + x}, giving ${f[x - 1]}. The other two <b>remove it, +1</b>.`], { tb: true, c: i + 1, i, u: U[i], lines: [1, 2, 3, 4] }); }); else push(2, ["Cập nhật ba số cho mỗi phần tử", "Update three numbers per element"], ["Giữ nếu đúng khối, không thì +1.", "Keep it if it fits the block, else +1."], { lines: [1, 2, 3, 4] });
    end([`min(${L.join(", ")}) = <b>${answer}</b>.`, `min(${L.join(", ")}) = <b>${answer}</b>.`], ["Ba phép tính mỗi số: <b>O(n)</b>.", "Three updates per number: <b>O(n)</b>."], ["Ít giá trị khác nhau? Lấy chính <b>giá trị cuối</b> làm trạng thái.", "Few different values? Use the <b>last value</b> as the state."], { tb: true, c: n, K, fin: true, lines: [5] });
    return { answer, steps, A, sm, F: sm ? F : [], path, n, answer };
  },

  draw(st, g, { A, sm, F, path, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const col = (v) => ["g0", "g1", "g3"][v - 1], sw = 54, O = { side: null, sw, max: 40, h: 28, size: 14, top: false }; table("a", [A], (v, _, i) => (st.K ? (st.K.includes(i) ? "g2!" : "red~") : st.i != null ? (i === st.i ? col(v) + "!" : i > st.i ? "-" : col(v)) : col(v)), { sw, max: 40, h: 30, size: 15, side: [["mảng", "array"]] }); if (st.tb) { y += 4; table("t", [0, 1, 2].map((r) => A.map((_, i) => (i < st.c ? F[i + 1][r] : ""))), (v, r, i) => (v === "" ? "~" : st.fin ? (r === path[i] ? (A[i] === r + 1 ? "g2!" : "red") : "-") : i === st.i ? (A[i] === r + 1 ? "g2!" : "g4") : i === st.i - 1 && st.u.includes(r) ? "g0!" : ""), { sw, max: 40, h: 28, size: 14, side: [1, 2, 3].map((v) => [`khối ${v}`, `block ${v}`]) }); note("nn", st.fin ? ["lục: giữ; đỏ: xóa, theo đường tốt nhất", "green: kept; red: removed, along the best way"] : ["lục: giữ số này; xanh: giá trị được lấy từ trước", "green: number kept; blue: value it came from"], { size: 12.5 }); } }
    if (st.done) ans([`${answer} lần xóa`, `${answer} removal${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
