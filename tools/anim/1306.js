const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1306, Jump Game III. Think of each place as a point with at most two arrows out. The question is only which points can be reached, so mark every place once and never return to it. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 1, 3, 1, 0, 2, 3], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 3, 0, 3, 1, 2], 5] },
    ex1: { name: ["Quanh quẩn mãi", "Going in circles"], input: [[3, 0, 2, 1, 2], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9); return [arr(n, () => r(0, 6) ? r(1, Math.max(1, Math.min(4, n - 1))) : 0).map((v) => Math.min(v, n - 1)), r(0, n - 1)];
  },
  code: [
    ["đánh dấu start,     hàng đợi = [start]", "mark start,     queue = [start]"],
    ["lấy i ra khỏi hàng đợi:", "take i from the queue:"],
    ["    arr[i] = 0     →     trả về đúng", "    arr[i] = 0     →     return true"],
    ["    i + arr[i]  và  i − arr[i]:     còn trong mảng và chưa đánh dấu     →     đánh dấu, cho vào hàng đợi", "    i + arr[i]  and  i − arr[i]:     inside and not marked     →     mark it and add to the queue"],
    ["hết hàng đợi     →     trả về sai", "queue empty     →     return false"],
  ],

  record([A, s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, seen = Array(n).fill(false), from = Array(n).fill(-1), q = [s], T = []; seen[s] = true; let answer = false, z = -1; for (let h = 0; h < q.length; h++) { const i = q[h], nw = [], old = [], out = []; if (A[i] === 0) { answer = true; z = i; if (T.length < 20) T.push({ i, nw, old, out, S: seen.map((x, k) => (x ? k : -1)).filter((x) => x >= 0), q: q.slice(h + 1), hit: 1 }); break; } for (const j of [i + A[i], i - A[i]]) { if (j < 0 || j >= n) out.push(j); else if (seen[j]) old.push(j); else { seen[j] = true; from[j] = i; q.push(j); nw.push(j); } } if (T.length < 20) T.push({ i, nw, old, out, S: seen.map((x, k) => (x ? k : -1)).filter((x) => x >= 0), q: q.slice(h + 1) }); } const pa = []; for (let k = z; k >= 0; k = from[k]) pa.unshift(k); const sm = n <= 11, zs = A.map((v, i) => i).filter((i) => !A[i]), all = seen.filter(Boolean).length, cyc = T.find((t) => t.old.length);
    push(0, ["Nhảy tới được số 0 không?", "Can we jump to a 0?"], [`Bắt đầu ở vị trí <b>${num(s)}</b>. Đứng ở i thì nhảy <b>đúng</b> arr[i] ô, sang trái hoặc sang phải, không được ra ngoài.`, `Start at place <b>${numE(s)}</b>. From i jump <b>exactly</b> arr[i] cells, left or right, without leaving the array.`], { S: [s] });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? [sm ? `Đường đi: <b>${pa.join(" → ")}</b>.` : "Có một đường đi.", sm ? `The way: <b>${pa.join(" → ")}</b>.` : "There is a way."] : [zs.length ? "Số 0 có đó nhưng không nhảy tới được." : "Mảng không có số 0 nào.", zs.length ? "There is a 0, but it is out of reach." : "The array has no 0."], { S: [s], pa });
    push(1, ["Cứ thử nhảy trái, nhảy phải mãi?", "Keep trying left and right jumps?"], cyc && sm ? [`Sẽ <b>quay lại chỗ cũ</b>, ví dụ từ ${cyc.i} lại về ${cyc.old[0]}, rồi lặp vô tận.`, `We <b>come back</b> to old places, for instance from ${cyc.i} to ${cyc.old[0]} again, and loop forever.`] : ["Nhảy được cả hai chiều nên dễ <b>quay lại chỗ cũ</b> và lặp vô tận.", "Jumps go both ways, so we easily <b>come back</b> and loop forever."], { S: [s] });
    push(2, ["Mỗi vị trí chỉ xét một lần", "Look at each place once"], ["Chỉ cần biết <b>tới được những đâu</b>. Tới rồi thì đánh dấu, không vào lại nữa.", "We only need to know <b>which places can be reached</b>. Mark each on arrival and never enter it again."], { S: [s], q: [s], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.hit ? [`Vị trí ${t.i}: số 0`, `Place ${t.i}: a 0`] : [`Vị trí ${t.i}: nhảy ${A[t.i]} ô`, `Place ${t.i}: jump ${A[t.i]}`], t.hit ? ["Tới nơi rồi.", "We are there."] : [[t.nw.length ? `Tới được <b>${t.nw.join(", ")}</b>` : "", t.old.length ? `${[...new Set(t.old)].join(", ")} đã đánh dấu` : "", t.out.length ? `${t.out.map((x) => String(x).replace("-", "−")).join(", ")} ở ngoài` : ""].filter(Boolean).join("; ") + ".", [t.nw.length ? `Reaches <b>${t.nw.join(", ")}</b>` : "", t.old.length ? `${[...new Set(t.old)].join(", ")} already marked` : "", t.out.length ? `${t.out.map((x) => String(x).replace("-", "−")).join(", ")} outside` : ""].filter(Boolean).join("; ") + "."], { S: t.S, i: t.i, q: t.q, J: [...t.nw.map((x) => [x, 1]), ...[...new Set(t.old)].map((x) => [x, 0])], lines: t.hit ? [2] : [1, 3] })); else push(2, ["Lan ra từ chỗ xuất phát", "Spread from the start"], ["Mỗi vị trí vào hàng đợi nhiều nhất một lần.", "Each place enters the queue at most once."], { S: [s], lines: [1, 2, 3] });
    end(answer ? ["<b>Được</b>.", "<b>Yes</b>."] : [`<b>Không được</b>: chỉ tới được ${num(all)} vị trí.`, `<b>No</b>: only ${numE(all)} place${es(all)} can be reached.`], ["Mỗi vị trí một lần, hai hướng nhảy: <b>O(n)</b>.", "Each place once, two jumps: <b>O(n)</b>."], ["Có thể đi vòng? Coi như <b>đồ thị</b> và đánh dấu chỗ đã qua.", "Could the walk loop? Treat it as a <b>graph</b> and mark visited places."], { S: seen.map((x, k) => (x ? k : -1)).filter((x) => x >= 0), pa, lines: [answer ? 2 : 4] });
    return { answer, steps, A: sm ? A : [], s, n, sm, answer };
  },

  draw(st, g, { A, s, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const u = Math.min(48, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yc = y + 82, arc = (key, a, b, c, w, dash) => { const d = Math.abs(a - b), H = Math.min(58, 16 + d * 9), rt = b > a; if (rt) g.line(key, X(a) + 4, yc - 20, X(b) - 4, yc - 20, { c, w, arrow: true, bend: H, dash }); else g.line(key, X(a) - 4, yc + 20, X(b) + 4, yc + 20, { c, w, arrow: true, bend: H, dash }); }; (st.pa || []).forEach((p, k) => { if (k) arc("pa" + k, st.pa[k - 1], p, "g2", 2.8, false); }); (st.J || []).forEach(([j, nw], k) => arc("j" + k, st.i, j, nw ? "g1" : "soft", 2.6, !nw)); const S = new Set(st.S), PA = new Set(st.pa || []); A.forEach((v, i) => { const cur = st.i === i, z = v === 0; g.box("a" + i, X(i), yc, u - 6, 34, { t: String(v), size: 17, bold: true, r: 7, c: PA.has(i) || (z && S.has(i)) ? "g2" : cur ? "g1" : S.has(i) ? "g0" : z ? "g3" : "line", fill: S.has(i) || PA.has(i) || z ? "tint" : "pane", on: cur || PA.has(i) }); }); A.forEach((v, i) => g.text("i" + i, X(i), y + 8, String(i), { size: 12, bold: i === s, c: i === s ? "g1" : "soft" })); y = yc + 84; if (st.q && !st.done) chips("q", st.q.length ? [g.t(["đang chờ: ", "waiting: "]) + st.q.join(", ")] : [g.t(["hàng đợi trống", "queue empty"])], () => (st.q.length ? "g0" : "line"), { size: 14.5, h: 27 }); }
    if (st.done) ans(answer ? ["được", "true"] : ["không được", "false"]);
    g.text("floor", 0, y, "");
  },
};
