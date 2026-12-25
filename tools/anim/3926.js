const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3926, Count Valid Word Occurrences. Join the pieces first, decide for every hyphen whether it has a letter on both sides, then cut the text into words in one pass and answer each query from a table. Viewers play, pause, step or scrub, switch language, change speed and try random texts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["in-put ca", "t--cat", " in-"], ["in-put", "cat", "ca", "in"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["hello wor", "ld hello"], ["hello", "world", "wor"]] },
    ex1: { name: ["Chỉ có dấu cách", "Only spaces"], input: [["   "], ["a"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = (n) => arr(n, () => "ab- "[r(0, 3)]).join(""); return [arr(r(1, 4), () => w(r(1, 5))), arr(r(1, 4), () => ["a", "b", "ab", "a-b", "ba", "b-a"][r(0, 5)])];
  },
  code: [
    ["s = ghép mọi mẩu lại", "s = all chunks joined"],
    ["với mỗi ký tự s[i]:", "for each character s[i]:"],
    ["    trong_từ = chữ cái,  hoặc '-' có chữ cái ở cả hai bên", "    in_word = a letter,  or '-' with a letter on both sides"],
    ["    nếu trong_từ:   nối vào từ hiện tại", "    if in_word:   extend the current word"],
    ["    ngược lại, nếu đang có từ:   đếm[từ] += 1,  kết thúc từ", "    otherwise, if a word is open:   count[word] += 1,  close it"],
    ["đóng từ cuối cùng nếu còn", "close the last word if there is one"],
    ["return đếm[q] với mỗi truy vấn q", "return count[q] for each query q"],
  ],

  record([C, Q]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = C.join(""), n = s.length, al = (c) => c >= "a" && c <= "z", In = [...s].map((c, i) => al(c) || (c === "-" && i > 0 && i < n - 1 && al(s[i - 1]) && al(s[i + 1]))), words = [], cut = []; let st0 = -1, L = 0; C.forEach((c) => { L += c.length; cut.push(L); }); for (let i = 0; i <= n; i++) if (i < n && In[i]) { if (st0 < 0) st0 = i; } else if (st0 >= 0) { words.push({ a: st0, z: i - 1, w: s.slice(st0, i) }); st0 = -1; }
    const cnt = {}; words.forEach((w) => { cnt[w.w] = Object.hasOwn(cnt, w.w) ? cnt[w.w] + 1 : 1; w.t = n < 60 ? { ...cnt } : {}; }); const answer = Q.map((q) => (Object.hasOwn(cnt, q) ? cnt[q] : 0)), hy = [...s].map((c, i) => i).filter((i) => s[i] === "-"), okH = hy.filter((i) => In[i]), badH = hy.filter((i) => !In[i]), split = words.find((w) => cut.some((c) => c > w.a && c <= w.z)), show = (a) => a.slice(0, 8).join(", ");
    push(0, ["Văn bản bị cắt thành nhiều mẩu", "Text cut into pieces"], [`Có ${C.length} mẩu. Ghép lại rồi tách thành <b>từ</b>: chữ cái, cộng với dấu gạch nối nằm giữa hai chữ cái.`, `There ${C.length === 1 ? "is 1 piece" : `are ${C.length} pieces`}. Join them, then split into <b>words</b>: letters, plus hyphens standing between two letters.`], { ch: true });
    push(0, ["Mỗi truy vấn: từ đó có mấy lần?", "Each query: how often is that word there?"], [`Đáp án: <b>[${show(answer)}]</b>.`, `The answer: <b>[${show(answer)}]</b>.`], { ch: true, res: Q.length });
    push(1, ["Tách từng mẩu riêng?", "Split each piece alone?"], split ? [`Từ "<b>${split.w}</b>" bị cắt ngang giữa hai mẩu. Tách riêng thì mất nó.`, `The word "<b>${split.w}</b>" is cut across two pieces. Splitting them alone would lose it.`] : ["Một từ có thể <b>bị cắt ngang</b> giữa hai mẩu, nên phải ghép trước.", "A word may be <b>cut across</b> two pieces, so they must be joined first."], { ch: true });
    push(1, ["Dùng split theo dấu cách?", "Just split on spaces?"], badH.length ? ["Có dấu gạch <b>không nối gì cả</b> (đỏ): thiếu chữ cái ở một bên. Nó cũng là chỗ ngắt từ.", "Some hyphens <b>join nothing</b> (red): a letter is missing on one side. They break words too."] : ["Dấu gạch thiếu chữ cái ở một bên cũng là <b>chỗ ngắt từ</b>, split không biết điều đó.", "A hyphen missing a letter on one side also <b>breaks words</b>, which split does not know."], { txt: true, hy: true });
    push(2, ["Ghép các mẩu lại", "Join the pieces"], [`Được một chuỗi dài <b>${n}</b> ký tự. Chấm nhỏ là dấu cách.`, `This gives one string of <b>${n}</b> characters. A small dot is a space.`], { txt: true, lines: [0] });
    push(2, ["Xét các dấu gạch", "Judge the hyphens"], hy.length ? [`<b>${okH.length}</b> dấu nằm giữa hai chữ cái nên thuộc về từ, <b>${badH.length}</b> dấu còn lại là chỗ ngắt.`, `<b>${okH.length}</b> stand${okH.length === 1 ? "s" : ""} between two letters and belong${okH.length === 1 ? "s" : ""} to a word; the other <b>${badH.length}</b> break words.`] : ["Ở đây không có dấu gạch nào.", "There are no hyphens here."], { txt: true, hy: true, lines: [1, 2] });
    words.slice(0, 7).forEach((w, k) => push(2, [`Từ "${w.w}"`, `Word "${w.w}"`], [`Từ ký tự ${w.a} đến ${w.z}. Đếm[${w.w}] = <b>${w.t[w.w]}</b>.`, `Characters ${w.a} to ${w.z}. count[${w.w}] = <b>${w.t[w.w]}</b>.`], { txt: true, w: k, t: w.t, lines: [3, 4] }));
    if (!words.length) push(2, ["Không có từ nào", "No words at all"], ["Toàn dấu cách hoặc dấu gạch lẻ, nên bảng đếm <b>rỗng</b>.", "Only spaces or stray hyphens, so the table stays <b>empty</b>."], { txt: true, t: {}, lines: [5] });
    push(2, ["Tra bảng cho từng truy vấn", "Look up each query"], [`${Q.slice(0, 5).map((q, i) => `${q}: ${answer[i]}`).join(", ")}. Phải <b>bằng đúng cả từ</b> mới tính.`, `${Q.slice(0, 5).map((q, i) => `${q}: ${answer[i]}`).join(", ")}. Only <b>whole-word matches</b> count.`], { txt: true, w: words.length, t: words.length ? words.at(-1).t : {}, res: Q.length, lines: [6] });
    end([`Đáp án: <b>[${show(answer)}]</b>.`, `The answer: <b>[${show(answer)}]</b>.`], ["Đọc văn bản <b>một lần</b>, mỗi truy vấn tra bảng một lần.", "Read the text <b>once</b>, then one look-up per query."], ["Dữ liệu bị cắt khúc: <b>ghép lại trước</b> rồi mới tách theo luật của bài.", "When data comes in pieces, <b>join first</b>, then split by the rules of the problem."], { txt: true, w: words.length, res: Q.length, lines: [6] });
    return { answer, steps, C, Q, s, n, In, words };
  },

  draw(st, g, { C, Q, s, n, In, words, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.ch) { note("cn", ["các mẩu văn bản", "the pieces"], { size: 13 }); chips("c", C.map((c) => `"${c.replace(/ /g, "·")}"`), (v, i) => "g" + (i % 3 === 2 ? 3 : i % 3), { size: 15 }); }
    if (st.txt) { const per = Math.min(n, W > 500 ? 20 : 10), wd = (i) => words.findIndex((w) => i >= w.a && i <= w.z), T = [...s]; for (let i = 0; i < n; i += per) { const row = T.slice(i, i + per); while (row.length < per) row.push(null); const c = Math.min(34, (W - 14) / per); row.forEach((v, j) => { if (v === null) return; const q = i + j, k = wd(q), look1 = st.hy && v === "-" ? (In[q] ? "g2!" : "red!") : st.w !== undefined && k >= 0 && k <= st.w ? (k === st.w ? "g1!" : "g0") : v === " " ? "-" : ""; g.box("t" + q, W / 2 + (j - (per - 1) / 2) * c, y + 16, c - 3, 28, { t: v === " " ? "·" : v, size: 17, bold: true, r: 5, ...look(look1) }); }); y += 32; } y += 6; }
    if (st.t) { note("mn", ["bảng đếm", "the table"], { size: 13 }); const K = Object.keys(st.t); if (K.length) chips("m", K.map((k) => `${k}: ${st.t[k]}`), (v, i) => (st.w < words.length && K[i] === words[st.w].w ? "g1!" : "g0"), { size: 15 }); else chips("me", [["rỗng", "empty"]], () => "~"); }
    note("qn", ["truy vấn", "queries"], { size: 13 }); chips("q", Q.map((q, i) => (st.res ? `${q} → ${answer[i]}` : q)), (v, i) => (st.res ? (answer[i] ? "g2" : "red") : "g3"), { size: 15 });
    if (st.done) ans([`đáp án ${answer.slice(0, 9).join(", ")}`, `answer ${answer.slice(0, 9).join(", ")}`]);
    g.text("floor", 0, y, "");
  },
};
