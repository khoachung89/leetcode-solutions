const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3310, Remove Methods From Project. Two plain graph questions hide in the story. Which methods can be reached from the faulty one, and does any arrow enter that group from outside? Viewers play, pause, step or scrub, switch language, change speed and try random small call graphs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 1, [[1, 2], [2, 4], [1, 4], [0, 3], [3, 5], [0, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 0, [[1, 2], [0, 2], [0, 1], [3, 4]]] },
    ex1: { name: ["Có người ngoài gọi vào", "A call from outside"], input: [6, 1, [[0, 3], [1, 2], [2, 4], [3, 5], [5, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 6), S = new Set(), E = []; for (let q = 0; q < 30 && E.length < r(4, 7); q++) { const a = r(0, n - 1), b = r(0, n - 1); if (a === b || S.has(a + "," + b) || S.has(b + "," + a)) continue; S.add(a + "," + b); E.push([a, b]); } return [n, r(0, n - 1), E];
  },
  code: [
    ["nghi ngờ = {k},     loang từ k theo các mũi tên", "suspicious = {k},     spread from k along the arrows"],
    ["    gặp phương thức nào thì thêm vào nhóm nghi ngờ", "    add every method you meet to the group"],
    ["với mỗi lời gọi a → b:", "for each call a → b:"],
    ["    a ngoài nhóm   và   b trong nhóm:   trả về tất cả", "    a outside   and   b inside:   return all methods"],
    ["trả về các phương thức ngoài nhóm", "return the methods outside the group"],
  ],

  record([n, k, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = n <= 7 && E.length <= 10, G = Array.from({ length: n }, () => []); E.forEach(([a, b]) => G[a].push(b)); const S = new Uint8Array(n), Q = [k], T = []; S[k] = 1; while (Q.length) { const u = Q.pop(), nw = []; for (const v of G[u]) if (!S[v]) { S[v] = 1; Q.push(v); nw.push(v); } if (sm) T.push({ u, nw, S: [...S] }); } const bad = E.findIndex(([a, b]) => !S[a] && S[b]), answer = []; for (let i = 0; i < n; i++) if (bad >= 0 || !S[i]) answer.push(i); const cnt = S.reduce((a, b) => a + b, 0), sh = (t) => (t.length > 12 ? num(t.length) + "…" : t.join(", ")), S1 = [...S];
    push(0, [`Phương thức ${k} có lỗi`, `Method ${k} is faulty`], ["Nó và mọi phương thức nó gọi tới (cả gián tiếp) đều <b>đáng ngờ</b>. Mũi tên a → b nghĩa là a gọi b.", "It and everything it calls, even indirectly, are <b>suspicious</b>. An arrow a → b means a calls b."], { S: sm ? S1.map((_, i) => (i === k ? 1 : 0)) : null });
    push(0, bad >= 0 ? ["Không được xóa gì", "Nothing may be removed"] : [`Còn lại ${num(answer.length)} phương thức`, `${numE(answer.length)} method${es(answer.length)} remain${answer.length === 1 ? "s" : ""}`], bad >= 0 ? [`Phương thức ${E[bad][0]} ở ngoài đang gọi ${E[bad][1]} trong nhóm.`, `Method ${E[bad][0]}, outside, calls ${E[bad][1]} inside the group.`] : ["Không ai bên ngoài gọi vào nhóm, nên xóa được cả nhóm.", "Nobody outside calls into the group, so all of it can go."], { S: S1, e: bad >= 0 ? bad : undefined, bad: bad >= 0, gone: bad < 0 });
    push(1, ["Xóa riêng phương thức có lỗi?", "Remove just the faulty one?"], ["Không: cả nhóm đáng ngờ phải xóa <b>cùng lúc</b>, hoặc không xóa gì.", "No: the whole suspicious group goes <b>together</b>, or nothing does."], { S: sm ? S1.map((_, i) => (i === k ? 1 : 0)) : null });
    push(2, ["Bước 1: ai tới được từ k?", "Step 1: who can be reached from k?"], ["Đi theo chiều mũi tên, đánh dấu mọi phương thức gặp được.", "Follow the arrows and mark every method you meet."], { S: S1.map((_, i) => (i === k ? 1 : 0)), lines: [0] });
    T.forEach((t) => push(2, [`Từ ${t.u} đi tiếp`, `Go on from ${t.u}`], t.nw.length ? [`Gặp thêm <b>${t.nw.join(", ")}</b>.`, `It meets <b>${t.nw.join(", ")}</b>.`] : [G[t.u].length ? "Những phương thức nó gọi đều đã có trong nhóm." : "Nó không gọi ai.", G[t.u].length ? "Everything it calls is in the group already." : "It calls nobody."], { S: t.S, u: t.u, lines: [0, 1] }));
    push(2, ["Bước 2: có mũi tên nào đi vào nhóm?", "Step 2: does any arrow enter the group?"], ["Từ trong ra ngoài thì không thể có, vì ai được gọi cũng đã vào nhóm.", "None can leave it, since whoever is called already joined."], { S: S1, lines: [2] });
    if (sm) E.slice(0, bad >= 0 ? bad + 1 : E.length).forEach(([a, b], i) => push(2, [`Lời gọi ${a} → ${b}`, `Call ${a} → ${b}`], i === bad ? [`${a} ở ngoài gọi vào ${b} trong nhóm. <b>Phải giữ lại tất cả</b>.`, `${a} is outside and calls ${b} inside. <b>Everything must stay</b>.`] : [S[a] ? "Cả hai đều trong nhóm, không sao." : "Đi tới phương thức ngoài nhóm, không sao.", S[a] ? "Both are in the group, fine." : "It goes to a method outside, fine."], { S: S1, e: i, bad: i === bad, lines: i === bad ? [2, 3] : [2] }));
    end(answer.length ? [`Còn lại: <b>[${sh(answer)}]</b>.`, `What remains: <b>[${sh(answer)}]</b>.`] : ["Mọi phương thức đều bị xóa: <b>[]</b>.", "Every method is removed: <b>[]</b>."], ["Loang một lần, quét các lời gọi một lần: <b>O(n + e)</b>.", "One search, one scan of the calls: <b>O(n + e)</b>."], ["Đề nhiều chữ? <b>Dịch sang câu hỏi đồ thị</b>: tới được đâu, có cạnh nào đi vào.", "A wordy story? <b>Translate it to graph questions</b>: what is reachable, which edges enter."], { S: S1, e: bad >= 0 ? bad : undefined, bad: bad >= 0, gone: bad < 0, lines: [bad >= 0 ? 3 : 4] });
    return { answer, steps, n, k, E, sm, cnt };
  },

  draw(st, g, { n, k, E, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều phương thức để vẽ)", "(too many methods to draw)"]); else { const P = Array.from({ length: n }, (_, i) => { const h = -Math.PI / 2 + i * 2 * Math.PI / n + (n % 2 ? 0 : Math.PI / n); return [.5 + .5 * Math.cos(h), .5 + .5 * Math.sin(h)]; }), S = st.S || []; y += 2; graph("g", P, E, (i) => (st.gone && S[i] ? "red-~" : S[i] ? "red" + (i === st.u || i === k ? "!" : "") : st.S && st.done ? "g2!" : st.e != null && E[st.e].includes(i) ? "!" : ""), (j) => (j === st.e ? (st.bad ? "red!" : "g2!") : st.u != null && E[j][0] === st.u ? "g1!" : st.gone && S[E[j][0]] ? "-" : ""), { arrow: true, h: 200, w: Math.min(W - 60, 270), r: 17 }); y += 4; note("n", ["đỏ: nhóm đáng ngờ", "red: the suspicious group"], { size: 13 }); }
    if (st.done) ans(answer.length > 7 ? ["xong", "done"] : `[${answer.join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
