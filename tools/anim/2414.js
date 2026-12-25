const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2414, Length of the Longest Alphabetical Continuous Substring. Put each letter at its height in the alphabet. A run is a staircase climbing exactly one step at a time; count the current staircase and start again at 1 when it breaks. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bcaefghde"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abacaba"] },
    ex1: { name: ["Bước nhảy quá xa", "Steps too large"], input: ["acegi"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [(() => { let s = ""; while (s.length < 6) { let c = r(0, 8); for (let q = r(1, 4); q-- && c < 10; c++) s += "abcdefghij"[c]; } return s; })()];
  },
  code: [
    ["đợt = 1,     dài nhất = 1", "run = 1,     best = 1"],
    ["với i từ 1 tới n − 1:", "for i from 1 to n − 1:"],
    ["    s[i] đứng ngay sau s[i − 1] trong bảng chữ cái:   đợt += 1", "    s[i] comes right after s[i − 1] in the alphabet:   run += 1"],
    ["    không thì:   đợt = 1", "    otherwise:   run = 1"],
    ["    dài nhất = max(dài nhất,   đợt)", "    best = max(best,   run)"],
    ["trả về dài nhất", "return best"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 14, T = []; let q = 1, answer = 1, e = 0; for (let i = 1; i < n; i++) { const ok = s.charCodeAt(i) === s.charCodeAt(i - 1) + 1; q = ok ? q + 1 : 1; const up = q > answer; if (up) { answer = q; e = i; } if (sm) T.push({ i, ok, q, up, a: answer }); }
    push(0, ["Đoạn chữ liền nhau theo bảng chữ cái", "Letters in alphabet order without a gap"], ["Như <b>cde</b>: mỗi chữ đứng ngay sau chữ trước. Tìm đoạn dài nhất.", "Like <b>cde</b>: each letter comes right after the one before. Find the longest stretch."], {});
    push(0, [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`], sm ? [`Đoạn <b>${s.slice(e - answer + 1, e + 1)}</b>.`, `The stretch <b>${s.slice(e - answer + 1, e + 1)}</b>.`] : ["Nhiều nhất cũng chỉ 26 chữ.", "It can never exceed 26 letters."], { w: [e - answer + 1, e] });
    push(1, ["Xét mọi đoạn con?", "Check every stretch?"], ["Có <b>O(n²)</b> đoạn, mỗi đoạn lại kiểm tra từng cặp chữ.", "There are <b>O(n²)</b> stretches, each checked pair by pair."], {});
    push(2, ["Chỉ cần nhìn hai chữ cạnh nhau", "Only neighbours matter"], ["Cầu thang <b>lên đúng một bậc</b> thì nối tiếp, sai một chỗ là gãy và đếm lại từ 1.", "A staircase going <b>up exactly one step</b> continues; one wrong step breaks it and the count restarts at 1."], { i: 0, q: 1, a: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`${s[t.i - 1]} rồi ${s[t.i]}: đợt dài ${t.q}`, `${s[t.i - 1]} then ${s[t.i]}: run of ${t.q}`] : [`${s[t.i - 1]} rồi ${s[t.i]}: gãy, đợt về 1`, `${s[t.i - 1]} then ${s[t.i]}: broken, run 1`], t.up ? [`Dài nhất mới: <b>${t.a}</b>.`, `New longest: <b>${t.a}</b>.`] : [`Dài nhất vẫn là <b>${t.a}</b>.`, `The longest is still <b>${t.a}</b>.`], { i: t.i, q: t.q, a: t.a, up: t.up, bad: !t.ok, lines: t.ok ? [1, 2, 4] : [1, 3, 4] })); else push(2, ["Đi một lượt", "One pass"], ["Đợt dài thêm 1 hoặc về 1.", "The run grows by 1 or returns to 1."], { lines: [1, 2, 3, 4] });
    end([`Độ dài: <b>${num(answer)}</b>.`, `Length: <b>${numE(answer)}</b>.`], ["Một lượt: <b>O(n)</b>, chỉ nhớ hai số.", "One pass: <b>O(n)</b>, remembering two numbers."], ["Điều kiện chỉ nhìn <b>hai phần tử kề nhau</b>? Đếm đợt trong một lượt.", "A condition on <b>neighbours only</b>? Count runs in one pass."], { w: [e - answer + 1, e], lines: [5] });
    return { answer, steps, s, n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { s, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const cd = [...s].map((c) => c.charCodeAt(0) - 97), lo = Math.min(...cd), hi = Math.max(...cd), cw = Math.min(38, (W - 12) / n), H = 26, st0 = Math.min(15, 104 / Math.max(1, hi - lo)), top = y + 16, X = (i) => W / 2 + (i - (n - 1) / 2) * cw, Y = (i) => top + (hi - cd[i]) * st0, a = st.i != null ? st.i - st.q + 1 : -1; for (let i = 1; i < n; i++) if (cd[i] === cd[i - 1] + 1 && (st.i == null || i <= st.i) && (!st.w || (i > st.w[0] && i <= st.w[1]))) { const on = st.w ? i > st.w[0] && i <= st.w[1] : st.i != null ? i > a : true; g.line("l" + i, X(i - 1), Y(i - 1), X(i), Y(i), { c: st.w ? (on ? "g2" : "soft") : on && st.i != null ? "g1" : "soft", w: on ? 3.4 : 1.8 }); } [...s].forEach((c, i) => { let l = ""; if (st.w) l = i >= st.w[0] && i <= st.w[1] ? "g2!" : "-"; else if (st.i != null) l = i > st.i ? "-" : i >= a ? "g1" + (i === st.i ? "!" : "") : ""; else l = "g0"; g.box("c" + i, X(i), Y(i), cw - 5, H, { t: c, size: 16, bold: true, r: 5, ...look(l) }); }); y = top + (hi - lo) * st0 + 24; note("lg", ["càng cao thì càng đứng sau trong bảng chữ cái", "higher means later in the alphabet"], { size: 12.5 }); if (st.i != null) chips("z", [[`đợt: ${st.q}`, `run: ${st.q}`], [`dài nhất: ${st.a}`, `longest: ${st.a}`]], (_, i) => (i ? "g2" + (st.up ? "!" : "") : st.bad ? "red" : "g1"), { size: 13 }); }
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
