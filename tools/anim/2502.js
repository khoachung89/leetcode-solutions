const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2502, Design Memory Allocator. Memory is a row of cells, each labelled with its owner. To allocate, walk from the left counting free cells in a row; the first time the count reaches the size, that is the leftmost place. Viewers play, pause, step or scrub, switch language, change speed and try random calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["Allocator", "allocate", "allocate", "allocate", "freeMemory", "allocate", "allocate", "allocate", "freeMemory", "freeMemory"], [[9], [2, 1], [2, 2], [1, 3], [2], [3, 4], [1, 3], [2, 5], [3], [7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["Allocator", "allocate", "allocate", "allocate", "freeMemory", "allocate", "allocate", "allocate", "freeMemory", "allocate", "freeMemory"], [[10], [1, 1], [1, 2], [1, 3], [2], [3, 4], [1, 1], [1, 1], [1], [10, 2], [7]]] },
    ex1: { name: ["Trống đủ mà không liền", "Free but not in a row"], input: [["Allocator", "allocate", "allocate", "allocate", "freeMemory", "freeMemory", "allocate"], [[3], [1, 1], [1, 2], [1, 3], [1], [3], [2, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 10), o = ["Allocator"], a = [[n]]; for (let q = r(5, 9); q--;) { if (r(0, 9) < 7) { o.push("allocate"); a.push([r(1, 4), r(1, 5)]); } else { o.push("freeMemory"); a.push([r(1, 5)]); } } return [o, a];
  },
  code: [
    ["ô[0 … n − 1] = 0          (0 là trống,   khác 0 là mã đang giữ)", "cell[0 … n − 1] = 0          (0 is free,   otherwise the owner's id)"],
    ["allocate(cỡ, mã):   liền = 0", "allocate(size, id):   run = 0"],
    ["    với mỗi i:   ô[i] = 0:   liền += 1,     không thì liền = 0", "    for each i:   cell[i] = 0:   run += 1,     otherwise run = 0"],
    ["        liền = cỡ:   ghi mã vào cỡ ô vừa đếm,   trả về ô đầu", "        run = size:   write id into those cells,   return the first one"],
    ["    trả về −1", "    return −1"],
    ["freeMemory(mã):   xoá mọi ô mang mã đó,   trả về số ô", "freeMemory(id):   clear every cell with that id,   return how many"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = args[0][0], M = Array(n).fill(0), answer = [null], T = []; for (let q = 1; q < ops.length; q++) { if (ops[q] === "allocate") { const [z, id] = args[q]; let run = 0, at = -1, scan = n - 1; const lone = M.filter((v) => !v).length; for (let i = 0; i < n; i++) { run = M[i] === 0 ? run + 1 : 0; if (run === z) { at = i - z + 1; scan = i; break; } } const before = [...M]; if (at >= 0) for (let i = at; i < at + z; i++) M[i] = id; answer.push(at); T.push({ q, al: true, z, id, at, scan, M: [...M], before, free: lone }); } else { const id = args[q][0]; const hit = []; for (let i = 0; i < n; i++) if (M[i] === id) { hit.push(i); M[i] = 0; } answer.push(hit.length); T.push({ q, id, hit, M: [...M] }); } }
    const sm = n <= 12, S = T.slice(0, 12), E0 = Array(n).fill(0), last = S.length ? S[S.length - 1].M : E0, lg = S.map((t) => t.at != null ? (t.at < 0 ? "−1" : String(t.at)) : String(t.hit.length));
    push(0, ["Cấp và trả bộ nhớ", "Hand out and free memory"], [`Có ${num(n)} ô. Mỗi lần xin một đoạn <b>liền nhau, bên trái nhất</b>, rồi có lúc trả lại theo mã.`, `There ${n === 1 ? "is" : "are"} ${numE(n)} cell${es(n)}. Each request wants the <b>leftmost run</b>; later an id may free its cells.`], { M: E0 });
    push(0, ["Không đủ chỗ thì trả về −1", "No room gives −1"], ["Trả bộ nhớ thì cho biết <b>bao nhiêu ô</b> được giải phóng.", "Freeing reports <b>how many cells</b> became free."], { M: last, q: S.length });
    push(1, ["Chỉ đếm tổng số ô trống?", "Just count the free cells?"], ["Tổng đủ cũng chưa chắc được: các ô trống phải <b>liền nhau</b>.", "Even enough of them may not do: free cells must be <b>in a row</b>."], { M: last, bad: true });
    push(2, ["Mỗi ô nhớ ghi mã đang giữ nó", "Each cell stores its owner's id"], ["Chỉ có 1.000 ô và 1.000 lệnh, nên <b>quét thẳng cả dãy</b> là đủ nhanh.", "With 1,000 cells and 1,000 calls, <b>scanning the whole row</b> is fast enough."], { M: E0, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.al ? (t.at >= 0 ? [`Mã ${t.id} xin ${t.z} ô: được từ ô ${t.at}`, `Id ${t.id} wants ${t.z}: gets cell ${t.at}`] : [`Mã ${t.id} xin ${t.z} ô: không có chỗ`, `Id ${t.id} wants ${t.z}: no room`]) : [`Trả mã ${t.id}: ${t.hit.length} ô`, `Free id ${t.id}: ${t.hit.length} cell${es(t.hit.length)}`], t.al ? (t.at >= 0 ? ["Đây là đoạn đầu tiên <b>đếm đủ</b> khi đi từ trái sang.", "The first run to <b>reach the size</b> when walking from the left."] : t.free >= t.z ? [`Có ${t.free} ô trống nhưng <b>không liền nhau</b>.`, `There are ${t.free} free cells, but <b>not in a row</b>.`] : [`Chỉ còn ${t.free} ô trống.`, `Only ${t.free} cell${es(t.free)} free.`]) : t.hit.length ? ["Xoá mã ở <b>mọi chỗ</b>, kể cả nhiều khối rời nhau.", "Clear the id <b>everywhere</b>, even in separate blocks."] : ["Mã này không giữ ô nào.", "This id holds nothing."], { M: t.al && t.at < 0 ? t.before : t.M, q: t.q, al: !!t.al, at: t.at, z: t.z, hit: t.hit, run: t.al ? runs(t.before, t.z, t.scan) : null, lines: t.al ? (t.at >= 0 ? [1, 2, 3] : [1, 2, 4]) : [5] })); else push(2, ["Mỗi lệnh quét một lượt", "One scan per call"], ["Đếm các ô trống liền nhau.", "Count free cells in a row."], { lines: [1, 2, 3, 4, 5] });
    function runs(B, z, sc) { let c = 0; return B.map((v, i) => { if (i > sc) return ""; c = v === 0 ? c + 1 : 0; return String(c); }); }
    end(["Các lệnh cho kết quả như trên hình.", "The calls return the results shown."], ["Mỗi lệnh quét n ô: <b>O(n)</b>.", "Each call scans n cells: <b>O(n)</b>."], ["Tìm đoạn liền nhau đầu tiên? <b>Đếm liên tiếp</b>, gặp vật cản thì về 0.", "First run of a given length? <b>Count in a row</b>, reset at an obstacle."], { M: last, q: S.length, lines: [] });
    return { answer, steps, n, sm, lg, S0: S.map((t) => (t.al ? 1 : 0)) };
  },

  draw(st, g, { n, sm, lg, S0 }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bộ nhớ quá lớn để vẽ)", "(memory too large to draw)"]); else { const kd = ["g0", "g1", "g2", "g3", "g4"], C = cells("m", st.M.map((v) => (v ? String(v) : "")), (_, i) => { const v = st.M[i]; if (st.hit && st.hit.includes(i)) return "red~"; if (st.al && st.at >= 0 && i >= st.at && i < st.at + st.z) return kd[(v - 1) % 5] + "!"; return v ? kd[(v - 1) % 5] : st.bad ? "red~" : "~"; }, { max: 38 }); if (st.run) { note("rn", ["đếm ô trống liền nhau", "free cells in a row"], { size: 12.5 }); const ry = y + 8; st.run.forEach((v, i) => { if (v !== "") g.text("r" + i, C.X(i), ry, v, { size: 14, bold: true, c: +v === st.z ? "g2" : +v ? "g0" : "soft" }); }); y += 22; } else y += 46; if (st.q) { note("on", ["kết quả các lệnh", "results of the calls"], { size: 12.5 }); chips("o", lg.slice(0, st.q), (_, i) => (S0[i] ? "g0" : "g4") + (i === st.q - 1 && !st.done && st.part === 2 ? "!" : ""), { size: 12.5, h: 23, min: 26 }); chips("lg", [["xin", "allocate"], ["trả", "free"]], (_, i) => (i ? "g4" : "g0"), { size: 11.5, h: 21 }); } }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
