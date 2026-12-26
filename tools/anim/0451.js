const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 451, Sort Characters By Frequency. A letter cannot appear more often than the string is long. So no comparing is needed: drop each letter into the bucket numbered by its count, then empty the buckets from the highest number down. Viewers play, pause, step or scrub, switch language, change speed and try random strings of four to eleven letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["mississippi"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["tree"] },
    ex1: { name: ["Chữ hoa khác chữ thường", "Capitals are different"], input: ["Aabb"] },
  },
  expected: (c) => (c.accept ? undefined : c.output),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 11), () => "abcD1"[r(0, 4)]).join("")];
  },
  code: [
    ["đếm = số lần của mỗi ký tự", "count = how often each character appears"],
    ["xô[f] = các ký tự xuất hiện đúng f lần", "bucket[f] = characters that appear exactly f times"],
    ["với f = n … 1:", "for f = n … 1:"],
    ["    với mỗi ký tự trong xô[f]:     viết nó f lần", "    for each character in bucket[f]:     write it f times"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, M = new Map(); for (const c of s) M.set(c, (M.get(c) || 0) + 1); const Bk = Array.from({ length: n + 1 }, () => []); for (const [c, f] of M) Bk[f].push(c); let answer = ""; const S = []; for (let f = n; f >= 1; f--) if (Bk[f].length) { for (const c of Bk[f]) answer += c.repeat(f); S.push({ f, cs: Bk[f], len: answer.length }); } const U = [...M.keys()], sm = n <= 14 && U.length <= 7; { let last = Infinity, seen = new Set(), i = 0; while (i < n) { let j = i; while (j < n && answer[j] === answer[i]) j++; if (seen.has(answer[i]) || j - i > last || M.get(answer[i]) !== j - i) throw new Error("wrong order"); seen.add(answer[i]); last = j - i; i = j; } if (answer.length !== n) throw new Error("wrong length"); } const top = S[0];
    push(0, ["Ký tự hay gặp đứng trước", "Frequent characters first"], ["Xếp lại chuỗi: ký tự xuất hiện <b>nhiều hơn đứng trước</b>, các bản giống nhau <b>đứng liền</b>. Bằng số lần thì trước sau tùy ý.", "Rearrange the string: characters appearing <b>more often come first</b>, equal ones <b>stay together</b>. On a tie any order will do."], { m: 0 });
    push(0, sm ? [`“${answer}”`, `“${answer}”`] : ["Chuỗi đã xếp lại", "The rearranged string"], [`Hay gặp nhất: ${top.cs.join(", ")}, ${num(top.f)} lần.`, `Most frequent: ${top.cs.join(", ")}, ${top.f === 1 ? "once" : numE(top.f) + " times"}.`], { m: 0, out: n });
    push(1, ["Đi tìm ký tự nhiều nhất, viết ra, lặp lại?", "Find the most frequent, write it, repeat?"], ["Mỗi lượt lại quét cả bảng đếm. Còn nếu đếm lại trong chuỗi cho từng ký tự thì là O(n²). Sắp xếp theo số lần thì được, nhưng có cách <b>không cần so sánh</b>.", "Every round scans all the counts, and recounting inside the string would be O(n²). Sorting by count works, yet there is a way with <b>no comparisons</b>."], { m: 0 });
    push(2, [`Đếm: ${num(U.length)} ký tự khác nhau`, `Count: ${numE(U.length)} different character${es(U.length)}`], ["Một lượt qua chuỗi là đủ.", "One pass over the string is enough."], { m: 1, lines: [0] });
    push(2, ["Số lần không thể vượt quá độ dài", "A count cannot exceed the length"], [`Vậy chỉ cần các <b>xô</b> đánh số từ 1 tới ${num(n)}. Ký tự gặp f lần thì thả vào <b>xô f</b>, không phải so với ai.`, `So <b>buckets</b> numbered 1 to ${numE(n)} are enough. A character seen f times drops into <b>bucket f</b>, compared with nobody.`], { m: 2, lines: [1] });
    if (sm) S.forEach((t) => push(2, [`Xô ${t.f}: ${t.cs.join(", ")}`, `Bucket ${t.f}: ${t.cs.join(", ")}`], [`Viết ${t.cs.length > 1 ? "mỗi ký tự" : t.cs[0]} <b>${t.f}</b> lần: ${t.cs.map((c) => "“" + c.repeat(t.f) + "”").join(" rồi ")}.`, `Write ${t.cs.length > 1 ? "each" : t.cs[0]} <b>${t.f === 1 ? "once" : t.f + " times"}</b>: ${t.cs.map((c) => "“" + c.repeat(t.f) + "”").join(" then ")}.`], { m: 2, f: t.f, out: t.len, from: t.len - t.f * t.cs.length, lines: [2, 3] })); else push(2, ["Đọc các xô từ lớn xuống nhỏ", "Empty the buckets from high to low"], [`${num(S.length)} xô có ký tự.`, `${numE(S.length)} bucket${es(S.length)} in use.`], { m: 2, out: n, lines: [2, 3] });
    end(sm ? [`<b>${answer}</b>`, `<b>${answer}</b>`] : ["Chuỗi đã xếp xong.", "The string is rearranged."], ["Đếm, thả vào xô, viết ra: <b>O(n)</b>.", "Count, drop into buckets, write out: <b>O(n)</b>."], ["Khóa sắp xếp là <b>số nguyên nhỏ</b> thì dùng xô, khỏi so sánh.", "When the sort key is <b>a small whole number</b>, use buckets and skip comparing."], { m: 2, out: n });
    return { answer, steps, s: sm ? s : "", n, U: sm ? U : [], N: sm ? U.map((c) => M.get(c)) : [], sm, answer };
  },

  draw(st, g, { s, n, U, N, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const pal = ["g0", "g1", "g2", "g3", "g4", "red", "ink"], col = (c) => pal[U.indexOf(c) % 7]; cells("s", [...s], (v, i) => (st.m || st.out ? col(s[i]) : "g0"), { max: 34, h: 32, size: 16, idx: false }); y += 4; const mxT = Math.max(...N.map((f) => N.filter((x) => x === f).length)), h = 27, top = y + 6; if (st.m === 1) { const w = Math.min(66, (W - 10) / U.length); U.forEach((c, i) => g.box("u" + c, W / 2 + (i - (U.length - 1) / 2) * w, top + 14, w - 6, 28, { t: `${c} ×${N[i]}`, size: 15, bold: true, r: 6, c: col(c), fill: "tint" })); } if (st.m === 2) { const w = Math.min(44, (W - 6) / n), X = (f) => W / 2 + (f - (n + 1) / 2) * w, bot = top + mxT * h; for (let f = 1; f <= n; f++) { const on = f === st.f, dn = st.f != null ? f > st.f : !!st.out; g.box("k" + f, X(f), top + (mxT * h) / 2, w - 3, mxT * h + 6, { t: "", r: 6, c: on ? "ink" : "line", fill: "none", on, layer: 0 }); g.text("n" + f, X(f), bot + 14, String(f), { size: 12.5, bold: on, c: on ? "ink" : "soft" }); U.filter((c, i) => N[i] === f).forEach((c, q) => g.box("u" + c, X(f), bot - (q + 0.5) * h, w - 8, h - 4, { t: c, size: 15, bold: true, r: 5, c: col(c), fill: on ? "solid" : "tint", dim: dn && !on && !st.done })); } } y = top + mxT * h + 34; const cw = Math.min(34, (W - 8) / n), x0 = (W - n * cw) / 2; for (let i = 0; i < n; i++) { const see = st.out != null && i < st.out; g.box("o" + i, x0 + (i + 0.5) * cw, y + 14, cw - 3, 30, { t: see ? answer[i] : "", size: Math.min(16, cw * 0.58), bold: true, r: 5, c: see ? col(answer[i]) : "line", fill: see ? "tint" : "none", on: see && st.from != null && i >= st.from }); } y += 38; }
    g.text("floor", 0, y, "");
  },
};
