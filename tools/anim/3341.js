const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3341, Find Minimum Time to Reach Last Room I. Fewest steps is not the goal, because a short route may stand waiting at a late door. Arriving earlier never hurts, so settle the rooms in order of arrival time, as Dijkstra does. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of rooms.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 8, 2, 1], [2, 9, 3, 7], [1, 4, 5, 6]]] },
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
    ["    với mỗi phòng kề:", "    for each neighbor:"],
    ["        giờ tới = max(giờ hiện tại, mở cửa[kề]) + 1          (chờ rồi bước)", "        time = max(now, opens[next]) + 1          (wait, then step)"],
    ["        tới[kề] = min(tới[kề],   giờ tới)", "        arrive[next] = min(arrive[next],   time)"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m * n <= 16 && n <= 5 && G.every((w) => w.every((v) => v < 1000)), D = new Float64Array(m * n).fill(Infinity), pv = new Int32Array(m * n).fill(-1), dn = new Uint8Array(m * n), H = [], T = [], O = []; const ha = (e) => { H.push(e); let i = H.length - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } }, hp = () => { const t = H[0], e = H.pop(); if (H.length) { H[0] = e; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[c][0] >= H[i][0]) break; [H[c], H[i]] = [H[i], H[c]]; i = c; } } return t; }; D[0] = 0; ha([0, 0]); let answer = -1; while (H.length) { const [d, u] = hp(); if (dn[u]) continue; dn[u] = 1; const i = Math.floor(u / n), j = u % n, c = 1, ch = []; if (u === m * n - 1) answer = d; else for (const [a, b] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) if (a >= 0 && b >= 0 && a < m && b < n) { const v = a * n + b, z = Math.max(d, G[a][b]) + c; if (z < D[v]) { D[v] = z; pv[v] = u; ha([z, v]); ch.push(v); } } if (sm) { O.push(u); T.push({ u, d, c, ch, k: O.length, D: [...D].map((v) => (v === Infinity ? "" : v)) }); } if (u === m * n - 1) break; }
    const W1 = [m * n - 1]; if (sm) while (pv[W1[0]] >= 0) W1.unshift(pv[W1[0]]);
    push(0, ["Tới phòng góc dưới phải sớm nhất", "Reach the bottom right room soonest"], ["Chỉ được <b>bắt đầu bước vào</b> một phòng khi đã tới giờ ghi trong phòng đó. Mỗi bước mất 1 giây.", "You may <b>start moving into</b> a room only once its written time has come. Each step takes 1 second."], {});
    push(0, [`Sớm nhất là lúc ${num(answer)}`, `The earliest is time ${numE(answer)}`], ["Đường xanh lá là một đường tới sớm nhất.", "The green route is one that arrives earliest."], { P: W1 });
    push(1, ["Đi đường ít bước nhất?", "Take the route with fewest steps?"], ["Đường ngắn có thể phải <b>đứng chờ rất lâu</b> trước một phòng mở muộn.", "A short route may <b>wait a long time</b> at a room that opens late."], {});
    push(2, ["Tới sớm không bao giờ thiệt", "Arriving earlier never hurts"], ["Cùng lắm là đứng chờ. Nên cứ chốt dần <b>phòng tới sớm nhất</b>.", "At worst you wait. So keep settling <b>the earliest room</b>."], { lines: [0, 1] });
    T.forEach((t) => { const [i, j] = [Math.floor(t.u / n), t.u % n], v = t.ch[0], g1 = v != null ? G[Math.floor(v / n)][v % n] : 0; push(2, [`Chốt phòng (${i}, ${j}) lúc ${num(t.d)}`, `Settle room (${i}, ${j}) at time ${numE(t.d)}`], t.u === m * n - 1 ? ["Đây là phòng cuối. <b>Không cách nào sớm hơn</b>.", "This is the last room. <b>Nothing can be earlier</b>."] : v != null ? [`Sang (${Math.floor(v / n)}, ${v % n}): max(${num(t.d)}, ${num(g1)}) + ${num(t.c)} = <b>${num(Math.max(t.d, g1) + t.c)}</b>.`, `To (${Math.floor(v / n)}, ${v % n}): max(${numE(t.d)}, ${numE(g1)}) + ${numE(t.c)} = <b>${numE(Math.max(t.d, g1) + t.c)}</b>.`] : ["Không phòng kề nào tới sớm hơn được.", "No neighbor gets an earlier time."], { ...t, lines: t.u === m * n - 1 ? [1, 2] : [1, 3, 4, 5] }); }); if (!sm) push(2, ["Luôn chốt phòng tới sớm nhất", "Always settle the earliest room"], ["Đó là thuật toán Dijkstra.", "That is Dijkstra's algorithm."], { lines: [1, 2, 3, 4, 5] });
    end([`Sớm nhất lúc <b>${num(answer)}</b>.`, `The earliest time is <b>${numE(answer)}</b>.`], ["Dijkstra trên lưới: <b>O(n·m·log(n·m))</b>.", "Dijkstra on a grid: <b>O(n·m·log(n·m))</b>."], ["Giá thay đổi theo giờ mà tới sớm không thiệt? <b>Dijkstra vẫn đúng</b>.", "Costs change with time, but arriving early never hurts? <b>Dijkstra still works</b>."], { P: W1, D: sm ? T.at(-1).D : null, lines: [2] });
    return { answer, steps, G, m, n, O, sm };
  },

  draw(st, g, { G, m, n, O, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(74, (W - 20) / n), h = 58, X = (v) => W / 2 + (v % n - (n - 1) / 2) * u, y0 = y + h / 2, Y = (v) => y0 + Math.floor(v / n) * h, P = st.P || [], dn = new Set(st.k ? O.slice(0, st.k) : []); P.slice(1).forEach((v, q) => g.line("e" + q, X(P[q]), Y(P[q]), X(v), Y(v), { c: "g2", w: 9 })); G.flat().forEach((v, c) => { const base = dn.has(c) ? "g0" : ""; g.box("c" + c, X(c), Y(c), u - 8, h - 8, { t: "", r: 7, ...look(P.includes(c) ? "g2!" : c === st.u ? "g1!" : st.ch && st.ch.includes(c) ? "g3!" : base) }); const d = st.D ? st.D[c] : ""; g.text("m" + c, X(c), Y(c) - (d === "" ? 0 : 11), [`mở ${v}`, `opens ${v}`], { size: u < 60 ? 12 : 13 }); if (d !== "") g.text("d" + c, X(c), Y(c) + 9, d, { size: 18, bold: true, c: P.includes(c) ? "g2" : dn.has(c) ? "ink" : "soft" }); }); y = y0 + (m - 1) * h + h / 2 + 4;
    if (st.D && !st.done) note("n2", ["số lớn: giờ tới; xanh dương: đã chốt", "large number: arrival; blue: settled"], { size: 13 }); }
    if (st.done) ans([`lúc ${answer}`, `time ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
