const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2405, Optimal Partition of String. Keep adding letters to the current piece and remember which ones it holds. Cut only when the next letter is already inside; cutting earlier never helps. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["caphesuada"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abacaba"] },
    ex1: { name: ["Chữ nào cũng giống nhau", "The same letter all along"], input: ["ssssss"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 11), () => "abcdef"[r(0, 5)]).join("")];
  },
  code: [
    ["số mảnh = 1,     đã có = rỗng", "pieces = 1,     seen = empty"],
    ["với mỗi chữ c:", "for each letter c:"],
    ["    c đã có trong mảnh:   số mảnh += 1,     đã có = rỗng          (cắt trước c)", "    c is in seen:   pieces += 1,     seen = empty          (cut before c)"],
    ["    thêm c vào đã có", "    add c to seen"],
    ["trả về số mảnh", "return pieces"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 13, cut = [], T = []; let S = new Set(), p = 1, st0 = 0; for (let i = 0; i < n; i++) { const c = s[i], rep = S.has(c); let at = -1; if (rep) { at = s.lastIndexOf(c, i - 1); p++; cut.push(i); S = new Set(); } S.add(c); if (sm) T.push({ i, c, rep, at, p, cut: [...cut], S: [...S] }); } const answer = p, cnt = {}; for (const c of s) cnt[c] = (cnt[c] || 0) + 1; const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
    push(0, ["Cắt để không mảnh nào lặp chữ", "Cut so that no piece repeats a letter"], ["Mỗi mảnh là một đoạn liền nhau, <b>không có chữ nào hai lần</b>. Dùng ít mảnh nhất.", "Each piece is contiguous with <b>no letter twice</b>. Use as few pieces as possible."], {});
    push(0, [`Ít nhất ${num(answer)} mảnh`, `At least ${numE(answer)} piece${es(answer)}`], sm ? [`Ví dụ <b>${[0, ...cut].map((a, i) => s.slice(a, cut[i])).join(" | ")}</b>.`, `For example <b>${[0, ...cut].map((a, i) => s.slice(a, cut[i])).join(" | ")}</b>.`] : ["Mỗi mảnh dài nhiều nhất 26 chữ.", "A piece has at most 26 letters."], { cut, u: n - 1 });
    push(1, ["Thử mọi chỗ cắt?", "Try every way to cut?"], ["Giữa hai chữ có thể cắt hoặc không: <b>2ⁿ⁻¹</b> cách.", "Between any two letters you may cut or not: <b>2ⁿ⁻¹</b> ways."], { q: true });
    push(2, ["Chỉ cắt khi bị buộc", "Cut only when forced"], ["Mảnh đầu càng dài thì phần sau <b>càng ngắn</b>, chỉ có lợi. Nên đi xa nhất có thể.", "A longer first piece leaves a <b>shorter rest</b>, which can only help. So go as far as possible."], { lines: [0] });
    if (sm) T.forEach((t) => push(2, t.rep ? [`${t.c} đã có trong mảnh: cắt`, `${t.c} is already inside: cut`] : [`Thêm ${t.c}`, `Add ${t.c}`], t.rep ? [`Mở mảnh thứ <b>${t.p}</b>, bắt đầu bằng ${t.c}.`, `Open piece <b>${t.p}</b>, starting with ${t.c}.`] : ["Chưa có trong mảnh này, nối vào.", "Not in this piece yet, so join it."], { cut: t.cut, u: t.i, on: true, rep: t.rep, at: t.at, p: t.p, S: t.S, lines: t.rep ? [1, 2, 3] : [1, 3] })); else push(2, ["Đi một lượt", "One pass"], ["Gặp chữ đã có thì cắt.", "Cut when a letter repeats."], { lines: [1, 2, 3] });
    end([`Ít nhất <b>${num(answer)}</b> mảnh.`, `At least <b>${numE(answer)}</b> piece${es(answer)}.`], ["Một lượt, nhớ nhiều nhất 26 chữ: <b>O(n)</b>.", "One pass, remembering at most 26 letters: <b>O(n)</b>."], ["Chia thành ít mảnh nhất? Thử <b>kéo dài mảnh đầu hết mức</b>.", "Fewest pieces? Try <b>stretching the first one</b> as far as it goes."], { cut, u: n - 1, lines: [4] });
    return { answer, steps, s, n, sm, out: num(answer), answer };
  },

  draw(st, g, { s, n, sm, out, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = st.u == null ? -1 : st.u, ct = st.cut || [], gp = 12, cw = Math.min(38, (W - 12 - gp * (answer - 1)) / n), tot = cw * n + gp * ct.length, x0 = W / 2 - tot / 2, kd = ["g0", "g3", "g4", "g2"], pi = (i) => ct.filter((q) => q <= i).length, X = (i) => x0 + cw * (i + 0.5) + gp * pi(i); y += 22; const cy = y + 20; for (let i = 0; i < n; i++) { const on = i <= u, r0 = st.rep && (i === st.i || i === st.at || i === u); g.box("d" + i, X(i), cy, cw - 3, 34, { t: s[i], size: Math.min(18, cw * 0.55), bold: true, c: r0 && i === st.at ? "red" : on ? kd[pi(i) % 4] : "soft", fill: on ? "tint" : "pane", on: (st.on && i === u) || (st.rep && i === st.at) }); if (st.q && i < n - 1) g.text("q" + i, x0 + cw * (i + 1), cy + 28, "?", { size: 13, bold: true, c: "red" }); } if (st.rep) g.line("rp", X(st.at), cy - 19, X(u), cy - 19, { c: "red", w: 2.4, bend: 13 }); y += 44; if (u >= 0) { const bs = [0, ...ct, u + 1]; for (let j = 0; j + 1 < bs.length; j++) { const a = bs[j], b = bs[j + 1] - 1; g.line("u" + j, X(a) - cw / 2 + 3, y + 3, X(b) + cw / 2 - 3, y + 3, { c: kd[j % 4], w: st.on && j === bs.length - 2 ? 4 : 2.6 }); } } y += 12; if (st.on) { note("sn", [`mảnh thứ ${st.p} đang có`, `piece ${st.p} holds`], { size: 12.5 }); chips("z", st.S, () => kd[(st.p - 1) % 4], { size: 13, h: 25, min: 26 }); } }
    if (st.done) ans([`${out} mảnh`, `${answer} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
