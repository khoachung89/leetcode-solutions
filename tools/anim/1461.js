const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1461, Check If a String Contains All Binary Codes of Size K. Do not hunt for every code. Slide a window of k characters over the string instead and tick off each code it shows; the window is a number, updated by one shift and one new bit. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["0010110", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["00110110", 2] },
    ex1: { name: ["Chuỗi quá ngắn", "String too short"], input: ["0110", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 11), () => r(0, 1)).join(""), r(1, 3)];
  },
  code: [
    ["cần = 2^k mã;     số cửa sổ < cần:   trả về sai", "need = 2^k codes;     fewer windows than that:   return false"],
    ["mã = 0", "code = 0"],
    ["với mỗi ký tự c:", "for each character c:"],
    ["    mã = (mã × 2 + c) bỏ bớt bit cũ nhất          (chỉ giữ k bit cuối)", "    code = (code × 2 + c) without the oldest bit          (keep the last k bits)"],
    ["    cửa sổ đủ k ký tự và mã chưa gặp:     đánh dấu,     thấy + 1", "    window is full and code is new:     tick it,     found + 1"],
    ["    thấy = cần:   trả về đúng", "    found = need:   return true"],
    ["trả về sai", "return false"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, nd = 2 ** k, win = n - k + 1, seen = new Set(), T = [], sm = n <= 12 && k <= 3; let answer = false, cd = 0; if (win >= nd) for (let i = 0; i < n; i++) { cd = (cd * 2 + (s[i] === "1" ? 1 : 0)) % nd; if (i >= k - 1) { const nw = !seen.has(cd); seen.add(cd); if (sm) T.push({ l: i - k + 1, h: i, cd, nw, S: [...seen] }); if (seen.size === nd) { answer = true; break; } } } const bin = (v) => v.toString(2).padStart(k, "0"), all = sm ? Array.from({ length: nd }, (_, i) => bin(i)) : [], got = all.map((b) => s.includes(b)), miss = all.filter((b, i) => !got[i]), kk = `2<sup>${k}</sup>`, F = all.map((b, i) => (got[i] ? i : -1)).filter((x) => x >= 0);
    push(0, [`Có đủ mọi mã ${num(k)} bit không?`, `Are all ${numE(k)}-bit codes there?`], [`Có ${kk} = ${num(nd)} chuỗi 0/1 dài ${num(k)}. <b>Tất cả</b> có xuất hiện liền nhau trong chuỗi này không?`, `There are ${kk} = ${numE(nd)} strings of 0/1 of length ${numE(k)}. Does <b>every one</b> appear, unbroken, in this string?`], { S: [] });
    push(0, answer ? ["Đủ cả", "Yes, all"] : ["Không đủ", "No"], sm ? (answer ? ["Mã nào cũng có mặt.", "Each code shows up."] : [`Còn thiếu ${miss.join(", ")}.`, `Missing: ${miss.join(", ")}.`]) : [answer ? "Mã nào cũng có mặt." : "Còn thiếu mã.", answer ? "Each code shows up." : "Some code is missing."], { S: F, res: 1 });
    push(1, ["Tìm từng mã một trong chuỗi?", "Search the string for each code?"], ["Với k = 20 có hơn <b>1 triệu</b> mã, mỗi mã lại dò cả chuỗi 500.000 ký tự.", "With k = 20 there are over <b>1 million</b> codes, each searched through 500,000 characters."], { S: [] });
    push(2, ["Lật ngược lại: xem các cửa sổ", "Turn it around: look at the windows"], [`Chuỗi chỉ có <b>${num(Math.max(win, 0))}</b> đoạn dài ${num(k)}. Đánh dấu mã của từng đoạn rồi đếm.${win < nd ? ` Mà cần tới ${num(nd)} mã, nên chắc chắn thiếu.` : ""}`, `The string has only <b>${numE(Math.max(win, 0))}</b> stretch${win === 1 ? "" : "es"} of length ${numE(k)}. Tick off their codes and count.${win < nd ? ` But ${numE(nd)} codes are needed, so some must be missing.` : ""}`], { S: [], c: 0, lines: win < nd ? [0] : [0, 1] });
    if (sm) T.forEach((t) => push(2, t.nw ? [`Thấy ${bin(t.cd)}: mã mới`, `${bin(t.cd)}: a new code`] : [`Thấy ${bin(t.cd)}: đã có rồi`, `${bin(t.cd)}: seen before`], t.S.length === nd ? [`Đủ <b>${nd}</b> mã, dừng.`, `That is all <b>${nd}</b>, stop.`] : [t.l ? `Trượt sang phải: bỏ ký tự ${s[t.l - 1]}, thêm ký tự ${s[t.h]}. Đã có ${t.S.length} mã.` : `Cửa sổ đầu tiên. Đã có ${t.S.length} mã.`, t.l ? `Slide right: drop the ${s[t.l - 1]}, add the ${s[t.h]}. ${t.S.length} so far.` : `The first window. ${t.S.length} so far.`], { S: t.S, l: t.l, h: t.h, cur: t.cd, nw: t.nw, c: t.S.length, lines: t.S.length === nd ? [2, 3, 4, 5] : t.nw ? [2, 3, 4] : [2, 3] })); else if (win >= nd) push(2, ["Trượt cửa sổ một lượt", "Slide the window once"], ["Mỗi bước chỉ thêm một bit và bỏ một bit.", "Each step adds one bit and drops one."], { S: [], lines: [2, 3, 4, 5] });
    end([answer ? "<b>Đủ</b> mọi mã." : "<b>Không đủ</b>.", answer ? "<b>All</b> codes appear." : "<b>Not all</b> appear."], ["Mỗi ký tự một phép tính: <b>O(n)</b>, thêm bảng 2<sup>k</sup> ô.", "One step per character: <b>O(n)</b>, plus a table of 2<sup>k</sup> cells."], ["Cửa sổ dài cố định gồm 0 và 1? Coi nó là <b>một số nhị phân</b> và cập nhật khi trượt.", "A fixed window of 0s and 1s? Treat it as <b>one binary number</b> and update it as it slides."], { S: F, res: 1, c: F.length, lines: [answer ? 5 : win < nd ? 0 : 6] });
    return { answer, steps, s: sm ? s : "", all, got, n, k, nd, sm, answer };
  },

  draw(st, g, { s, all, got, n, k, nd, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi hoặc k quá lớn để vẽ)", "(string or k too large to draw)"]); else { const u = Math.min(42, (W - 18) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y0 = y + 26, w = st.l != null; if (w) g.box("win", (X(st.l) + X(st.h)) / 2, y0, k * u, 48, { t: "", r: 10, c: st.nw ? "g2" : "g1", fill: "none", layer: 0, edge: 2.5 }); [...s].forEach((c, i) => { const inn = w && i >= st.l && i <= st.h; g.box("s" + i, X(i), y0, u - 7, 37, { t: c, size: 17, bold: true, r: 6, c: inn ? (st.nw ? "g2" : "g1") : c === "1" ? "g0" : "line", fill: inn || c === "1" ? "tint" : "pane" }); }); y = y0 + 36; const per = nd > 4 ? 4 : nd, cw = 62, h = 36, xs = W / 2 - (per * cw) / 2; all.forEach((b, i) => { const has = st.S.includes(i), cur = st.cur === i; g.box("c" + i, xs + ((i % per) + 0.5) * cw, y + (Math.floor(i / per) + 0.5) * h, cw - 8, h - 7, { t: b, size: 16, bold: has, r: 7, c: cur ? (st.nw ? "g2" : "g1") : has ? "g2" : st.res ? "red" : "line", fill: has ? "tint" : "pane", dash: !has, on: cur }); }); y += Math.ceil(nd / per) * h + 4; if (st.c != null) chips("ct", [`${st.c} / ${nd}`], () => "g2", { size: 15.5, h: 31 }); }
    if (st.done) ans(answer ? ["Đủ", "Yes"] : ["Không đủ", "No"]);
    g.text("floor", 0, y, "");
  },
};
