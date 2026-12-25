const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3043, Find the Length of the Longest Common Prefix. Put every prefix of the first list in a set by cutting last digits. Then cut each number of the second list from the right until it is in the set; what is left is its longest shared prefix. Viewers play, pause, step or scrub, switch language, change speed and try random two short lists of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1234, 129, 57], [12988, 5701, 12345]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 10, 100], [1000]] },
    ex1: { name: ["Không chung chữ số đầu", "No shared first digit"], input: [[21, 31], [12, 13]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const f = () => Number("12"[r(0, 1)] + arr(r(1, 3), () => r(1, 3)).join("")); return [arr(r(1, 3), f), arr(r(1, 3), f)];
  },
  code: [
    ["tập = rỗng,     dài nhất = 0", "set = empty,     longest = 0"],
    ["với mỗi x trong dãy 1:", "for each x in list 1:"],
    ["    chừng nào x > 0 và x chưa có:   thêm x,   bỏ chữ số cuối", "    while x > 0 and x is new:   add x,   drop its last digit"],
    ["với mỗi y trong dãy 2:", "for each y in list 2:"],
    ["    chừng nào y > 0 và y không có trong tập:   bỏ chữ số cuối", "    while y > 0 and y is not in the set:   drop its last digit"],
    ["    dài nhất = max(dài nhất, số chữ số của y)", "    longest = max(longest, digits of y)"],
    ["trả về dài nhất", "return longest"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = A.length <= 6 && B.length <= 6, S = new Set(), T = []; for (let i = 0; i < A.length; i++) { let x = A[i]; const nw = []; while (x > 0 && !S.has(x)) { S.add(x); nw.push(x); x = Math.floor(x / 10); } if (sm) T.push({ i, nw, stop: x, S: [...S] }); } let answer = 0, bj = -1; const SS = [...S], TT = []; for (let j = 0; j < B.length; j++) { let q = B[j]; const c = [q]; while (q > 0 && !S.has(q)) { q = Math.floor(q / 10); if (q) c.push(q); } const l = q ? String(q).length : 0, up = l > answer; if (up) { answer = l; bj = j; } if (sm) TT.push({ j, c, hit: q, l, up, m: answer }); } const px = bj < 0 ? "" : String(B[bj]).slice(0, answer), ai = bj < 0 ? -1 : A.findIndex((v) => String(v).startsWith(px));
    push(0, ["Chung nhiều chữ số đầu nhất", "Sharing the most leading digits"], ["Chọn <b>một số ở mỗi dãy</b> sao cho phần đầu giống nhau dài nhất.", "Pick <b>one number from each list</b> with the longest equal beginning."], {});
    push(0, answer ? [`Dài nhất là ${answer} chữ số`, `The longest has ${answer} digit${es(answer)}`] : ["Không cặp nào chung", "No pair shares any"], answer ? [`${A[ai]} và ${B[bj]} cùng bắt đầu bằng <b>${px}</b>.`, `${A[ai]} and ${B[bj]} both start with <b>${px}</b>.`] : ["Đáp án là <b>0</b>.", "The answer is <b>0</b>."], { best: true });
    push(1, ["So từng cặp?", "Compare every pair?"], ["Mỗi dãy 50.000 số là <b>2,5 tỉ</b> cặp.", "With 50,000 numbers in each list that is <b>2.5 billion</b> pairs."], {});
    push(2, ["Tiền tố = bỏ dần chữ số cuối", "Prefixes = drop last digits"], ["Một số chỉ có nhiều nhất <b>9 tiền tố</b>. Cất hết vào một tập.", "A number has at most <b>9 prefixes</b>. Keep them all in a set."], { S: [], lines: [0] });
    T.forEach((t) => push(2, [`Cất tiền tố của ${A[t.i]}`, `Store the prefixes of ${A[t.i]}`], !t.nw.length ? [`${A[t.i]} <b>đã có</b>, mọi tiền tố ngắn hơn cũng có.`, `${A[t.i]} is <b>already in</b>, and so are all shorter ones.`] : t.stop ? [`Tới <b>${t.stop}</b> thì đã có, dừng sớm.`, `<b>${t.stop}</b> is already in, so stop early.`] : [`Thêm <b>${t.nw.length}</b> tiền tố.`, `That adds <b>${t.nw.length}</b> prefix${t.nw.length === 1 ? "" : "es"}.`], { ...t, lines: [1, 2] }));
    TT.forEach((t) => push(2, [`Cắt dần ${B[t.j]}`, `Cut down ${B[t.j]}`], t.hit ? [`<b>${t.hit}</b> có trong tập: ${t.l} chữ số${t.up ? ", dài nhất" : ""}.`, `<b>${t.hit}</b> is in the set: ${t.l} digit${es(t.l)}${t.up ? ", the longest" : ""}.`] : ["Cắt hết mà không có trong tập.", "Nothing is left and none was in the set."], { ...t, S: SS, lines: [3, 4, 5] })); if (!sm) push(2, ["Cất rồi cắt dần", "Store, then cut down"], [`Tập có ${num(S.size)} tiền tố.`, `The set has ${numE(S.size)} prefixes.`], { lines: [1, 2, 3, 4, 5] });
    end([`Dài nhất: <b>${answer}</b> chữ số.`, `The longest: <b>${answer}</b> digit${es(answer)}.`], ["Mỗi số nhiều nhất 9 lần cắt: <b>O((n + m) · 9)</b>.", "At most 9 cuts per number: <b>O((n + m) · 9)</b>."], ["Hỏi về <b>phần đầu chung</b>? Cất mọi tiền tố vào tập, hoặc dựng cây chữ.", "Asking about <b>shared beginnings</b>? Store all prefixes in a set, or build a trie."], { best: true, lines: [6] });
    return { answer, steps, A, B, sm, answer, bj, ai, px };
  },

  draw(st, g, { A, B, sm, answer, bj, ai, px }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(lists too long to draw)"]); else { const row = (k, L, cur, win) => { chips(k, L, (_, i) => (st.best && px ? (i === win ? "g2!" : "-") : i === cur ? "g1!" : ""), { size: 15 }); }; note("an", ["dãy 1:", "list 1:"], { size: 13 }); row("a", A, st.i, ai); note("bn", ["dãy 2:", "list 2:"], { size: 13 }); row("q", B, st.j, bj); if (st.S) { note("sn", ["tập tiền tố của dãy 1:", "prefixes from list 1:"], { size: 13 }); if (st.S.length) chips("s", st.S, (v) => (st.hit === v ? "g2#" : st.nw && st.nw.includes(v) ? "g0!" : "g0"), { size: 14, h: 24 }); } if (st.c) { note("cn", ["bỏ dần chữ số cuối:", "dropping last digits:"], { size: 13 }); chips("c", st.c, (v) => (v === st.hit ? "g2!" : "red"), { size: 14 }); } if (st.m != null) chips("z", [[`dài nhất: ${st.m}`, `longest: ${st.m}`]], () => "g4", { size: 13 }); if (st.best && px) chips("x", [[`phần chung: ${px}`, `shared: ${px}`]], () => "g2", { size: 15 }); }
    if (st.done) ans([`${answer} chữ số`, `${answer} digit${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
