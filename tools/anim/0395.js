const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 395, Longest Substring with At Least K Repeating Characters. A letter that is too rare in a stretch can never be part of an answer inside it. So it is a wall, the stretch falls apart there, and every piece is judged again by its own counts. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 6 to 14 letters over five letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbacdcabaeaa", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["ababbc", 2] },
    ex1: { name: ["Không đoạn nào đạt", "Nothing qualifies"], input: ["ababacb", 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(6, 14), () => "aaabbbccde"[r(0, 9)]).join(""), r(2, 3)];
  },
  code: [
    ["giải(đoạn):", "solve(stretch):"],
    ["    ngắn hơn k:     trả về 0", "    shorter than k:     return 0"],
    ["    đếm từng chữ TRONG đoạn này", "    count each letter INSIDE this stretch"],
    ["    chữ nào có ít hơn k lần là bức tường", "    a letter seen fewer than k times is a wall"],
    ["    không có tường:     trả về độ dài đoạn", "    no walls:     return the length of the stretch"],
    ["    cắt tại các bức tường,     trả về kết quả lớn nhất của các mảnh", "    cut at the walls,     return the largest result of the pieces"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, J = [{ a: 0, b: n, d: 0 }], S = []; let answer = 0, ba = -1; for (let h = 0; h < J.length; h++) { const { a, b, d } = J[h], c = {}; if (b - a < k) { S.push({ a, b, d, sh: 1 }); continue; } for (let i = a; i < b; i++) c[s[i]] = (c[s[i]] || 0) + 1; const wk = Object.keys(c).filter((x) => c[x] < k).sort(); if (!wk.length) { if (b - a > answer) { answer = b - a; ba = a; } S.push({ a, b, d, ok: 1, c }); continue; } const kd = []; let st = a; for (let i = a; i <= b; i++) if (i === b || wk.includes(s[i])) { if (i > st) { kd.push(J.length); J.push({ a: st, b: i, d: d + 1 }); } st = i + 1; } S.push({ a, b, d, c, wk, kd }); } const sm = n <= 15, D = Math.max(...J.map((x) => x.d)) + 1, w = (t) => s.slice(t.a, t.b), sub = (n * (n + 1)) / 2;
    push(0, [`Đoạn dài nhất, chữ nào cũng có từ ${num(k)} lần`, `The longest stretch with every letter ${numE(k)}+ times`], [`${sm ? `Chuỗi “${s}”. ` : ""}Tìm đoạn liền nhau dài nhất mà <b>mọi chữ có mặt trong đó</b> đều xuất hiện ít nhất ${num(k)} lần <b>trong chính đoạn ấy</b>.`, `${sm ? `The string “${s}”. ` : ""}Find the longest unbroken stretch in which <b>every letter present</b> occurs at least ${numE(k)} time${es(k)} <b>within that stretch</b>.`], { k: 0 });
    push(0, answer ? [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`] : ["Không đoạn nào đạt: 0", "No stretch qualifies: 0"], [answer && sm ? `Đoạn “${s.slice(ba, ba + answer)}”.` : answer ? "Mọi chữ trong đoạn đều đủ số lần." : "Đoạn nào cũng có chữ quá hiếm.", answer && sm ? `The stretch “${s.slice(ba, ba + answer)}”.` : answer ? "Every letter in it is frequent enough." : "Every stretch has a letter that is too rare."], { k: 0, bst: 1 });
    push(1, ["Kéo một cửa sổ trượt?", "Slide a window?"], [`Thêm một chữ có thể làm cửa sổ <b>hỏng</b> (chữ mới quá hiếm) hoặc làm nó <b>đạt</b>, nên không biết lúc nào nên co lại. Thử mọi đoạn thì có ${num(sub)}, dài 10.000 chữ là 50 triệu.`, `One more letter may <b>break</b> the window (a new rare letter) or <b>complete</b> it, so there is no telling when to shrink. Trying all stretches means ${numE(sub)}, or 50 million for 10,000 letters.`], { k: 0 });
    push(2, ["Chữ quá hiếm là một bức tường", "A letter that is too rare is a wall"], [`Trong cả đoạn mà chữ c có ít hơn ${num(k)} lần, thì đoạn con nào chứa c cũng thiếu. Vậy đáp án <b>không bao giờ đi qua c</b>: cắt tại đó.`, `If c occurs fewer than ${numE(k)} times in the whole stretch, any part containing c lacks it too. So the answer <b>never crosses c</b>: cut there.`], { k: 0, lines: [0, 3] });
    if (sm) S.forEach((t, q) => { if (t.sh) return; const cn = Object.keys(t.c).sort(); push(2, t.ok ? [`“${w(t)}”: không có tường, dài ${t.b - t.a}`, `“${w(t)}”: no walls, length ${t.b - t.a}`] : [`“${w(t)}”: tường là ${t.wk.join(", ")}`, `“${w(t)}”: wall${es(t.wk.length)} ${t.wk.join(", ")}`], t.ok ? [`Chữ nào cũng có từ ${k} lần: <b>cả đoạn đạt</b>.`, `Each letter occurs ${k}+ times: <b>the whole stretch qualifies</b>.`] : t.kd.length ? [`Còn các mảnh ${t.kd.map((x) => `“${w(J[x])}”`).join(", ")}. Trong mỗi mảnh phải <b>đếm lại</b>.`, `The pieces are ${t.kd.map((x) => `“${w(J[x])}”`).join(", ")}. Inside each, <b>count again</b>.`] : ["Toàn là tường, không còn mảnh nào.", "All walls, no pieces remain."], { k: q + 1, cn: cn.map((x) => [x, t.c[x]]), cur: q, lines: t.ok ? [2, 3, 4] : [2, 3, 5] }); }); else push(2, ["Cắt và đếm lại", "Cut and count again"], [`${num(J.length)} đoạn được xét.`, `${numE(J.length)} stretch${J.length === 1 ? "" : "es"} looked at.`], { k: 0, lines: [2, 3, 4, 5] });
    if (sm && S.some((t) => t.sh)) push(2, [`Mảnh ngắn hơn ${k} thì bỏ`, `Pieces shorter than ${k} are dropped`], ["Có bao nhiêu chữ cũng không đủ số lần.", "They cannot hold enough of any letter."], { k: S.length, lines: [1] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Mỗi lần cắt mất ít nhất một loại chữ, nên sâu nhiều nhất 26 tầng: <b>O(26 · n)</b>.", "Each cut removes at least one letter kind, so at most 26 levels: <b>O(26 · n)</b>."], ["Tìm thứ <b>chắc chắn không thuộc đáp án</b>, cắt tại đó rồi giải từng mảnh: chia để trị.", "Find what <b>can never be in the answer</b>, cut there and solve the pieces: divide and conquer."], { k: S.length, bst: 1 });
    return { answer, steps, s: sm ? s : "", S, D, sm, kk: k, ba, bl: answer, as: num(answer), answer };
  },

  draw(st, g, { s, S, D, sm, kk, ba, bl, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const n = s.length, cw = Math.min(38, (W - 4) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, rh = 44, y0 = y + 20, kn = new Set([0]); S.slice(0, st.k).forEach((t) => (t.kd || []).forEach((x) => kn.add(x))); S.forEach((t, q) => { if (!kn.has(q)) return; const yy = y0 + t.d * rh, pr = q < st.k; for (let i = t.a; i < t.b; i++) { const wl = pr && t.wk && t.wk.includes(s[i]), bst = st.bst && bl && i >= ba && i < ba + bl; g.box("c" + t.d + "_" + i, X(i), yy, cw - 4, 32, { t: s[i], size: Math.max(12, Math.min(17, cw * 0.6)), bold: true, r: 5, c: wl ? "red" : bst || (pr && t.ok) ? "g2" : t.sh && pr ? "soft" : "g0", fill: wl || (bst && (st.k === 0 || t.ok)) ? "solid" : t.sh && pr ? "none" : "tint", dash: !!(t.sh && pr) }); } if (st.cur === q) g.box("fr", (X(t.a) + X(t.b - 1)) / 2, yy, (t.b - t.a) * cw + 1, 40, { t: "", r: 8, c: "g1", fill: "none", on: true, layer: 2 }); }); y = y0 + (D - 1) * rh + 30; if (st.cn) chips("cn", st.cn.map(([x, c]) => `${x} ×${c}`), (v, i) => (st.cn[i][1] < kk ? "red" : "g2"), { size: 14, h: 28 }); else y += 34; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
