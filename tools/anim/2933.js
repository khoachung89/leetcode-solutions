const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2933, High-Access Employees. Turn HHMM into minutes, group by name and sort. If any three visits fit in under an hour, then three neighbors in sorted order do too, so slide a window of three. Viewers play, pause, step or scrub, switch language, change speed and try random a few employees with their visits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["a", "0905"], ["b", "0850"], ["a", "0840"], ["c", "0830"], ["b", "0952"], ["a", "1040"], ["c", "0800"], ["a", "0930"], ["b", "0915"], ["c", "0900"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["a", "0549"], ["b", "0457"], ["a", "0532"], ["a", "0621"], ["b", "0540"]]] },
    ex1: { name: ["Đúng 60 phút thì không tính", "Exactly 60 minutes does not count"], input: [[["x", "0100"], ["x", "0130"], ["x", "0200"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 10), () => ["ab"[r(0, 1)], String(r(8, 10)).padStart(2, "0") + String(r(0, 59)).padStart(2, "0")])];
  },
  code: [
    ["gom giờ truy cập theo tên,     đổi HHMM thành phút: HH × 60 + MM", "group the visits by name,     turn HHMM into minutes: HH × 60 + MM"],
    ["với mỗi nhân viên:", "for each employee:"],
    ["    xếp các giờ tăng dần", "    sort the times"],
    ["    với mỗi ba giờ liên tiếp t[i], t[i + 1], t[i + 2]:", "    for each three in a row t[i], t[i + 1], t[i + 2]:"],
    ["        t[i + 2] − t[i] < 60:   nhận tên này", "        t[i + 2] − t[i] < 60:   keep this name"],
    ["trả về các tên đã nhận", "return the kept names"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = new Map(); for (const [p, t] of L) { if (!M.has(p)) M.set(p, []); M.get(p).push(Number(t.slice(0, 2)) * 60 + Number(t.slice(2))); } const nm = [...M.keys()], sm = L.length <= 14 && nm.length <= 4 && nm.every((p) => p.length <= 6), fm = (v) => `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`, answer = [], T = [], G = []; for (const p of nm) { const t = M.get(p).sort((a, b) => a - b); let w = -1; for (let i = 0; i + 2 < t.length && w < 0; i++) if (t[i + 2] - t[i] < 60) w = i; if (w >= 0) answer.push(p); G.push(t); T.push({ p, t, w, R: [...answer] }); }
    push(0, ["Ai truy cập ba lần trong một giờ?", "Who visits three times in an hour?"], ["Ba lần phải nằm trong khoảng <b>dưới 60 phút</b>, cùng một ngày.", "The three must fit in <b>less than 60 minutes</b>, on the same day."], {});
    push(0, answer.length ? [`Có ${num(answer.length)} người`, `There ${answer.length === 1 ? "is one" : `are ${numE(answer.length)}`}`] : ["Không có ai", "Nobody does"], answer.length ? [`Đó là <b>${answer.slice(0, 6).join(", ")}${answer.length > 6 ? ", …" : ""}</b>.`, `Namely <b>${answer.slice(0, 6).join(", ")}${answer.length > 6 ? ", …" : ""}</b>.`] : ["Đáp án rỗng.", "The answer is empty."], { R: answer, fin: true });
    push(1, ["Thử mọi bộ ba của mỗi người?", "Try every triple per person?"], ["Tốn <b>O(k³)</b> cho người có k lần. Và \"0959\" với \"1001\" trông xa nhau mà chỉ cách <b>2 phút</b>.", "That is <b>O(k³)</b> for k visits. And \"0959\" and \"1001\" look far apart but are <b>2 minutes</b> away."], {});
    push(2, ["Gom theo tên, đổi ra phút", "Group by name, turn into minutes"], ["Trừ hai số phút là ra <b>khoảng cách thật</b>.", "Subtracting minutes gives the <b>real distance</b>."], { G2: true, lines: [0] });
    if (sm) T.forEach((t, z) => { const n = t.t.length; push(2, n < 3 ? [`${t.p}: chỉ có ${n} lần`, `${t.p}: only ${n} visit${es(n)}`] : t.w >= 0 ? [`${t.p}: nhận`, `${t.p}: keep`] : [`${t.p}: không nhận`, `${t.p}: no`], n < 3 ? ["Không đủ ba lần.", "Three are needed."] : t.w >= 0 ? [`Từ ${fm(t.t[t.w])} đến ${fm(t.t[t.w + 2])} là <b>${t.t[t.w + 2] - t.t[t.w]}</b> phút, dưới 60.`, `From ${fm(t.t[t.w])} to ${fm(t.t[t.w + 2])} is <b>${t.t[t.w + 2] - t.t[t.w]}</b> minutes, under 60.`] : [`Ba lần liên tiếp gần nhất cũng cách <b>${Math.min(...t.t.slice(2).map((v, i) => v - t.t[i]))}</b> phút.`, `Even the closest three in a row span <b>${Math.min(...t.t.slice(2).map((v, i) => v - t.t[i]))}</b> minutes.`], { G2: true, z, w: t.w, R: t.R, lines: t.w >= 0 ? [1, 2, 3, 4] : [1, 2, 3] }); }); else push(2, ["Trượt cửa sổ ba giờ liên tiếp", "Slide a window of three"], ["Chỉ cần xét ba giờ <b>đứng cạnh nhau</b> sau khi xếp.", "Only <b>neighbors</b> in sorted order need checking."], { lines: [1, 2, 3, 4] });
    end(answer.length ? [`Kết quả: <b>${answer.slice(0, 6).join(", ")}${answer.length > 6 ? ", …" : ""}</b>.`, `The result: <b>${answer.slice(0, 6).join(", ")}${answer.length > 6 ? ", …" : ""}</b>.`] : ["Danh sách <b>rỗng</b>.", "An <b>empty</b> list."], ["Sắp xếp là tốn nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Có k thứ nằm gần nhau thì sau khi xếp chúng <b>đứng liền nhau</b>.", "If k things are close, after sorting they <b>stand together</b>."], { R: answer, fin: true, G2: true, lines: [5] });
    return { answer, steps, L, nm, G, sm, answer, tx: G.map((t) => t.map(fm)) };
  },

  draw(st, g, { L, nm, G, sm, answer, tx }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều bản ghi để vẽ)", "(too many records to draw)"]); else { const co = ["g0", "g1", "g3", "g4"]; if (!st.G2) { note("ln", ["các bản ghi (tên, giờ):", "the records (name, time):"], { size: 13 }); chips("l", L.map((q) => `${q[0]} ${q[1]}`), (_, i) => (st.fin && !answer.includes(L[i][0]) ? "-" : co[nm.indexOf(L[i][0])]), { size: 14 }); } else { const all = G.flat(), lo = Math.min(...all), hi = Math.max(...all, lo + 60), x0 = 56, w = W - x0 - 18, X = (v) => x0 + (v - lo) / (hi - lo) * w; for (let v = Math.ceil(lo / 60) * 60; v <= hi; v += 60) { g.line("hr" + v, X(v), y + 4, X(v), y + 6 + nm.length * 34, { c: "line", w: 1.4 }); g.text("ht" + v, X(v), y + 17 + nm.length * 34, `${v / 60}:00`, { size: 12.5 }); } nm.forEach((p, i) => { const at = y + 22 + i * 34, me = st.z === i, off = st.z != null && !me; g.text("n" + i, x0 - 14, at, p, { size: 15, bold: true, a: "end", c: st.fin ? (answer.includes(p) ? "g2" : "soft") : co[i] }); if (me && st.w >= 0) g.box("wn", (X(G[i][st.w]) + X(G[i][st.w + 2])) / 2, at, X(G[i][st.w + 2]) - X(G[i][st.w]) + 20, 24, { t: "", r: 12, ...look("g2!") }); g.line("ln" + i, x0, at, x0 + w, at, { c: "line", w: 1.6 }); G[i].forEach((v, j) => g.box("d" + i + "_" + j, X(v), at, 11, 11, { t: "", r: 5.5, layer: 2, ...look(off ? co[i] + "-" : co[i] + "#") })); }); y += nm.length * 34 + 32; if (st.z != null) chips("t", tx[st.z], (_, j) => (st.w >= 0 && j >= st.w && j <= st.w + 2 ? "g2!" : co[st.z]), { size: 14 }); } if (st.R && !st.done) chips("r", [[`nhận: ${st.R.join(", ") || "chưa có"}`, `kept: ${st.R.join(", ") || "none"}`]], () => "g2", { size: 13 }); }
    if (st.done) ans(answer.length > 5 ? [`${answer.length} người`, `${answer.length} people`] : answer.length ? answer.join(", ") : ["không có ai", "nobody"]);
    g.text("floor", 0, y, "");
  },
};
