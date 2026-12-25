const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3291, Minimum Number of Valid Strings to Form Target I. If a prefix of length L fits at a spot, every shorter one fits too. So each position can jump anywhere up to its reach, and the question becomes the fewest jumps to the end. Viewers play, pause, step or scrub, switch language, change speed and try random words and a target.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["abca", "bcb", "cab"], "abcbcabca"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["abc", "aaaaa", "bcdef"], "aabcdabc"] },
    ex1: { name: ["Kẹt giữa đường", "Stuck on the way"], input: [["abc"], "abcabd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const W = arr(r(2, 3), () => arr(r(2, 4), () => "abc"[r(0, 2)]).join("")); let t = ""; while (t.length < 6) { const w = W[r(0, W.length - 1)]; t += w.slice(0, r(1, w.length)); } if (r(0, 3) === 0) t += "abc"[r(0, 2)]; return [W, t.slice(0, 9)];
  },
  code: [
    ["với[i] = tiền tố dài nhất của một từ nào đó khớp với đích tại i", "reach[i] = longest prefix of any word that matches the target at i"],
    ["đang ở 0,   số mảnh = 1,   xa nhất = với[0]", "at 0,   pieces = 1,   far = reach[0]"],
    ["khi chưa tới cuối:", "until the end is reached:"],
    ["    trong các vị trí tới được,   chọn q có   q + với[q]   lớn nhất", "    among reachable positions,   pick q with the largest   q + reach[q]"],
    ["    không xa hơn được:   trả về −1", "    it goes no farther:   return −1"],
    ["    cắt tại q,   số mảnh += 1,   xa nhất = q + với[q]", "    cut at q,   pieces += 1,   far = q + reach[q]"],
    ["trả về số mảnh", "return pieces"],
  ],

  record([Ws, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = t.length, R = new Int32Array(n), wh = new Int32Array(n).fill(-1); Ws.forEach((w, z) => { for (let i = 0; i < n; i++) { let k = 0; while (k < w.length && i + k < n && w[k] === t[i + k]) k++; if (k > R[i]) { R[i] = k; wh[i] = z; } } }); const sm = n <= 10 && Ws.length <= 5 && Ws.every((w) => w.length <= 10); let p = 0, far = R[0], answer = far ? 1 : -1; const C = [0], T = []; while (answer > 0 && far < n) { let q = p, b = far; for (let i = p + 1; i <= far; i++) if (i + R[i] > b) { b = i + R[i]; q = i; } if (b === far) { answer = -1; if (sm) T.push({ C: [...C], p, far, bad: true }); break; } const o = far; p = q; far = b; answer++; C.push(q); if (sm) T.push({ C: [...C], p, far, o, q }); } const ok = answer > 0, P = ok ? C.map((c, i) => t.slice(c, C[i + 1] ?? n)) : [];
    push(0, ["Cắt đích thành ít mảnh nhất", "Cut the target into the fewest pieces"], ["Mỗi mảnh phải là <b>phần đầu</b> của một từ trong danh sách.", "Each piece must be <b>the beginning</b> of some word in the list."], {});
    push(0, ok ? [`Cần ${num(answer)} mảnh`, `It takes ${numE(answer)} piece${es(answer)}`] : ["Không cắt được", "It cannot be cut"], ok ? [sm ? P.join(" + ") + "." : "Đó là số mảnh ít nhất.", sm ? P.join(" + ") + "." : "That is the fewest possible."] : ["Khi đó trả về −1.", "Then we return −1."], ok ? { C: [...C], fin: true } : {});
    push(1, ["Luôn lấy mảnh dài nhất?", "Always take the longest piece?"], ["Có thể kết thúc ở chỗ mà <b>không từ nào bắt đầu được</b>. Đôi khi nên cắt ngắn hơn.", "It may end where <b>no word can begin</b>. Sometimes a shorter cut is better."], {});
    push(2, ["Khớp dài thì khớp ngắn cũng được", "A long match allows shorter ones"], ["Vậy ở mỗi vị trí chỉ cần nhớ <b>tiền tố dài nhất</b> khớp được: từ đó cắt ở đâu trong tầm ấy cũng được.", "So each position only remembers its <b>longest matching prefix</b>: any cut within that reach is fine."], { k: 0, lines: [0] });
    if (sm) for (let i = 0; i < n; i++) push(2, [`Từ ${i}: ${R[i] ? `xa nhất ${num(R[i])} chữ` : "không khớp từ nào"}`, `From ${i}: ${R[i] ? `up to ${numE(R[i])} letter${es(R[i])}` : "no word fits"}`], R[i] ? [`“${t.slice(i, i + R[i])}” là phần đầu của “${Ws[wh[i]]}”.`, `“${t.slice(i, i + R[i])}” begins “${Ws[wh[i]]}”.`] : [`Không từ nào bắt đầu bằng “${t[i]}”.`, `No word begins with “${t[i]}”.`], { k: i + 1, i, wz: wh[i], lines: [0] }); else push(2, ["Tính tầm với của mọi vị trí", "Find the reach of every position"], ["Hàm Z tính nhanh cho mỗi từ.", "The Z function does it quickly for each word."], { lines: [0] });
    if (sm) push(2, R[0] ? [`Mảnh đầu tới được ${num(R[0])}`, `The first piece reaches ${numE(R[0])}`] : ["Không có mảnh đầu", "No first piece"], R[0] ? ["Giờ đây là bài <b>nhảy ít bước nhất</b> tới cuối.", "Now it is the puzzle of <b>fewest jumps</b> to the end."] : ["Ngay chữ đầu đã không khớp. <b>Trả về −1</b>.", "Even the first letter fits nothing. <b>Return −1</b>."], { k: n, C: [0], p: 0, far: R[0], cur: 0, lines: R[0] ? [1] : [1, 4] });
    T.forEach((t1) => push(2, t1.bad ? ["Không đi xa hơn được", "It goes no farther"] : [`Cắt tại ${t1.q}, tới được ${t1.far}`, `Cut at ${t1.q}, reaching ${t1.far}`], t1.bad ? [`Mọi vị trí tới được đều không vượt qua ${t1.far}. <b>Trả về −1</b>.`, `No reachable position gets past ${t1.far}. <b>Return −1</b>.`] : [`Trong các vị trí tới ${t1.o}, vị trí ${t1.q} <b>vươn xa nhất</b>. Đã dùng ${num(t1.C.length)} mảnh.`, `Of the positions up to ${t1.o}, position ${t1.q} <b>reaches farthest</b>. That is ${numE(t1.C.length)} pieces.`], { ...t1, k: n, cur: t1.q ?? t1.p, lines: t1.bad ? [2, 3, 4] : [2, 3, 5] }));
    end(ok ? [`Ít nhất <b>${num(answer)}</b> mảnh.`, `At least <b>${numE(answer)}</b> piece${es(answer)}.`] : ["Không cắt được: <b>−1</b>.", "It cannot be cut: <b>−1</b>."], ["Hàm Z cho mỗi từ rồi nhảy một lượt: <b>O(tổng độ dài + số từ × n)</b>.", "Z function per word, then one sweep: <b>O(total length + words × n)</b>."], ["Từ mỗi chỗ nhảy được <b>cả một đoạn liền</b>? Dùng cách nhảy tham lam theo tầng.", "Each spot can jump to <b>a whole range</b>? Use the greedy layered jump."], ok ? { C: [...C], fin: true, lines: [6] } : { k: n, lines: [4] });
    return { answer, steps, Ws, t, R: [...R], n, sm };
  },

  draw(st, g, { Ws, t, R, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đích quá dài để vẽ)", "(target too long to draw)"]); else { const co = ["g0", "g1", "g3", "g4", "g2"], C = st.C, pc = (i) => { let q = -1; C.forEach((c, j) => { if (i >= c) q = j; }); return q; }; note("wn", ["các từ:", "words:"], { size: 13 }); chips("w", Ws, (_, z) => (z === st.wz ? "g2!" : ""), { size: 15, h: 26 }); const X = cells("t", [...t], (_, i) => (st.fin || (C && st.far != null && i < st.far) ? co[pc(i) % 5] + (st.fin ? "!" : "") : i === st.i ? "g2!" : ""), { max: 38, h: 34 }), d = n > 1 ? X.X(1) - X.X(0) : 0; if (C) C.slice(1).forEach((c) => g.line("c" + c, X.X(c) - d / 2, X.y - 24, X.X(c) - d / 2, X.y + 22, { c: "ink", w: 2.5, dash: true, layer: 2 }));
    if (st.k != null) { note("rn", ["từ mỗi vị trí, vươn tới đâu:", "how far each position reaches:"], { size: 13 }); for (let i = 0; i < n; i++) { if (i < st.k && R[i]) { const a = X.X(i) - d / 2 + 2, b = X.X(i + R[i] - 1) + d / 2 - 2, lk = i === st.cur ? (st.bad ? "red!" : "g2#") : i === st.i ? "g2!" : C && st.o != null && i > st.C.at(-2) && i <= st.o ? "g0!" : C && !(i <= st.far) ? "-" : "g0"; g.box("r" + i, (a + b) / 2, y + 8, b - a, 14, { t: t.slice(i, i + R[i]), size: 11.5, bold: true, r: 4, ...look(lk) }); } else if (i < st.k) g.text("r0" + i, X.X(i), y + 8, "✗", { size: 12, c: "red" }); y += 17; } y += 4; } }
    if (st.done) ans(answer < 0 ? "−1" : [`${answer} mảnh`, `${answer} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
