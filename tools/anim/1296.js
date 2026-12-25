const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1296, Divide Array in Sets of K Consecutive Numbers. The smallest number left has nobody below it, so it must open a group. If it occurs c times it opens c groups, and each of the next k minus 1 values must be there c times. Viewers play, pause, step or scrub, switch language, change speed and try random small arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 2, 4, 1, 3, 5, 2, 4, 3], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 3, 4, 4, 5, 6], 4] },
    ex1: { name: ["Thiếu một số", "One number missing"], input: [[1, 3, 4, 5], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const k = r(1, 4), q = r(1, k > 2 ? 3 : 4), a = []; for (let i = q; i--;) { const s = r(1, 5); for (let j = 0; j < k; j++) a.push(s + j); } if (r(0, 2) === 0) a[r(0, a.length - 1)] = r(1, 8); for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return [a, k];
  },
  code: [
    ["n không chia hết cho k     →     trả về sai", "n not divisible by k     →     return false"],
    ["đếm mỗi giá trị,     xét từ nhỏ tới lớn:", "count each value,     go from small to large:"],
    ["    x còn c bản (c > 0):     nó phải mở đầu c nhóm", "x has c copies left (c > 0):     it must open c groups"],
    ["    x, x + 1, …, x + k − 1:     có chỗ nào ít hơn c bản     →     trả về sai;     trừ đi c", "x, x + 1, …, x + k − 1:     fewer than c copies somewhere     →     return false;     subtract c"],
    ["trả về đúng", "return true"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [...A].sort((a, b) => a - b), dv = n % k === 0, by = new Map(); A.forEach((v, i) => { if (!by.has(v)) by.set(v, []); by.get(v).push(i); }); const V = [...by.keys()].sort((a, b) => a - b), L = new Map([...by].map(([v, x]) => [v, [...x]])), T = [], G = []; let answer = dv, bad = null; if (dv) for (const x of V) { const c = L.get(x).length; if (!c) continue; const mis = []; for (let v = x; v < x + k; v++) if (!L.has(v) || L.get(v).length < c) mis.push(v); if (mis.length) { answer = false; bad = [x, c, mis[0]]; T.push({ x, c, mis: mis[0], G: G.map((g) => [...g]) }); break; } for (let q = 0; q < c; q++) { const g = []; for (let v = x; v < x + k; v++) g.push(L.get(v).shift()); G.push(g); } if (T.length < 12) T.push({ x, c, G: G.map((g) => [...g]) }); } const sm = n <= 14 && V.length <= 9 && G.length <= 6 && T.length <= 8, ch = Array.from({ length: Math.ceil(n / k) }, (_, i) => S.slice(i * k, i * k + k)), cb = ch.find((c) => c.some((v, i) => i && v !== c[i - 1] + 1));
    push(0, [`Chia hết mảng thành các nhóm ${num(k)} số liên tiếp`, `Split everything into runs of ${numE(k)} consecutive numbers`], ["Mỗi nhóm kiểu như 3, 4, 5. Phải dùng <b>hết mọi số</b>, mỗi số đúng một lần.", "Each group looks like 3, 4, 5. <b>Every number</b> must be used exactly once."], { G: [] });
    push(0, answer ? ["Được", "Possible"] : ["Không được", "Impossible"], answer ? [sm ? `${G.map((g) => g.map((i) => A[i]).join(" ")).join(" | ")}.` : `Có ${num(G.length)} nhóm.`, sm ? `${G.map((g) => g.map((i) => A[i]).join(" ")).join(" | ")}.` : `${numE(G.length)} groups.`] : dv ? ["Sẽ có nhóm bị thiếu số.", "Some group will lack a number."] : [`${num(n)} số không chia đều được cho ${num(k)}.`, `${numE(n)} numbers do not divide by ${numE(k)}.`], { G: answer && sm ? G : [] });
    push(1, [`Xếp lại rồi cắt từng khúc ${num(k)} số?`, `Sort, then cut into pieces of ${numE(k)}?`], cb && sm ? [`Khúc <b>${cb.join(", ")}</b> không phải các số liên tiếp. Số trùng nhau phải <b>nằm ở các nhóm khác nhau</b>.`, `The piece <b>${cb.join(", ")}</b> is not consecutive. Equal numbers must <b>go to different groups</b>.`] : ["Có số trùng nhau là hỏng: chúng phải <b>nằm ở các nhóm khác nhau</b>.", "Repeated numbers break it: they must <b>go to different groups</b>."], { G: [] });
    push(2, ["Số nhỏ nhất bắt buộc mở đầu một nhóm", "The smallest number must open a group"], dv ? ["Không còn số nào nhỏ hơn đứng trước nó. Nên đây <b>không phải đoán</b>, mà là bước duy nhất có thể.", "Nothing smaller is left to stand before it. So this is <b>no guess</b>, it is the only possible step."] : [`Trước hết: ${num(n)} không chia hết cho ${num(k)}, nên trả về sai ngay.`, `But first: ${numE(n)} is not divisible by ${numE(k)}, so return false at once.`], { G: [], lines: dv ? [1, 2] : [0] });
    if (dv && sm) T.forEach((t) => push(2, t.mis ? [`${t.x} cần tới ${t.mis}: thiếu`, `${t.x} needs ${t.mis}: missing`] : t.c > 1 ? [`${t.x} có ${t.c} bản: mở ${t.c} nhóm`, `${t.x} occurs ${t.c} times: open ${t.c} groups`] : [`${t.x} mở một nhóm`, `${t.x} opens a group`], t.mis ? [`${t.x} phải mở ${t.c} nhóm nhưng không đủ số ${t.mis}. <b>Không chia được</b>.`, `${t.x} must open ${t.c} group${es(t.c)}, but there are not enough ${t.mis}s. <b>Impossible</b>.`] : [`Lấy ${k === 1 ? t.x : `${t.x} tới ${t.x + k - 1}`}${t.c > 1 ? `, mỗi số ${t.c} bản` : ""}.`, `Take ${k === 1 ? t.x : `${t.x} to ${t.x + k - 1}`}${t.c > 1 ? `, ${t.c} of each` : ""}.`], { G: t.G, x: t.x, ms: t.mis || null, lines: [2, 3] })); else if (dv) push(2, ["Lặp lại với số nhỏ nhất còn lại", "Repeat with the smallest left"], ["Thiếu số nào là dừng.", "Stop if a number is missing."], { G: [], lines: [2, 3] });
    end(answer ? [`<b>Được</b>: ${num(G.length)} nhóm.`, `<b>True</b>: ${numE(G.length)} group${es(G.length)}.`] : ["<b>Không được</b>.", "<b>False</b>."], ["Đếm rồi xếp các giá trị: <b>O(n log n)</b>.", "Count, then sort the values: <b>O(n log n)</b>."], ["Tìm phần tử <b>không có lựa chọn nào khác</b> và xử lý nó trước.", "Find the element that <b>has no other choice</b> and deal with it first."], { G: sm ? G : [], ms: bad && sm ? bad[2] : null, lines: [answer ? 4 : dv ? 3 : 0] });
    return { answer, steps, A: sm ? A : [], V: sm ? V : [], k, ng: Math.ceil(n / k), sm, answer };
  },

  draw(st, g, { A, V, k, ng, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const cnt = {}, ord = A.map((v) => (cnt[v] = (cnt[v] || 0) + 1) - 1), mx = Math.max(...Object.values(cnt)), h = 28, m = V.length, u = Math.min(44, (W - 12) / m), X = (v) => W / 2 + (V.indexOf(v) - (m - 1) / 2) * u, y0 = y + mx * h + 4, inG = new Map(); st.G.forEach((q, a) => q.forEach((i, b) => inG.set(i, [a, b]))); const lft = {}; A.forEach((v, i) => { if (!inG.has(i)) (lft[v] = lft[v] || []).push(i); }); V.forEach((v) => g.text("v" + v, X(v), y0 + 11, String(v), { size: 13, bold: st.x === v, c: st.x === v ? "g1" : "soft" })); const yb = y0 + 30, per = Math.max(1, Math.floor((W - 10) / (k * 30 + 12))), rw = Math.ceil(ng / per); A.forEach((v, i) => { const p = inG.get(i); if (p) { const [a, b] = p, r = Math.floor(a / per), ir = Math.min(per, st.G.length - r * per), gw = k * 30 + 12, x0 = W / 2 - (ir * gw - 12) / 2 + (a % per) * gw; g.box("a" + i, x0 + (b + 0.5) * 30, yb + 15 + r * 36, 28, 27, { t: String(v), size: 15, bold: true, r: 5, c: "g2", fill: "tint" }); } else { const z = lft[v].indexOf(i); g.box("a" + i, X(v), y0 - (z + 0.5) * h, Math.min(u - 4, 34), h - 3, { t: String(v), size: 15, bold: true, r: 6, c: st.x === v ? "g1" : "g0", fill: "tint", on: st.x === v }); } }); if (st.ms != null) { const xi = V.includes(st.ms); y = yb + rw * 36 + 2; note("ms", [`thiếu số ${st.ms}`, `${st.ms} is missing`], { c: "red", bold: true, size: 15 }); g.text("msx", W / 2, y + 8, xi ? ["không đủ bản", "too few copies"] : ["không có trong mảng", "not in the array"], { size: 13, c: "soft" }); y += 20; } else y = yb + rw * 36 + 2; }
    if (st.done) ans(answer ? ["được", "true"] : ["không được", "false"]);
    g.text("floor", 0, y, "");
  },
};
