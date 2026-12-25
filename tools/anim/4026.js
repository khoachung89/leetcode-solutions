const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4026, Maximum Gap Between Stations. One jump decides everything, so push the worker before it as far left as possible and the worker after it as far right as possible, using one greedy sweep from each side. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cbc", "cbcdbc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aa", "aaaa"] },
    ex1: { name: ["Chỉ một công nhân", "A single worker"], input: ["a", "bab"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(3, 9), t = arr(m, () => "abc"[r(0, 2)]), s = t.filter(() => r(0, 2)); return [(s.length ? s : [t[0]]).slice(0, 5).join(""), t.join("")];
  },
  code: [
    ["sớm[i] = trạm đầu tiên khớp, quét trái → phải", "early[i] = first matching station, scanning left → right"],
    ["muộn[i] = trạm cuối cùng khớp, quét phải → trái", "late[i] = last matching station, scanning right → left"],
    ["tốt = 0", "best = 0"],
    ["với i = 1 … n − 1:", "for i = 1 … n − 1:"],
    ["    tốt = max(tốt, muộn[i] − sớm[i − 1])", "    best = max(best, late[i] − early[i − 1])"],
    ["return tốt", "return best"],
  ],

  record([S, T]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, m = T.length, L = [], R = Array(n); let j = 0; for (let i = 0; i < n; i++) { while (T[j] !== S[i]) j++; L[i] = j++; } j = m - 1; for (let i = n - 1; i >= 0; i--) { while (T[j] !== S[i]) j--; R[i] = j--; }
    const G = Array.from({ length: Math.max(0, n - 1) }, (_, i) => R[i + 1] - L[i]), answer = Math.max(0, ...G), w = G.indexOf(answer), big = w >= 0 ? S.split("").map((_, i) => (i <= w ? L[i] : R[i])) : L, plain = Math.max(0, ...L.slice(1).map((v, i) => v - L[i]));
    push(0, ["Mỗi công nhân một trạm cùng chữ", "Each worker gets a station with the same letter"], ["Công nhân đứng theo thứ tự, trạm được chọn phải <b>tiến dần sang phải</b>. Đây là một cách xếp.", "Workers keep their order, and the chosen stations must <b>move to the right</b>. Here is one assignment."], { P: L });
    push(0, ["Làm một bước nhảy thật dài", "Make one jump as long as possible"], n > 1 ? [`Bước nhảy là khoảng cách giữa hai trạm liên tiếp được chọn. Dài nhất có thể là <b>${answer}</b>.`, `A jump is the distance between two consecutive chosen stations. The longest possible is <b>${answer}</b>.`] : ["Chỉ có một công nhân nên không có bước nhảy nào: đáp án <b>0</b>.", "With a single worker there is no jump: the answer is <b>0</b>."], { P: big, hot: w });
    push(1, ["Thử mọi cách xếp?", "Try every assignment?"], ["Số cách xếp tăng rất nhanh. Bảng quy hoạch động công nhân × trạm cũng tới <b>10 tỉ</b> ô.", "The number of assignments explodes. Even a workers × stations table has <b>10 billion</b> cells."], { P: L });
    push(1, ["Cứ chọn trạm sớm nhất?", "Always take the earliest station?"], plain < answer ? [`Xếp ai cũng sớm nhất thì bước dài nhất chỉ là <b>${plain}</b>, kém ${answer}.`, `Placing everyone as early as possible gives a longest jump of only <b>${plain}</b>, short of ${answer}.`] : ["Ở đây tình cờ được, nhưng người đứng <b>sau</b> bước nhảy nên đi càng xa càng tốt, không phải càng sớm.", "It works here by luck, but the worker <b>after</b> the jump should go far, not early."], { P: L, bad: plain < answer });
    push(2, ["Chỉ một bước nhảy được tính", "Only one jump counts"], ["Xét riêng từng cặp công nhân cạnh nhau: người trước đứng <b>sớm nhất</b>, người sau đứng <b>muộn nhất</b>.", "Take each pair of neighbouring workers alone: the first stands as <b>early</b> as possible, the second as <b>late</b> as possible."], {});
    push(2, ["Quét từ trái: trạm sớm nhất", "Sweep from the left: earliest"], [`Gặp trạm khớp là nhận ngay: <b>${L.join(", ")}</b>. Người đứng trước luôn còn đủ chỗ.`, `Take the first station that fits: <b>${L.join(", ")}</b>. Everyone before still has room.`], { P: L, L: true, lines: [0] });
    push(2, ["Quét từ phải: trạm muộn nhất", "Sweep from the right: latest"], [`Làm ngược lại từ cuối: <b>${R.join(", ")}</b>. Người đứng sau luôn còn đủ chỗ.`, `The same from the end: <b>${R.join(", ")}</b>. Everyone after still has room.`], { P: R, L: true, R: true, late: true, lines: [1] });
    let b = 0; G.slice(0, 9).forEach((v, i) => { b = Math.max(b, v); push(2, [`Cặp ${S[i]}${i} và ${S[i + 1]}${i + 1}: nhảy ${v}`, `Pair ${S[i]}${i} and ${S[i + 1]}${i + 1}: jump ${v}`], [`Muộn nhất ${R[i + 1]} trừ sớm nhất ${L[i]} được <b>${v}</b>. Tốt nhất tới giờ ${b}.`, `Latest ${R[i + 1]} minus earliest ${L[i]} is <b>${v}</b>. Best so far ${b}.`], { P: S.split("").map((_, q) => (q <= i ? L[q] : R[q])), hot: i, L: true, R: true, b, lines: [3, 4] }); });
    end([`Bước nhảy dài nhất là <b>${answer}</b>.`, `The longest jump is <b>${answer}</b>.`], ["Hai lượt quét chuỗi trạm: khoảng <b>200.000</b> bước.", "Two sweeps over the stations: about <b>200,000</b> steps."], ["Chỉ một khoảng được tính thì <b>đẩy hai phía ra xa nhau</b>: tham lam từ trái cho bên trái, từ phải cho bên phải.", "When a single gap counts, <b>push the two sides apart</b>: greedy from the left for one, from the right for the other."], { P: big, hot: w, L: true, R: true, lines: [5] });
    return { answer, steps, S, T, L, R, n };
  },

  draw(st, g, { S, T, L, R, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const col = (i) => (st.hot >= 0 && st.hot !== undefined ? (i === st.hot ? "g0!" : i === st.hot + 1 ? "g1!" : "") : st.P ? (st.bad ? "red" : st.late ? "g1" : "g0") : "");
    note("wn", ["công nhân", "workers"]); const a = cells("s", [...S], (v, i) => col(i), { max: 44, h: 34 }); y += 30;
    const b = cells("t", [...T], (v, i) => (st.P && st.P.includes(i) ? col(st.P.indexOf(i)) : ""), { max: 44, h: 34 }); note("tn", ["trạm", "stations"]);
    if (st.P) st.P.forEach((p, i) => { const s = col(i), hot = s.includes("!"); g.line("l" + i, a.X(i), a.y + 38, b.X(p), b.y - 19, { c: s ? s.replace("!", "") : "soft", w: hot ? 4 : 2 }); });
    if (st.L) { const rows = [L], side = [["sớm", "early"]]; if (st.R) { rows.push(R); side.push(["muộn", "late"]); } table("m", rows, (v, i, j) => (st.hot >= 0 ? (i === 0 && j === st.hot ? "g0!" : i === 1 && j === st.hot + 1 ? "g1!" : "") : i ? "g1" : "g0"), { side, sw: 44, max: 44, h: 32 }); }
    if (st.b !== undefined) chips("b", [[`nhảy ${R[st.hot + 1] - L[st.hot]}`, `jump ${R[st.hot + 1] - L[st.hot]}`], [`tốt nhất ${st.b}`, `best ${st.b}`]], (v, i) => (i && st.b === answer ? "g2" : ""));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
