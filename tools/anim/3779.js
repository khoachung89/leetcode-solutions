const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3779, Minimum Number of Operations to Have Distinct Elements. What remains is always a tail of the array. Walk from the right collecting values, and the first one met twice must go, together with everything before it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 3, 8, 5, 3, 6, 8, 2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 8, 3, 6, 5, 8]] },
    ex1: { name: ["Không có số trùng", "No repeats"], input: [[4, 3, 5, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 11), () => r(1, 9))];
  },
  code: [
    ["đã gặp = tập rỗng", "seen = empty set"],
    ["với i = n − 1 → 0:", "for i = n − 1 → 0:"],
    ["    nếu nums[i] đã gặp:   return ⌊i / 3⌋ + 1", "    if nums[i] was seen:   return ⌊i / 3⌋ + 1"],
    ["    thêm nums[i] vào tập", "    add nums[i] to the set"],
    ["return 0", "return 0"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = new Map(); let hit = -1, tw = -1; const L = []; for (let i = n - 1; i >= 0; i--) { if (S.has(A[i])) { hit = i; tw = S.get(A[i]); break; } S.set(A[i], i); L.push(i); } const answer = hit < 0 ? 0 : Math.floor(hit / 3) + 1, rest = A.slice(answer * 3);
    push(0, ["Mỗi lần xóa ba số đầu tiên", "Each operation removes the first three"], ["Làm đến khi các số còn lại <b>đôi một khác nhau</b>. Còn ít hơn ba số thì xóa hết.", "Go on until the remaining numbers are <b>all different</b>. With fewer than three left, all go."], {});
    push(0, [`Cần ${answer} thao tác`, `It takes ${answer} operation${es(answer)}`], answer ? (rest.length ? [`Còn lại <b>${rest.slice(0, 9).join(", ")}${rest.length > 9 ? ", …" : ""}</b>, không trùng nhau.`, `What remains, <b>${rest.slice(0, 9).join(", ")}${rest.length > 9 ? ", …" : ""}</b>, has no repeat.`] : ["Mảng thành <b>rỗng</b>, cũng được tính là không trùng.", "The array becomes <b>empty</b>, which counts as all different."]) : ["Mảng đã <b>không có số trùng</b>.", "There is <b>no repeat</b> already."], { cut: answer });
    push(1, ["Xóa rồi kiểm tra lại từ đầu?", "Remove, then check all over again?"], ["Mỗi lần kiểm tra quét cả mảng, tới n/3 lần: <b>chậm</b> với 100.000 số.", "Every check scans the array, up to n/3 times: <b>slow</b> for 100,000 numbers."], {});
    push(1, ["Phần còn lại trông thế nào?", "What does the remainder look like?"], ["Luôn là <b>đoạn cuối mảng</b>, bắt đầu ở vị trí 0, 3, 6, … Nên hãy đi <b>từ phải sang</b>.", "Always <b>a tail</b> starting at place 0, 3, 6, … So walk <b>from the right</b>."], {});
    push(2, ["Tập các số đã gặp", "The set of numbers seen"], ["Đi từ cuối mảng, tập đang <b>rỗng</b>.", "Start at the end with an <b>empty</b> set."], { fr: n, lines: [0] });
    L.slice(0, 12).forEach((i) => push(2, [`Vị trí ${i}: số ${num(A[i])}`, `Place ${i}: number ${numE(A[i])}`], ["Chưa gặp: <b>giữ được</b>, cho vào tập.", "Not seen yet: <b>it can stay</b>, add it."], { fr: i, at: i, lines: [1, 3] }));
    if (hit >= 0) { push(2, [`Vị trí ${hit}: số ${num(A[hit])} đã gặp!`, `Place ${hit}: ${numE(A[hit])} was seen!`], [`Nó trùng với vị trí ${tw}. Vậy vị trí ${hit} <b>buộc phải bị xóa</b>.`, `It repeats place ${tw}. So place ${hit} <b>must be removed</b>.`], { fr: hit + 1, at: hit, bad: hit, tw, lines: [1, 2] }); push(2, [`Vị trí ${hit} thuộc bộ ba thứ ${answer}`, `Place ${hit} is in triple number ${answer}`], [`⌊${hit} / 3⌋ + 1 = <b>${answer}</b> thao tác.`, `⌊${hit} / 3⌋ + 1 = <b>${answer}</b> operation${es(answer)}.`], { fr: hit + 1, bad: hit, tw, cut: answer, lines: [2] }); }
    else push(2, ["Đi hết mà không gặp số trùng", "The start is reached with no repeat"], ["Không phải xóa gì: <b>0</b>.", "Nothing to remove: <b>0</b>."], { fr: 0, lines: [4] });
    end([`Cần <b>${answer}</b> thao tác.`, `<b>${answer}</b> operation${es(answer)}.`], ["Một lượt duyệt với tập băm: <b>thời gian tuyến tính</b>.", "One pass with a hash set: <b>linear time</b>."], ["Chỉ được xóa ở đầu? Phần giữ lại là đoạn cuối, nên <b>đi từ phải sang</b>.", "Only the front can be removed? The rest is a tail, so <b>walk from the right</b>."], { cut: answer, lines: [answer ? 2 : 4] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const g3 = Math.ceil(n / 3), c = Math.min(46, (W - 10 - (g3 - 1) * 8) / n), tw = c * n + (g3 - 1) * 8, X = (i) => W / 2 - tw / 2 + (i + 0.5) * c + Math.floor(i / 3) * 8, cut = (st.cut || 0) * 3; note("n", ["mảng nums, chia sẵn từng bộ ba", "nums, marked off in triples"], { size: 13 });
    const y0 = y + (st.bad != null ? 38 : 20); if (st.bad != null) g.line("arc", X(st.bad), y0 - 20, X(st.tw), y0 - 20, { c: "red", w: 2, bend: -20 });
    A.forEach((v, i) => { const l = i < cut ? "red~" : i === st.bad ? "red!" : i === st.at ? "g2!" : st.fr != null ? (i >= st.fr ? (i === st.tw ? "g2!" : "g2") : "-") : st.cut != null ? "g2" : ""; g.box("a" + i, X(i), y0, c - 5, 36, { t: v, size: 17, bold: true, r: 6, ...look(l) }); g.text("i" + i, X(i), y0 + 28, i, { size: 12.5 }); });
    for (let t = 0; t < g3; t++) { const a = X(t * 3) - c / 2 + 3, b = X(Math.min(n - 1, t * 3 + 2)) + c / 2 - 3, on = t < (st.cut || 0), yy = y0 + 44; g.line("u" + t, a, yy, b, yy, { c: on ? "red" : "line", w: on ? 3 : 2 }); g.text("t" + t, (a + b) / 2, yy + 14, on ? [`xóa ${t + 1}`, `cut ${t + 1}`] : String(t + 1), { size: 13, bold: on, c: on ? "red" : undefined }); } y = y0 + 68;
    if (st.fr != null) { const S = A.slice(st.fr).reverse(); note("sn", S.length ? ["tập đã gặp", "seen so far"] : ["tập đã gặp: rỗng", "seen so far: empty"], { size: 13 }); if (S.length) chips("s", S, (v) => (st.bad != null && v === A[st.bad] ? "red!" : "g2"), { size: 15, min: 34 }); }
    if (st.done) ans([`${answer} thao tác`, `${answer} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
