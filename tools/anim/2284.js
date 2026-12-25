const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2284, Sender With Largest Word Count. Words are one more than the spaces, so counting needs no splitting. Add up the words per sender, then take the largest sum, and on a tie the name that comes later by character code, where capitals come before small letters. Viewers play, pause, step or scrub, switch language, change speed and try random a few short messages.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["see you at noon", "ok", "be there soon", "me too"], ["Zoe", "an", "an", "Bob"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["Hello userTwooo", "Hi userThree", "Wonderful day Alice", "Nice day userThree"], ["Alice", "userTwo", "userThree", "Alice"]] },
    ex1: { name: ["Chữ hoa và chữ thường", "Capital or small letter"], input: [["a b", "c d"], ["alice", "Alice"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 5); return [arr(n, () => arr(r(1, 4), () => ["hi", "ok", "tea", "you", "at", "home"][r(0, 5)]).join(" ")), arr(n, () => ["Lan", "an", "Zoe", "bo"][r(0, 3)])];
  },
  code: [
    ["tổng = bảng rỗng", "total = empty table"],
    ["với mỗi tin nhắn:     tổng[người gửi] += số dấu cách + 1", "for each message:     total[sender] += number of spaces + 1"],
    ["tốt = chưa có", "best = none"],
    ["với mỗi người p:     nhiều từ hơn, hoặc bằng mà tên p lớn hơn thì tốt = p", "for each person p:     more words, or equal and a larger name, then best = p"],
    ["trả về tốt", "return best"],
  ],

  record([G, N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, C = G.map((s) => s.split(" ").length), M1 = new Map(), T = []; G.forEach((s, i) => { M1.set(N[i], (M1.get(N[i]) || 0) + C[i]); if (n <= 7) T.push({ i, M: [...M1] }); }); let b = null; M1.forEach((c, p) => { if (b === null || c > M1.get(b) || (c === M1.get(b) && p > b)) b = p; }); const answer = b, mx = M1.get(b), tie = [...M1].filter((q) => q[1] === mx).map((q) => q[0]), sm = n <= 7 && G.every((s) => s.length <= 28), low = [...tie].sort((x, y) => x.toLowerCase().localeCompare(y.toLowerCase(), "en")).pop();
    push(0, ["Ai gửi nhiều từ nhất?", "Who sent the most words?"], ["Cộng số từ của mọi tin nhắn mỗi người gửi. Bằng nhau thì chọn <b>tên lớn hơn</b> theo mã ký tự.", "Add up the words of all messages per sender. On a tie choose <b>the larger name</b> by character code."], { k: 0 });
    push(0, [`${answer}, với ${num(mx)} từ`, `${answer}, with ${numE(mx)} word${es(mx)}`], tie.length > 1 ? [`Có ${tie.length} người cùng ${num(mx)} từ: ${tie.join(", ")}.`, `${tie.length} people have ${numE(mx)} words: ${tie.join(", ")}.`] : ["Không ai bằng.", "Nobody ties."], { k: n, w: true });
    push(1, ["So tên theo từ điển thường?", "Compare names like a dictionary?"], tie.length > 1 && low !== answer ? [`Như vậy sẽ chọn ${low}. Nhưng theo mã ký tự, <b>mọi chữ hoa đứng trước chữ thường</b>, nên ${answer} lớn hơn.`, `That would choose ${low}. By character code <b>all capitals come before small letters</b>, so ${answer} is larger.`] : ["Đừng: theo mã ký tự, <b>mọi chữ hoa đứng trước chữ thường</b>. “Zoe” nhỏ hơn “an”.", "Do not: by character code <b>all capitals come before small letters</b>. “Zoe” is smaller than “an”."], { k: 0 });
    push(2, ["Số từ = số dấu cách + 1", "Words = spaces + 1"], ["Các từ cách nhau đúng một dấu cách, nên <b>không cần tách chuỗi</b>.", "Words are separated by exactly one space, so <b>no splitting is needed</b>."], { k: 0, M: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${N[t.i]}: thêm ${C[t.i]} từ`, `${N[t.i]}: ${C[t.i]} more word${es(C[t.i])}`], [`${C[t.i] - 1} dấu cách. ${N[t.i]} có tất cả <b>${M1.size && t.M.find((q) => q[0] === N[t.i])[1]}</b> từ.`, `${C[t.i] - 1} space${es(C[t.i] - 1)}. ${N[t.i]} now has <b>${t.M.find((q) => q[0] === N[t.i])[1]}</b>.`], { k: t.i + 1, i: t.i, M: t.M, p: N[t.i], lines: [1] })); else push(2, ["Cộng dồn theo người gửi", "Add up per sender"], ["Mỗi tin nhắn đọc một lần.", "Each message is read once."], { lines: [1] });
    push(2, [`Chọn ${answer}`, `Choose ${answer}`], tie.length > 1 ? [`${tie.join(" và ")} cùng ${num(mx)} từ. Tên lớn hơn theo mã ký tự: <b>${answer}</b>.`, `${tie.join(" and ")} both have ${numE(mx)}. The larger name by character code: <b>${answer}</b>.`] : [`Nhiều từ nhất: <b>${num(mx)}</b>.`, `The most words: <b>${numE(mx)}</b>.`], { k: n, M: [...M1].slice(0, 7), w: true, lines: [2, 3] });
    end([`Người gửi nhiều từ nhất: <b>${answer}</b>.`, `The sender with the most words: <b>${answer}</b>.`], ["Đọc mỗi ký tự một lần: <b>O(tổng độ dài)</b>.", "Each character is read once: <b>O(total length)</b>."], ["So sánh chuỗi? Hỏi rõ <b>theo quy tắc nào</b>.", "Comparing strings? Be clear about <b>which order</b>."], { k: n, M: [...M1].slice(0, 7), w: true, lines: [4] });
    return { answer, steps, G: sm ? G : [], N: sm ? N : [], C: sm ? C : [], sm, mx, answer };
  },

  draw(st, g, { G, N, C, sm, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(tin nhắn quá dài để vẽ)", "(messages too long to draw)"]); else { const kd = ["g0", "g1", "g3", "g4"], ps = [...new Set(N)], co = (p) => kd[ps.indexOf(p) % 4], nw = Math.max(54, Math.max(...N.map((s) => s.length)) * 8.5 + 10), mw = Math.max(...G.map((s) => s.length)) * 7.4 + 22, tw = Math.min(W - 8, nw + mw + 44), x0 = W / 2 - tw / 2, h = 33; G.forEach((s, i) => { const cy = y + 16 + i * h, on = i < st.k, cur = st.i === i; g.box("n" + i, x0 + nw / 2, cy, nw - 4, 26, { t: N[i], size: 13, bold: true, r: 13, c: co(N[i]), fill: "tint", on: cur }); g.box("m" + i, x0 + nw + (tw - nw - 44) / 2, cy, tw - nw - 48, 26, { t: s, size: 13, r: 6, c: cur ? co(N[i]) : "line", fill: "pane", on: cur }); g.box("c" + i, x0 + tw - 21, cy, 34, 24, { t: on ? String(C[i]) : "", size: 14, bold: true, r: 5, c: on ? co(N[i]) : "line", fill: on ? "tint" : "none", dash: !on, on: cur }); }); y += G.length * h + 8; if (st.M) { note("l", ["tổng số từ", "total words"], { size: 13, c: "soft" }); chips("t", st.M.length ? st.M.map(([p, c]) => `${p}: ${c}`) : [["trống", "empty"]], (_, i) => (!st.M.length ? "-" : st.w ? (st.M[i][0] === answer ? "g2!" : st.M[i][1] === mx ? "g2" : "") : co(st.M[i][0]) + (st.p === st.M[i][0] ? "!" : "")), { size: 14, h: 28 }); } }
    if (st.done) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
