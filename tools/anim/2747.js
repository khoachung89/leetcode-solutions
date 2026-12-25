const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2747, Count Zero Request Servers. All windows have the same length, so with the questions sorted by time the window only slides to the right. Each log enters once and leaves once; a counter tracks how many servers are active. Viewers play, pause, step or scrub, switch language, change speed and try random up to four servers, times up to 13 and a few questions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, [[1, 2], [2, 3], [1, 6], [3, 7], [2, 8]], 3, [9, 5, 12, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, [[1, 3], [2, 6], [1, 5]], 5, [10, 11]] },
    ex1: { name: ["Nhiều yêu cầu cùng lúc", "Requests at the same time"], input: [4, [[1, 10], [2, 10], [3, 10]], 5, [12, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 4), x = r(1, 4); return [n, arr(r(2, 7), () => [r(1, n), r(1, 12)]), x, arr(r(2, 4), () => r(x + 1, 13))];
  },
  code: [
    ["sắp nhật ký theo thời gian,     sắp truy vấn theo thời gian (nhớ chỉ số gốc)", "sort the logs by time,     sort the queries by time (keep original indices)"],
    ["với mỗi truy vấn q theo thứ tự đó:", "for each query q in that order:"],
    ["    thêm các dòng có thời gian ≤ q:   máy từ 0 lên 1 yêu cầu thì đang bận += 1", "    add logs with time ≤ q:   a server going from 0 to 1 makes active += 1"],
    ["    bỏ các dòng có thời gian < q − x:   máy từ 1 về 0 thì đang bận −= 1", "    drop logs with time < q − x:   a server going from 1 to 0 makes active −= 1"],
    ["    kq[chỉ số gốc] = n − đang bận", "    res[original index] = n − active"],
    ["trả về kq", "return res"],
  ],

  record([n, L, x, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const top = Math.max(...Q, ...L.map((e) => e[1])), sm = n <= 5 && top <= 14 && Q.length <= 6, G = [...L].sort((a, b) => a[1] - b[1]), O = Q.map((_, i) => i).sort((a, b) => Q[a] - Q[b] || a - b), C = Array(n + 1).fill(0), answer = Array(Q.length).fill(0), T = []; let lo = 0, hi = 0, act = 0; for (const i of O) { const q = Q[i]; let ins = 0, del = 0; while (hi < G.length && G[hi][1] <= q) { if (!C[G[hi][0]]++) act++; hi++; ins++; } while (lo < hi && G[lo][1] < q - x) { if (!--C[G[lo][0]]) act--; lo++; del++; } answer[i] = n - act; if (sm) T.push({ i, q, ins, del, idle: C.map((v, s) => (s && !v ? s : 0)).filter(Boolean), R: Q.map((_, z) => (O.indexOf(z) <= O.indexOf(i) ? String(answer[z]) : "")) }); }
    const TR = sm ? T.at(-1).R : null;
    push(0, ["Đếm máy chủ rảnh trong mỗi khoảng", "Count idle servers in each window"], [`Với mỗi thời điểm q, xét khoảng <b>q − ${num(x)} tới q</b>. Bao nhiêu máy không nhận yêu cầu nào?`, `For each time q look at <b>q − ${numE(x)} to q</b>. How many servers got no request?`], {});
    push(0, sm ? [`Kết quả: ${answer.join(", ")}`, `The result: ${answer.join(", ")}`] : [`${num(Q.length)} truy vấn`, `${numE(Q.length)} queries`], ["Mỗi truy vấn một con số, theo thứ tự ban đầu.", "One number per question, in the original order."], { R: TR });
    push(1, ["Với mỗi truy vấn, duyệt hết nhật ký?", "Scan all logs for every query?"], ["100.000 × 100.000 = <b>10¹⁰</b> bước.", "100,000 × 100,000 = <b>10¹⁰</b> steps."], {});
    push(2, ["Các khoảng đều dài như nhau", "All windows have equal length"], ["Trả lời theo <b>thứ tự thời gian</b> thì khoảng chỉ trượt sang phải. Lưu kết quả theo chỉ số gốc.", "Answer in <b>time order</b> and the window only slides right. Store results by original index."], { R: sm ? Q.map(() => "") : null, lines: [0] });
    T.forEach((t) => push(2, [`q = ${t.q}: ${t.idle.length} máy rảnh`, `q = ${t.q}: ${t.idle.length} idle`], [`Khoảng ${t.q - x} … ${t.q}: thêm ${t.ins} dòng, bỏ ${t.del} dòng. ${t.idle.length ? `Rảnh: máy <b>${t.idle.join(", ")}</b>.` : "Không máy nào rảnh."}`, `Window ${t.q - x} … ${t.q}: ${t.ins} log${es(t.ins)} in, ${t.del} out. ${t.idle.length ? `Idle: <b>${t.idle.join(", ")}</b>.` : "No server is idle."}`], { ...t, on: true, lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Trượt khoảng qua từng truy vấn", "Slide over the queries"], ["Mỗi dòng vào ra đúng một lần.", "Each log enters and leaves once."], { lines: [1, 2, 3, 4] });
    end(["Đã trả lời mọi truy vấn.", "Every query is answered."], ["Sắp xếp là chính: <b>O(L log L + Q log Q)</b>.", "Mostly sorting: <b>O(L log L + Q log Q)</b>."], ["Biết trước mọi truy vấn? <b>Sắp lại</b> cho dễ, rồi trả về đúng chỗ.", "All queries known in advance? <b>Reorder them</b> conveniently, then put answers back."], { R: TR, lines: [5] });
    return { answer, steps, n, L, x, Q, sm, top, out: sm ? answer.join(", ") : "", cnt: num(Q.length), cntE: numE(Q.length) };
  },

  draw(st, g, { n, L, x, Q, sm, top, out, cnt, cntE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const R = Array.from({ length: n }, (_, s) => Array.from({ length: top }, (_, t) => { const c = L.filter((e) => e[0] === s + 1 && e[1] === t + 1).length; return c ? (c > 1 ? `●${c}` : "●") : ""; })), inw = (t) => st.on && t >= st.q - x && t <= st.q; table("t", R, (v, s, j) => { const w = inw(j + 1), id = st.on && st.idle.includes(s + 1); return v ? (w ? "g1!" : st.on ? "-" : "g0") : w ? (id ? "g2" : "g4") : st.on ? "-" : ""; }, { side: R.map((_, s) => [`máy ${s + 1}`, `server ${s + 1}`]), top: R[0].map((_, j) => String(j + 1)), sw: 56, max: 36, h: 28, size: 12 }); note("nn", st.on ? ["hàng lục: máy rảnh trong khoảng", "green row: idle within the window"] : ["●: một yêu cầu, theo thời gian", "●: a request, by time"], { size: 12.5 }); note("qn", ["truy vấn và kết quả:", "queries and results:"], { size: 13 }); cells("q", Q, (_, i) => (st.on && i === st.i ? "g1!" : "soft"), { max: 44, h: 28, idx: false }); if (st.R) { y -= 6; cells("r", st.R, (v, i) => (v === "" ? "~" : st.on && i === st.i ? "g2!" : "g2"), { max: 44, h: 28, idx: false }); } }
    if (st.done) ans(sm ? out : [`${cnt} kết quả`, `${cntE} results`]);
    g.text("floor", 0, y, "");
  },
};
