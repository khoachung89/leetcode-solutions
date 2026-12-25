const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3805, Count Caesar Cipher Pairs. Shift every word so that it starts with a. Similar words then become the very same key, and each new word pairs with all earlier words of its key. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["cat", "ecv", "dog", "zxq", "fqi"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["ab", "aa", "za", "aa"]] },
    ex1: { name: ["Chỉ một từ", "A single word"], input: [["z"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4), B = arr(2, () => arr(m, () => r(0, 25))); return [arr(r(1, 6), () => { const k = r(0, 25), b = B[r(0, 1)]; return b.map((c) => String.fromCharCode(97 + (c + k) % 26)).join(""); })];
  },
  code: [
    ["nhóm = bảng băm rỗng,   cặp = 0", "groups = empty hash map,   pairs = 0"],
    ["với mỗi từ w:", "for each word w:"],
    ["    khóa = w dịch sao cho chữ đầu thành a          (mỗi chữ trừ w[0], mod 26)", "    key = w shifted so its first letter is a          (each letter minus w[0], mod 26)"],
    ["    cặp += nhóm[khóa]          (ghép với mọi từ trước cùng khóa)", "    pairs += groups[key]          (pair with every earlier word of that key)"],
    ["    nhóm[khóa] += 1", "    groups[key] += 1"],
    ["return cặp", "return pairs"],
  ],

  record([w0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const G = new Map(), keys = [], log = []; let t = 0; w0.forEach((w, i) => { const b = w.charCodeAt(), k = [...w].map((c) => String.fromCharCode(97 + (c.charCodeAt() - b + 26) % 26)).join(""), s = G.get(k) || 0; t += s; G.set(k, s + 1); if (i < 12) keys.push(k); if (i < 9) log.push({ i, w, k, s, t, sh: (26 - (b - 97)) % 26, G: [...G].slice(0, 8) }); }); const answer = t, ks = [...new Set(keys)], fp = keys.findIndex((k, i) => keys.indexOf(k) < i), a = fp < 0 ? null : keys.indexOf(keys[fp]);
    push(0, ["Dịch mọi chữ đi cùng số bước", "Shift every letter by the same amount"], fp < 0 ? ["Hai từ tương tự nếu dịch vòng một từ thì được từ kia. Sau z lại tới a.", "Two words are similar if shifting one gives the other. After z comes a."] : [`<b>${w0[a]}</b> và <b>${w0[fp]}</b> tương tự: dịch đều các chữ của từ này thì được từ kia. Sau z lại tới a.`, `<b>${w0[a]}</b> and <b>${w0[fp]}</b> are similar: shift the letters of one evenly to get the other. After z comes a.`], fp < 0 ? {} : { hot: [a, fp] });
    push(0, [`Có ${answer} cặp tương tự`, `${answer} similar pair${es(answer)}`], ["Đếm các cặp vị trí <b>i < j</b>. Từ trùng nhau cũng là tương tự.", "Count pairs of places <b>i < j</b>. Equal words are similar too."], { k: 99, grp: true });
    push(1, ["So mọi cặp từ?", "Compare every pair?"], ["100.000 từ có <b>5 tỉ</b> cặp.", "100,000 words make <b>5 billion</b> pairs."], {});
    push(1, ["Thử cả 26 cách dịch?", "Try all 26 shifts?"], ["Không cần. Chỉ cần <b>một dạng chuẩn</b>: dịch sao cho chữ đầu là a.", "No need. <b>One standard form</b> will do: shift until the first letter is a."], {});
    push(2, ["Dạng chuẩn làm chìa khóa", "The standard form is the key"], ["Hai từ tương tự khi và chỉ khi <b>khóa giống hệt nhau</b>.", "Two words are similar exactly when <b>their keys are equal</b>."], { k: 0, G: [], t: 0, lines: [0] });
    log.forEach((l) => push(2, [`${l.w} thành ${l.k}`, `${l.w} becomes ${l.k}`], [`Dịch ${l.sh} bước. ${l.s ? `Đã có ${l.s} từ cùng khóa: thêm <b>${l.s} cặp</b>.` : "Khóa mới, <b>chưa ghép được</b> với ai."}`, `Shifted by ${l.sh}. ${l.s ? `${l.s} earlier word${es(l.s)} share${l.s === 1 ? "s" : ""} the key: <b>${l.s} more pair${es(l.s)}</b>.` : "A new key: <b>nothing to pair with</b>."}`], { k: l.i + 1, at: l.i, G: l.G, now: l.k, t: l.t, grp: true, lines: [1, 2, 3, 4] }));
    const gs = [...G.values()].filter((v) => v > 1).slice(0, 5);
    end([gs.length ? `${gs.map((v) => `${v} từ cho ${v * (v - 1) / 2} cặp`).join(", ")}: tổng <b>${num(answer)}</b>.` : "Không có cặp nào: <b>0</b>.", gs.length ? `${gs.map((v) => `${v} words give ${v * (v - 1) / 2}`).join(", ")}: <b>${numE(answer)}</b> in all.` : "No pairs: <b>0</b>."], ["Đọc mỗi chữ <b>một lần</b>.", "Each letter is read <b>once</b>."], ["\"Giống nhau sau khi biến đổi\"? Tìm <b>dạng chuẩn</b> chung rồi nhóm bằng bảng băm.", "\"Equal after a transformation\"? Find a <b>standard form</b> and group with a hash map."], { k: 99, G: [...G].slice(0, 8), t: answer, grp: true, lines: [5] });
    return { answer, steps, w0, keys, ks };
  },

  draw(st, g, { w0, keys, ks, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const pal = ["g0", "g1", "g3", "g4"], K = (i) => pal[ks.indexOf(keys[i]) % 4], m = Math.min(9, w0[0].length), rows = w0.slice(0, 12).map((w, i) => [...w.slice(0, m).split(""), null, ...(st.k != null ? (i < st.k ? keys[i].slice(0, m).split("") : Array(m).fill("")) : [])]);
    note("wn", st.k != null ? ["bên trái: từ; bên phải: khóa bắt đầu bằng a", "left: the word; right: its key starting with a"] : ["các từ", "the words"], { size: 13 }); if (st.k == null) rows.forEach((q) => q.pop());
    table("t", rows, (v, i, j) => { const on = st.grp && i < st.k; if (st.hot) return st.hot.includes(i) ? "g0!" : ""; if (v === "") return ""; return (on ? K(i) : "") + (i === st.at ? "!" : ""); }, { max: 42, h: 30 });
    if (st.G) { note("gn", ["mỗi khóa đã gặp mấy lần", "how often each key was seen"], { size: 13 }); chips("g", st.G.length ? st.G.map((e) => `${e[0].slice(0, 9)}: ${e[1]}`) : [["trống", "empty"]], (v, i) => (!st.G.length ? "-" : pal[ks.indexOf(st.G[i][0]) % 4] + (st.G[i][0] === st.now ? "!" : "")), { size: 14 }); chips("z", [[`cặp = ${st.t}`, `pairs = ${st.t}`]], () => "g2"); } if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
