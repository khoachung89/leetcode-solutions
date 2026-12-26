const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 398, Random Pick Index. Write down once where every value lives. A pick is then one fair draw from a ready list, and each matching index holds exactly one ticket. Viewers play, pause, step or scrub, switch language, change speed and try random four to eight numbers with repeats and three picks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 4, 2, 7, 4], [[4, 1], [7, 0], [4, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 3, 3], [[3, 0], [1, 0], [3, 2]]] },
    ex1: { name: ["Mọi số bằng nhau", "All equal"], input: [[5, 5, 5, 5], [[5, 2], [5, 0]]] },
  },
  input: ([ops, args]) => [args[0][0], ops.slice(1).map((o, i) => [o === "$sample" ? args[i + 1][2] : args[i + 1][0], i])],
  expected: (c) => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(4, 8), () => r(1, 4)); return [A, arr(3, () => [A[r(0, A.length - 1)], r(0, 9)])];
  },
  code: [
    ["khởi tạo:", "set up:"],
    ["    với mỗi vị trí i:     thêm i vào danh sách ở[A[i]]", "    for each index i:     append i to the list where[A[i]]"],
    ["chọn(x):", "pick(x):"],
    ["    vé = số ngẫu nhiên từ 0 tới (độ dài ở[x]) − 1", "    ticket = random number from 0 to (length of where[x]) − 1"],
    ["    trả về ở[x][vé]", "    return where[x][ticket]"],
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, W0 = new Map(); A.forEach((x, i) => { if (!W0.has(x)) W0.set(x, []); W0.get(x).push(i); }); const vs = [...W0.keys()], L = vs.map((x) => W0.get(x)), cnt = Array(n).fill(0); L.flat().forEach((i) => { cnt[i]++; }); if (cnt.some((c) => c !== 1)) throw new Error("uneven"); const P = K.map(([x, t]) => { const l = W0.get(x), k = t % l.length; return { x, k, i: l[k], m: l.length }; }), answer = P.map((p) => p.i), sm = n <= 10 && vs.length <= 6, tv = vs.reduce((a, b) => (W0.get(b).length > W0.get(a).length ? b : a)), tl = W0.get(tv), ch = tl.map((i, q) => (q ? i - tl[q - 1] : i + n - tl.at(-1))), un = new Set(ch).size > 1;
    push(0, ["Chọn ngẫu nhiên một vị trí của x", "Pick a random index of x"], ["Mảng có số trùng nhau. Mỗi lần gọi <b>chọn(x)</b> phải trả về một vị trí chứa x, và mọi vị trí như vậy <b>có cơ hội như nhau</b>.", "The array has repeated values. Each call <b>pick(x)</b> returns an index holding x, and all such indexes must be <b>equally likely</b>."], { b: 0 });
    push(0, P.length ? [`Ví dụ: chọn(${num(P[0].x)}) trả về ${P[0].i}`, `For example, pick(${numE(P[0].x)}) returns ${P[0].i}`] : ["Vị trí nào đúng cũng được", "Any right index will do"], P.length ? [`${num(P[0].x)} nằm ở ${P[0].m === 1 ? "đúng một chỗ" : `${num(P[0].m)} chỗ, mỗi chỗ cơ hội <b>1/${P[0].m}</b>`}.`, `${numE(P[0].x)} is in ${P[0].m === 1 ? "just one place" : `${numE(P[0].m)} places, each with chance <b>1/${P[0].m}</b>`}.`] : ["Miễn là đều nhau.", "As long as they are equally likely."], { b: 0, hl: P.length ? P[0].x : tv });
    push(1, ["Chỉ bừa một ô rồi đi sang phải tới khi gặp x?", "Point anywhere, then walk right until x?"], un && sm ? [`Với x = ${num(tv)}, các vị trí ${tl.join(", ")} có cơ hội <b>${ch.map((c) => `${c}/${n}`).join(", ")}</b>: không đều. Ô đứng sau khoảng trống dài được lợi.`, `For x = ${numE(tv)}, the indexes ${tl.join(", ")} get chances <b>${ch.map((c) => `${c}/${n}`).join(", ")}</b>: not equal. A place after a long gap is favoured.`] : ["Các vị trí của x thường cách nhau không đều, nên ô đứng sau khoảng trống dài <b>được chọn nhiều hơn</b>.", "The places of x are usually unevenly spaced, so one after a long gap is <b>picked more often</b>."], { b: 0, hl: tv, ch: un ? 1 : 0 });
    push(2, ["Mảng không đổi: ghi sẵn một lần", "The array never changes: note it once"], ["Quét mỗi lần gọi thì tốn O(n). Vậy ngay lúc khởi tạo hãy ghi lại <b>mỗi số nằm ở những vị trí nào</b>.", "Scanning on every call costs O(n). So during set-up write down <b>the indexes of each value</b>."], { b: 0, t: 1, lines: [0] });
    if (sm) A.forEach((x, i) => push(2, [`Vị trí ${i} có số ${num(x)}`, `Index ${i} holds ${numE(x)}`], [`Thêm ${i} vào danh sách của <b>${num(x)}</b>.`, `Append ${i} to the list of <b>${numE(x)}</b>.`], { b: i + 1, t: 1, c: i, lines: [1] })); else push(2, ["Ghi mọi vị trí", "Note all indexes"], [`${num(vs.length)} giá trị khác nhau.`, `${numE(vs.length)} different value${es(vs.length)}.`], { b: 0, lines: [1] });
    if (sm) P.slice(0, 4).forEach((p) => push(2, [`chọn(${num(p.x)}): vé ${p.k}, trả về ${p.i}`, `pick(${numE(p.x)}): ticket ${p.k}, return ${p.i}`], p.m === 1 ? ["Danh sách chỉ có một vị trí nên luôn ra nó.", "The list has a single index, so it is always that one."] : [`Rút một số từ 0 tới ${p.m - 1}. Mỗi vị trí giữ <b>đúng một vé</b> nên cơ hội đều là 1/${p.m}.`, `Draw a number from 0 to ${p.m - 1}. Each index holds <b>exactly one ticket</b>, so each has chance 1/${p.m}.`], { b: n, t: 1, pk: p.x, pi: p.i, lines: [2, 3, 4] })); else push(2, ["Rút vé trong danh sách của x", "Draw a ticket from the list of x"], ["Mỗi vị trí đúng một vé.", "One ticket per index."], { b: 0, lines: [2, 3, 4] });
    end(["Mọi vị trí của x đều có cơ hội như nhau.", "All indexes of x are equally likely."], ["Dựng một lần <b>O(n)</b>, mỗi lần chọn <b>O(1)</b>.", "Built once in <b>O(n)</b>, each pick in <b>O(1)</b>."], ["Dữ liệu không đổi mà hỏi nhiều lần: <b>chuẩn bị sẵn</b>. Nếu thiếu bộ nhớ, dùng lấy mẫu hồ chứa.", "Fixed data and many questions: <b>prepare in advance</b>. If memory is short, use reservoir sampling."], { b: n, t: 1 });
    return { answer, steps, A: sm ? A : [], vs: sm ? vs : [], L: sm ? L : [], tl, ch, n, sm, answer };
  },

  draw(st, g, { A, vs, L, tl, ch, n, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { y += 4; const R = cells("a", A.map(mi), (v, i) => (st.pi === i ? "g2#" : st.pk != null && A[i] === st.pk ? "g1" : st.c === i ? "g1!" : st.hl != null && A[i] === st.hl ? "g1" : "g0"), { max: 46, h: 38, size: 17 }); if (st.ch) tl.forEach((i, q) => g.text("ch" + i, R.X(i), y + 10, `${ch[q]}/${n}`, { size: 13.5, bold: true, c: "red" })); y += 26; const mx = Math.max(...L.map((x) => x.length)), cw = Math.min(40, (W - 92) / mx), x0 = (W - (mx * cw + 62)) / 2 + 62; L.forEach((l, v) => { const yy = y + 14 + v * 34, x = vs[v], pk = st.pk === x, any = l[0] < st.b; if (st.t) { g.box("k" + v, x0 - 38, yy, 38, 28, { t: any ? mi(x) : "", size: 15, bold: true, r: 6, c: !any ? "line" : pk || (st.c != null && A[st.c] === x) ? "g1" : "g3", fill: any ? "tint" : "none" }); if (any) g.text("c" + v, x0 - 10, yy, "→", { size: 14, c: "soft" }); l.forEach((i, j) => { if (i < st.b) g.box("i" + i, x0 + (j + 0.5) * cw, yy, cw - 5, 28, { t: String(i), size: 15, bold: true, r: 6, c: st.pi === i ? "g2" : st.c === i ? "g1" : pk ? "g1" : "g0", fill: st.pi === i ? "solid" : "tint", on: st.c === i }); }); } }); y += L.length * 34 + 4; }
    g.text("floor", 0, y, "");
  },
};
