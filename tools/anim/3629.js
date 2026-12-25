const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3629, Minimum Jumps to Reach End via Prime Teleportation. Every move costs one, so search in waves. The first time a prime is met, all its multiples get their final distance at once, so its list is used a single time and thrown away. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 4, 9, 2, 5, 15, 1, 1, 14]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 4, 7, 9]] },
    ex1: { name: ["Không có số nguyên tố", "No primes"], input: [[4, 1, 1, 8, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 10), () => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15][r(0, 12)])];
  },
  code: [
    ["với mỗi số nguyên tố p:   danh sách[p] = các vị trí có số chia hết cho p", "for each prime p:   list[p] = positions whose value is divisible by p"],
    ["xa[0] = 0,   hàng đợi = [0]", "dist[0] = 0,   queue = [0]"],
    ["khi hàng đợi còn:   lấy u ra", "while the queue has items:   take u"],
    ["    các bước:   u − 1,   u + 1", "    moves:   u − 1,   u + 1"],
    ["    nếu nums[u] = p nguyên tố:   thêm danh sách[p],   rồi xóa nó", "    if nums[u] = p is prime:   add list[p],   then delete it"],
    ["    nơi nào chưa tới:   xa = xa[u] + 1,   vào hàng đợi", "    each unvisited place:   dist = dist[u] + 1,   join the queue"],
    ["    tới vị trí cuối:   return", "    the last position is reached:   return"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, pf = (v) => { const o = []; for (let p = 2; p * p <= v; p++) if (v % p === 0) { o.push(p); while (v % p === 0) v /= p; } if (v > 1) o.push(v); return o; }, F = A.map(pf), H = {}; F.forEach((f, i) => f.forEach((p) => (H[p] = H[p] || []).push(i))); const isP = A.map((v, i) => F[i].length === 1 && F[i][0] === v), D = Array(n).fill(-1), P = Array(n).fill(-1), T = [], used = new Set(); D[0] = 0; const Q = [0]; let dn = n === 1; while (Q.length && !dn) { const u = Q.shift(), mv = [u - 1, u + 1], p = isP[u] ? A[u] : 0, tel = p && !used.has(p); if (tel) { used.add(p); mv.push(...H[p]); } const nw = []; for (const w of mv) if (w >= 0 && w < n && D[w] < 0) { D[w] = D[u] + 1; P[w] = u; nw.push(w); Q.push(w); if (w === n - 1) { dn = true; break; } } T.push({ u, p, tel, ag: p && !tel, nw, D: [...D], Q: [...Q] }); } const answer = D[n - 1], way = []; for (let v = n - 1; v > 0; v = P[v]) way.unshift([P[v], v]); const D0 = Array(n).fill(-1), ip = isP.findIndex((x, i) => x && H[A[i]].length > 1);
    push(0, ["Đi từ đầu tới cuối mảng", "Go from the first to the last position"], ["Mỗi bước sang trái hoặc phải một ô. Đứng ở số <b>nguyên tố p</b> thì được nhảy tới bất kỳ số nào <b>chia hết cho p</b>.", "Each move goes one step left or right. On a <b>prime p</b> you may jump to any value <b>divisible by p</b>."], ip >= 0 ? { arc: H[A[ip]].filter((j) => j !== ip).map((j) => [ip, j]), hot: ip } : {});
    push(0, [`Ít nhất ${num(answer)} bước`, `At least ${numE(answer)} move${es(answer)}`], ["Một cách đi ngắn nhất được vẽ ở đây.", "One shortest route is drawn here."], { arc: way, w: true });
    push(1, ["Đi bước nào cũng tiến tới?", "Always move forward?"], ["Không chắc. Có khi phải <b>lùi lại</b> để đứng lên một số nguyên tố.", "Not always. Sometimes you must <b>step back</b> to reach a prime."], {});
    push(1, ["Nối sẵn mọi cú nhảy?", "Draw every jump up front?"], ["Mảng nhiều số 2 thì mỗi số 2 nối tới mọi số chẵn: tới <b>10 tỉ</b> cạnh.", "With many 2s, each links to every even value: up to <b>10 billion</b> links."], {});
    push(2, ["Lan ra theo từng lớp", "Spread out in waves"], ["Bước nào cũng tốn 1, nên tìm theo chiều rộng: tới trước là <b>ngắn nhất</b>.", "Each move costs 1, so breadth-first search: first arrival is <b>shortest</b>."], { D: D0.map((x, i) => (i ? -1 : 0)), lines: [0, 1] });
    T.slice(0, 16).forEach((t) => push(2, t.tel ? [`Vị trí ${t.u}: số nguyên tố ${num(t.p)}`, `Position ${t.u}: the prime ${numE(t.p)}`] : [`Vị trí ${t.u}: số ${num(A[t.u])}`, `Position ${t.u}: value ${numE(A[t.u])}`], t.tel ? [`Nhảy tới mọi bội của ${num(t.p)}, rồi <b>bỏ danh sách</b> này. ${t.nw.length ? `Mới tới: ${t.nw.join(", ")}.` : "Không có chỗ mới."}`, `Jump to all multiples of ${numE(t.p)}, then <b>drop its list</b>. ${t.nw.length ? `New: ${t.nw.join(", ")}.` : "Nothing new."}`] : t.ag ? [`Danh sách của ${num(t.p)} đã dùng rồi, chỉ xét hai bên. ${t.nw.length ? `Mới tới: ${t.nw.join(", ")}.` : "Không có chỗ mới."}`, `The list of ${numE(t.p)} is already used; only neighbours. ${t.nw.length ? `New: ${t.nw.join(", ")}.` : "Nothing new."}`] : [t.nw.length ? `Chỉ đi được sang hai bên. Mới tới: ${t.nw.join(", ")}.` : "Hai bên đều đã tới, không có chỗ mới.", t.nw.length ? `Only the two neighbours. New: ${t.nw.join(", ")}.` : "Both neighbours are visited, nothing new."], { D: t.D, u: t.u, nw: t.nw, arc: t.nw.map((w) => [t.u, w]), Q: t.Q, lines: t.nw.includes(n - 1) ? [2, 4, 5, 6] : t.tel ? [2, 3, 4, 5] : [2, 3, 5] }));
    end([`Ít nhất <b>${num(answer)}</b> bước.`, `At least <b>${numE(answer)}</b> move${es(answer)}.`], ["Mỗi danh sách chỉ duyệt một lần, nên gần như tuyến tính.", "Each list is scanned once, so the search is nearly linear."], ["Một nhóm nối với nhau hết? Dùng nhóm đó <b>một lần rồi bỏ</b>.", "A group that is fully linked? Use it <b>once, then discard it</b>."], { D: n === 1 ? [0] : T.at(-1).D, arc: way, w: true, lines: [6] });
    return { answer, steps, A, n, isP };
  },

  draw(st, g, { A, n, isP, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mc = Math.min(48, (W - 8) / n), big = Math.max(...A) > 9999, arcs = (st.arc || []).filter(([a, b]) => Math.abs(a - b) > 1), H = 58; y += H; const yc = y + 2, on = new Set((st.arc || []).flat());
    const q = cells("a", A, (v, i) => (i === st.u || i === st.hot ? "g1!" : st.nw && st.nw.includes(i) ? "g2!" : st.w && (on.has(i) || i === 0) ? "g2!" : isP[i] ? "g3" : ""), { max: mc, h: 40, size: big ? 9 : 18 });
    arcs.forEach(([a, b], j) => { const d = Math.abs(a - b); g.line("ar" + j, q.X(a), yc, q.X(b), yc, { c: st.w ? "g2" : "g1", w: 3, arrow: true, bend: (b > a ? 1 : -1) * Math.min(50, 14 + d * 6), layer: 2 }); });
    (st.arc || []).filter(([a, b]) => Math.abs(a - b) === 1).forEach(([a, b], j) => { const s = b > a ? 1 : -1; g.line("nb" + j, q.X(a) + s * 4, yc - 4, q.X(b) - s * 4, yc - 4, { c: st.w ? "g2" : "g1", w: 3, arrow: true, bend: s * 10, layer: 2 }); });
    note("p", ["tím: số nguyên tố", "purple: primes"], { size: 13 });
    if (st.D) { note("dn", ["số bước ít nhất", "fewest moves"], { size: 13 }); cells("d", st.D.map((v) => (v < 0 ? "" : v)), (v, i) => (i === st.u ? "g1!" : st.nw && st.nw.includes(i) ? "g2!" : v === "" ? "" : "g2"), { max: mc, h: 32, idx: false, size: 16 }); }
    if (st.done) ans([`${answer} bước`, `${answer} move${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
