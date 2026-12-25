const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3227, Vowels Game in a String. Only the number of vowels matters. With an odd number Alice takes everything, with an even number she leaves exactly one, and Bob can never touch the last vowel. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["leetcoder"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["banana"] },
    ex1: { name: ["Không có nguyên âm nào", "No vowel at all"], input: ["bbcd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => (r(0, 9) < 3 ? "aeiou"[r(0, 4)] : "bcdghklmnprst"[r(0, 12)])).join("")];
  },
  code: [
    ["v = số nguyên âm trong chuỗi", "v = the number of vowels"],
    ["v = 0:   Alice không có nước đi nào   →   thua", "v = 0:   Alice has no move   →   she loses"],
    ["v lẻ:   Alice xoá cả chuỗi   →   thắng", "v odd:   Alice removes the whole word   →   she wins"],
    ["v chẵn, khác 0:   Alice xoá v − 1 nguyên âm, chừa lại đúng một", "v even, not 0:   Alice removes v − 1 vowels and leaves one"],
    ["    Bob không xoá được nguyên âm đó,   Alice lấy hết phần còn lại", "    Bob cannot touch that vowel,   so Alice takes the rest"],
    ["trả về v > 0", "return v > 0"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 13, isv = (c) => "aeiou".includes(c), P = [...s].map((c, i) => (isv(c) ? i : -1)).filter((i) => i >= 0), v = P.length, answer = v > 0, yes = answer;
    push(0, ["Lần lượt xoá một đoạn liền", "Take turns removing a piece"], ["Đoạn Alice xoá phải có số nguyên âm <b>lẻ</b>, của Bob phải <b>chẵn</b> (0 cũng được). Ai hết nước đi thì thua.", "Alice's piece must hold an <b>odd</b> number of vowels, Bob's an <b>even</b> one (0 is fine). No move means you lose."], {});
    push(0, yes ? ["Alice thắng", "Alice wins"] : ["Alice thua", "Alice loses"], yes ? [`Chuỗi có ${num(v)} nguyên âm.`, `The word has ${numE(v)} vowel${es(v)}.`] : ["Chuỗi không có nguyên âm nào.", "The word has no vowels."], { v: 1 });
    push(1, ["Thử mọi ván chơi?", "Play out every game?"], ["Số chuỗi có thể còn lại <b>bùng nổ</b>.", "The number of possible remaining words <b>explodes</b>."], {});
    push(2, [`Chỉ cần đếm nguyên âm: có ${num(v)}`, `Just count the vowels: ${numE(v)}`], ["Phụ âm hầu như không quan trọng. Chỉ xem v <b>bằng 0, lẻ hay chẵn</b>.", "Consonants hardly matter. Look only at whether v is <b>0, odd or even</b>."], { v: 1, lines: [0] });
    if (!v) push(2, ["Alice không đi được", "Alice cannot move"], ["Đoạn nào cũng có 0 nguyên âm, là số <b>chẵn</b>.", "Every piece holds 0 vowels, which is <b>even</b>."], { v: 1, lines: [1] });
    else if (v % 2) push(2, ["v lẻ: Alice xoá cả chuỗi", "v is odd: Alice takes it all"], [`Cả chuỗi có ${num(v)} nguyên âm, số lẻ nên <b>hợp lệ</b>. Bob không còn gì.`, `The whole word holds ${numE(v)} vowel${es(v)}, odd, so it is <b>allowed</b>. Bob has nothing.`], { v: 1, cut: sm ? [0, n - 1] : null, who: 0, lines: [2] });
    else { const e = sm ? P[v - 2] : 0, rest = sm ? n - e - 1 : 0, l = sm ? P[v - 1] : 0; push(2, [`v chẵn: Alice xoá ${num(v - 1)} nguyên âm`, `v is even: Alice removes ${numE(v - 1)} vowel${es(v - 1)}`], ["Cô ấy cố ý <b>chừa lại đúng một</b> nguyên âm.", "She <b>leaves exactly one</b> vowel on purpose."], { v: 1, cut: sm ? [0, e] : null, who: 0, lines: [3] }); if (sm) { if (rest > 1) { const a = l > e + 1 ? [e + 1, l - 1] : [l + 1, n - 1]; push(2, ["Bob chỉ xoá được phụ âm", "Bob can only remove consonants"], ["Đoạn chứa nguyên âm cuối cùng sẽ có 1 nguyên âm, <b>số lẻ</b>. Bob phải né nó.", "Any piece with the last vowel holds 1 vowel, <b>odd</b>. Bob must avoid it."], { v: 1, gone: [[0, e]], cut: a, who: 1, lines: [4] }); push(2, ["Alice lấy hết phần còn lại", "Alice takes the rest"], ["Phần còn lại vẫn có <b>đúng một</b> nguyên âm. Bob hết nước đi.", "What is left still holds <b>exactly one</b> vowel. Bob is out of moves."], { v: 1, gone: [[0, e], a], cut: [e + 1, n - 1], who: 0, lines: [4] }); } else push(2, ["Bob không đi được", "Bob cannot move"], ["Chỉ còn đúng một nguyên âm, là <b>số lẻ</b>.", "A single vowel is left, and that is <b>odd</b>."], { v: 1, gone: [[0, e]], who: 1, lines: [4] }); } }
    end(yes ? ["<b>Có</b>, Alice thắng.", "<b>Yes</b>, Alice wins."] : ["<b>Không</b>, Alice thua.", "<b>No</b>, Alice loses."], ["Chỉ cần tìm một nguyên âm: <b>O(n)</b>.", "Just look for one vowel: <b>O(n)</b>."], ["Trò chơi về chẵn lẻ? Tìm nước đi để đối thủ <b>không đổi được</b> tính chẵn lẻ.", "A game of odd and even? Find a move after which the opponent <b>cannot change</b> the parity."], { v: 1, lines: [5] });
    return { answer, steps, s, n, sm, count: v };
  },

  draw(st, g, { s, n, sm, count, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { const gone = (i) => (st.gone || []).some(([a, b]) => i >= a && i <= b), inn = (i) => st.cut && i >= st.cut[0] && i <= st.cut[1]; cells("s", [...s], (c, i) => (gone(i) ? "-" : (inn(i) ? (st.who ? "g1" : "g0") + "!" : st.v && "aeiou".includes(c) ? "g3" : "") + ""), { max: 42, h: 38 }); if (st.v) { const vs = [...s].map((c, i) => ("aeiou".includes(c) ? i : -1)).filter((i) => i >= 0), left = vs.filter((i) => !gone(i)).length; chips("z", [[`nguyên âm còn lại: ${left}`, `vowels left: ${left}`], ...(st.cut ? [st.who ? [`Bob xoá: ${vs.filter((i) => inn(i) && !gone(i)).length}`, `Bob removes: ${vs.filter((i) => inn(i) && !gone(i)).length}`] : [`Alice xoá: ${vs.filter((i) => inn(i) && !gone(i)).length}`, `Alice removes: ${vs.filter((i) => inn(i) && !gone(i)).length}`]] : [])], (_, i) => (i ? (st.who ? "g1!" : "g0!") : "g3"), { size: 13 }); } }
    if (st.done) ans(answer ? ["Alice thắng", "Alice wins"] : ["Alice thua", "Alice loses"]);
    g.text("floor", 0, y, "");
  },
};
