const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3342, Find Minimum Time to Reach Last Room II. The next step's length seems to depend on the whole route, yet the parity of row plus column already tells it. So color the rooms like a chessboard, and it is plain Dijkstra with waiting. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of rooms.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 3, 1, 9], [2, 8, 4, 2], [1, 3, 6, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 4], [4, 4]]] },
    ex1: { name: ["Đi vòng để khỏi chờ", "A detour instead of waiting"], input: [[[0, 9, 0], [0, 9, 0], [0, 0, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 3), n = r(2, 4); return [arr(m, () => arr(n, () => r(0, 9)))];
  },
  code: [
    ["tới[góc đầu] = 0,     mọi phòng khác: ∞", "arrive[start] = 0,     every other room: ∞"],
    ["lặp lại:   lấy phòng tới sớm nhất chưa chốt", "repeat:   take the earliest room not settled yet"],
    ["    là góc cuối:   trả về thời điểm đó", "    it is the last room:   return its time"],
    ["    bước đi = (hàng + cột) chẵn:  1 giây,     lẻ:  2 giây", "    step = (row + column) even:  1 second,     odd:  2 seconds"],
    ["    với mỗi phòng kề:", "    for each neighbor:"],
    ["        tới[kề] = min(tới[kề],   max(giờ hiện tại, mở cửa[kề]) + bước đi)", "        arrive[next] = min(arrive[next],   max(now, opens[next]) + step)"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m * n <= 16 && n <= 5 && G.every((w) => w.every((v) => v < 1000)), D = new Float64Array(m * n).fill(Infinity), pv = new Int32Array(m * n).fill(-1), dn = new Uint8Array(m * n), H = [], T = [], O = []; const ha = (e) => { H.push(e); let i = H.length - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } }, hp = () => { const t = H[0], e = H.pop(); if (H.length) { H[0] = e; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[c][0] >= H[i][0]) break; [H[c], H[i]] = [H[i], H[c]]; i = c; } } return t; }; D[0] = 0; ha([0, 0]); let answer = -1; while (H.length) { const [d, u] = hp(); if (dn[u]) continue; dn[u] = 1; const i = Math.floor(u / n), j = u % n, c = (i + j) % 2 + 1, ch = []; if (u === m * n - 1) answer = d; else for (const [a, b] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) if (a >= 0 && b >= 0 && a < m && b < n) { const v = a * n + b, z = Math.max(d, G[a][b]) + c; if (z < D[v]) { D[v] = z; pv[v] = u; ha([z, v]); ch.push(v); } } if (sm) { O.push(u); T.push({ u, d, c, ch, k: O.length, D: [...D].map((v) => (v === Infinity ? "" : v)) }); } if (u === m * n - 1) break; }
    const W1 = [m * n - 1]; if (sm) while (pv[W1[0]] >= 0) W1.unshift(pv[W1[0]]);
    push(0, ["Tới phòng góc dưới phải sớm nhất", "Reach the bottom right room soonest"], ["Chỉ được <b>bắt đầu bước vào</b> một phòng khi đã tới giờ ghi trong phòng đó. Các bước mất 1, 2, 1, 2, … giây.", "You may <b>start moving into</b> a room only once its written time has come. Steps take 1, 2, 1, 2, … seconds."], {});
    push(0, [`Sớm nhất là lúc ${num(answer)}`, `The earliest is time ${numE(answer)}`], ["Đường xanh lá là một đường tới sớm nhất.", "The green route is one that arrives earliest."], { P: W1 });
    push(1, ["Phải nhớ thêm bước thứ mấy?", "Must we also remember the step number?"], ["Có vẻ mỗi phòng cần hai trạng thái: tới sau <b>chẵn</b> hay <b>lẻ</b> bước.", "It seems each room needs two states: reached after an <b>even</b> or <b>odd</b> number of steps."], {});
    push(1, ["Hàng + cột đã cho biết điều đó", "Row + column already tells"], ["Mỗi bước đổi hàng + cột đúng 1, nên <b>chẵn lẻ của ô</b> cũng là chẵn lẻ của số bước.", "Each step changes row + column by 1, so <b>the cell's parity</b> is the step count's parity."], { ck: true });
    push(2, ["Tô như bàn cờ", "Color it like a chessboard"], ["Rời ô <b>xanh dương</b> mất 1 giây, rời ô <b>cam</b> mất 2 giây. Không cần nhớ gì thêm.", "Leaving a <b>blue</b> room takes 1 second, an <b>orange</b> one 2. Nothing else to remember."], { ck: true, lines: [0, 3] });
    T.forEach((t) => { const [i, j] = [Math.floor(t.u / n), t.u % n], v = t.ch[0], g1 = v != null ? G[Math.floor(v / n)][v % n] : 0; push(2, [`Chốt phòng (${i}, ${j}) lúc ${num(t.d)}`, `Settle room (${i}, ${j}) at time ${numE(t.d)}`], t.u === m * n - 1 ? ["Đây là phòng cuối. <b>Không cách nào sớm hơn</b>.", "This is the last room. <b>Nothing can be earlier</b>."] : v != null ? [`Rời đi mất ${num(t.c)} giây. Sang (${Math.floor(v / n)}, ${v % n}): max(${num(t.d)}, ${num(g1)}) + ${num(t.c)} = <b>${num(Math.max(t.d, g1) + t.c)}</b>.`, `Leaving takes ${numE(t.c)} second${es(t.c)}. To (${Math.floor(v / n)}, ${v % n}): max(${numE(t.d)}, ${numE(g1)}) + ${numE(t.c)} = <b>${numE(Math.max(t.d, g1) + t.c)}</b>.`] : ["Không phòng kề nào tới sớm hơn được.", "No neighbor gets an earlier time."], { ...t, ck: true, lines: t.u === m * n - 1 ? [1, 2] : [1, 3, 4, 5] }); }); if (!sm) push(2, ["Luôn chốt phòng tới sớm nhất", "Always settle the earliest room"], ["Đó là thuật toán Dijkstra.", "That is Dijkstra's algorithm."], { lines: [1, 2, 3, 4, 5] });
    end([`Sớm nhất lúc <b>${num(answer)}</b>.`, `The earliest time is <b>${numE(answer)}</b>.`], ["Dijkstra trên lưới: <b>O(n·m·log(n·m))</b>.", "Dijkstra on a grid: <b>O(n·m·log(n·m))</b>."], ["Giá phụ thuộc số bước đã đi? Xem <b>vị trí có cho biết sẵn</b> chẵn hay lẻ không.", "Cost depends on the step count? See whether <b>the position already reveals</b> its parity."], { P: W1, D: sm ? T.at(-1).D : null, lines: [2] });
    return { answer, steps, G, m, n, O, sm };
  },

  draw(st, g, { G, m, n, O, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(74, (W - 20) / n), h = 58, X = (v) => W / 2 + (v % n - (n - 1) / 2) * u, y0 = y + h / 2, Y = (v) => y0 + Math.floor(v / n) * h, P = st.P || [], dn = new Set(st.k ? O.slice(0, st.k) : []); P.slice(1).forEach((v, q) => g.line("e" + q, X(P[q]), Y(P[q]), X(v), Y(v), { c: "g2", w: 9 })); G.flat().forEach((v, c) => { const ev = (Math.floor(c / n) + c % n) % 2 === 0, base = st.ck ? (ev ? "g0" : "g1") : ""; g.box("c" + c, X(c), Y(c), u - 8, h - 8, { t: "", r: 7, ...look(P.includes(c) ? "g2!" : c === st.u ? "g2!" : st.ch && st.ch.includes(c) ? base + "!" : base) }); const d = st.D ? st.D[c] : ""; g.text("m" + c, X(c), Y(c) - (d === "" ? 0 : 11), [`mở ${v}`, `opens ${v}`], { size: u < 60 ? 12 : 13 }); if (d !== "") g.text("d" + c, X(c), Y(c) + 9, d, { size: 18, bold: true, c: P.includes(c) || dn.has(c) ? "g2" : "soft" }); }); y = y0 + (m - 1) * h + h / 2 + 4;
    if (st.ck) note("n", ["rời ô xanh dương: 1 giây; ô cam: 2 giây", "leaving blue: 1 second; orange: 2 seconds"], { size: 13 }); if (st.D && !st.done) note("n2", ["số lớn: giờ tới; xanh lá: đã chốt", "large number: arrival; green: settled"], { size: 13 }); }
    if (st.done) ans([`lúc ${answer}`, `time ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
