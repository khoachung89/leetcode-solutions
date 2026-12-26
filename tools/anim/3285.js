const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3285, Find Indices of Stable Mountains. Whether a mountain is stable depends only on the one just before it: that one must be strictly higher than the threshold. One walk from the second mountain answers it. Viewers play, pause, step or scrub, switch language, change speed and try random ranges of 4 to 8 mountains.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 5, 2, 3, 6], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 1, 10, 1, 10], 3] },
    ex1: { name: ["Bằng ngưỡng thì không tính", "Equal to the threshold is not enough"], input: [[5, 5, 5, 5], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 9)), r(2, 6)];
  },
  code: [
    "def stableMountains(height, threshold):",
    "    res = []",
    "    for i in range(1, len(height)):",
    "        if height[i - 1] > threshold:",
    "            res.append(i)",
    "    return res",
  ],

  record([A, T]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = [], plain = A.map((v, i) => i).filter((i) => i > 0 && A[i - 1] > T), own = A.map((v, i) => i).filter((i) => A[i] > T), ls = (a) => (a.length ? "[" + a.join(", ") + "]" : "[]"), mk = Array(n).fill("");
    push(0, ["Ngọn núi nào ổn định?", "Which mountains are stable?"], [`Ngọn <b>i</b> ổn định khi ngọn <b>ngay trước nó</b> cao hơn hẳn ngưỡng ${T}. Ngọn 0 không có ngọn nào đứng trước nên không tính.`, `Mountain <b>i</b> is stable when the one <b>just before it</b> is strictly higher than the threshold ${T}. Mountain 0 has none before it, so it never counts.`], { mk: [...mk] });
    push(0, [`Đáp án: ${ls(plain)}`, `Answer: ${ls(plain)}`], [plain.length ? `Đứng ngay trước mỗi ngọn có dấu ✓ là một ngọn cao hơn ${T}.` : `Không ngọn nào có ngọn đứng trước cao hơn ${T}.`, plain.length ? `Just before each mountain marked ✓ stands one higher than ${T}.` : `No mountain has one higher than ${T} just before it.`], { mk: A.map((v, i) => (plain.includes(i) ? "✓" : "✗")) });
    const bad = String(own) !== String(plain);
    push(1, ["Dễ nhầm: nhìn vào chính ngọn đó", "Easy slip: looking at the mountain itself"], [`Nếu so <b>chính ngọn i</b> với ${T} thì ra ${ls(own)}${bad ? `, <b>sai</b>: đáp án là ${ls(plain)}.` : ", lần này tình cờ đúng."}`, `Comparing <b>mountain i itself</b> with ${T} gives ${ls(own)}${bad ? `, which is <b>wrong</b>: the answer is ${ls(plain)}.` : ", right only by luck here."}`], { mk: A.map((v, i) => (own.includes(i) ? "✓" : "✗")), own: 1 });
    push(1, ["Chỉ cần nhìn sang trái một ngọn", "Just look one mountain to the left"], ["Chiều cao của ngọn i <b>không quan trọng</b>. Chỉ hỏi: ngọn i − 1 có vượt vạch ngưỡng không?", "The height of mountain i <b>does not matter</b>. Only ask: does mountain i − 1 rise above the threshold line?"], { mk: [...mk] });
    mk[0] = "✗";
    push(2, ["Bắt đầu từ ngọn số 1", "Start from mountain 1"], ["Ngọn 0 không có ngọn đứng trước, bỏ qua.", "Mountain 0 has nothing before it, so skip it."], { mk: [...mk], lines: [1, 2] });
    for (let i = 1; i < n; i++) { const p = A[i - 1], ok = p > T; if (ok) answer.push(i); mk[i] = ok ? "✓" : "✗"; push(2, ok ? [`${p} > ${T}: ngọn ${i} ổn định`, `${p} > ${T}: mountain ${i} is stable`] : [`${p} ${p === T ? "=" : "<"} ${T}: ngọn ${i} không ổn định`, `${p} ${p === T ? "=" : "<"} ${T}: mountain ${i} is not stable`], ok ? [`Ngọn ${i - 1} vượt ngưỡng, ghi lại chỉ số <b>${i}</b>.`, `Mountain ${i - 1} is above the threshold, so note index <b>${i}</b>.`] : [p === T ? `Ngọn ${i - 1} chỉ <b>bằng</b> ngưỡng, phải cao hơn hẳn mới được.` : `Ngọn ${i - 1} không tới ngưỡng, bỏ qua ngọn ${i}.`, p === T ? `Mountain ${i - 1} only <b>equals</b> the threshold; it must be strictly higher.` : `Mountain ${i - 1} is below the threshold, so skip mountain ${i}.`], { mk: [...mk], i, ok, lines: ok ? [2, 3, 4] : [2, 3] }); }
    if (String(answer) !== String(plain)) throw new Error("differs");
    end([`Các ngọn ổn định: <b>${ls(answer)}</b>.`, `The stable mountains: <b>${ls(answer)}</b>.`], ["Mỗi ngọn xem một lần: <b>O(n)</b> thời gian.", "Each mountain is looked at once: <b>O(n)</b> time."], ["Đọc kỹ xem điều kiện nói về phần tử nào: ở đây là <b>i − 1</b>, không phải i. Và “cao hơn hẳn” nghĩa là <b>&gt;</b>, không phải ≥.", "Read closely which element the condition is about: here <b>i − 1</b>, not i. And “strictly higher” means <b>&gt;</b>, not ≥."], { mk: [...mk], lines: [5] });
    return { answer, steps, A, T, as: ls(answer) };
  },

  draw(st, g, { A, T, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 16;
    const R = bars("m", A, 130, (v, j) => (st.i ? (j === st.i - 1 ? (st.ok ? "g2#" : "red#") : j === st.i ? "g1!" : "g0-") : "g0"), { idx: true, top: Math.max(T, ...A) });
    const x0 = R.X(0) - R.c / 2, x1 = R.X(A.length - 1) + R.c / 2;
    g.line("th", x0, R.Y(T), x1, R.Y(T), { c: "g3", w: 2.4, dash: true, layer: 2 });
    g.text("tl", W / 2, 9, g.t(["vạch tím: ngưỡng ", "purple line: threshold "]) + T, { size: 13, bold: true, c: "g3" });
    cells("k", st.mk, (v) => (v === "✓" ? (st.own ? "red#" : "g2#") : v === "✗" ? "soft" : "line"), { idx: false, h: 28 });
    note("n", st.own ? ["✓ theo cách nhầm", "✓ by the mistaken rule"] : st.i ? ["viền cam: đang xét; tô đặc: ngọn trước", "orange: this one; solid: the one before"] : ["✓ ổn định", "✓ stable"], { size: 13 });
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
