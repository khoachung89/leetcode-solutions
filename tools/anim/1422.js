const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1422, Maximum Score After Splitting a String. Moving the cut one place right moves exactly one character across, so the score is updated instead of counted again. Viewers play, pause, step or scrub, switch language, change speed and try random binary strings of 4 to 10 characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["110111"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["011101"] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: ["0000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 10), () => r(0, 1)).join("")];
  },
  code: [
    "ones_right, zeros_left, best = s.count(\"1\"), 0, 0",
    "for ch in s[:-1]:    # cut after ch",
    "    if ch == \"0\": zeros_left += 1",
    "    else: ones_right -= 1",
    "    best = max(best, zeros_left + ones_right)",
    "return best",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, toy = n <= 12, S = [], all = [...s].filter((c) => c === "1").length; let z = 0, o = all, best = 0, at = 1;
    for (let i = 1; i < n; i++) { if (s[i - 1] === "0") z++; else o--; const up = z + o > best || i === 1; if (z + o > best) { best = z + o; at = i; } S.push({ cut: i, z, o, best, up }); }
    const answer = best; { let w = 0; for (let i = 1; i < n; i++) w = Math.max(w, [...s].filter((c, k) => (k < i ? c === "0" : c === "1")).length); if (w !== answer) throw new Error("differs from counting every cut"); }
    const q = S[at - 1], bad = all > answer ? 0 : n - all > answer ? n : -1;
    push(0, ["Cắt chuỗi thành hai phần", "Cut the string in two"], ["Điểm = số chữ <b>0 bên trái</b> + số chữ <b>1 bên phải</b>. Hai phần đều <b>không được rỗng</b>. Tìm điểm cao nhất.", "Score = <b>zeros on the left</b> + <b>ones on the right</b>. Neither part may be <b>empty</b>. Find the best score."]);
    push(0, [`Cao nhất: ${num(answer)}`, `The best is ${numE(answer)}`], [`Cắt sau ${num(at)} ký tự: ${num(q.z)} + ${num(q.o)} = <b>${num(answer)}</b>.`, `Cut after ${numE(at)} character${es(at)}: ${numE(q.z)} + ${numE(q.o)} = <b>${numE(answer)}</b>.`], { ...q, show: true });
    push(1, ["Quên điều kiện không rỗng?", "Forget that no part may be empty?"], bad >= 0 ? [`Để hết về ${bad ? "bên trái" : "bên phải"} thì được <b>${num(bad ? n - all : all)}</b>, cao hơn nhưng <b>phạm luật</b>. Đếm lại từ đầu ở mỗi chỗ cắt cũng phí: O(n²).`, `Putting everything on the ${bad ? "left" : "right"} gives <b>${numE(bad ? n - all : all)}</b>, higher but <b>not allowed</b>. Counting again at each cut is a waste too: O(n²).`] : ["Ở đây không sao, nhưng với 11 thì ra 2 thay vì <b>1</b>. Đếm lại từ đầu ở mỗi chỗ cắt cũng phí: O(n²).", "It does no harm here, but 11 would give 2 instead of <b>1</b>. Counting again at each cut is a waste too: O(n²)."], bad >= 0 ? { cut: bad, z: bad ? n - all : 0, o: bad ? 0 : all, show: true, bad: true } : {});
    push(1, ["Dời chỗ cắt, chỉ một ký tự đổi bên", "Move the cut: one character changes side"], ["Nó là 0 thì điểm <b>tăng 1</b>, là 1 thì điểm <b>giảm 1</b>. Không cần đếm lại.", "If it is a 0 the score goes <b>up 1</b>, if it is a 1 it goes <b>down 1</b>. No recount needed."]);
    if (toy) { push(2, [`Ban đầu mọi số 1 ở bên phải: ${num(all)}`, `At first all ones are on the right: ${numE(all)}`], ["Bên trái chưa có gì nên đây <b>chưa phải</b> một cách cắt.", "The left is still empty, so this is <b>not yet</b> a cut."], { cut: 0, z: 0, o: all, show: true, lines: [0] });
      S.forEach((e) => push(2, s[e.cut - 1] === "0" ? [`Số 0 sang trái: điểm ${num(e.z + e.o)}`, `A 0 goes left: score ${numE(e.z + e.o)}`] : [`Số 1 sang trái: điểm ${num(e.z + e.o)}`, `A 1 goes left: score ${numE(e.z + e.o)}`], e.up ? [`Cao nhất tới giờ: <b>${num(e.best)}</b>.`, `The best so far: <b>${numE(e.best)}</b>.`] : [`Không hơn ${num(e.best)}.`, `Not above ${numE(e.best)}.`], { ...e, show: true, moved: e.cut - 1, lines: [1, s[e.cut - 1] === "0" ? 2 : 3, 4] })); }
    else push(2, ["Trượt chỗ cắt hết chuỗi", "Slide the cut along"], [`${num(n - 1)} chỗ cắt.`, `${numE(n - 1)} cuts.`], { lines: [1, 2, 3, 4] });
    end([`Điểm cao nhất: <b>${num(answer)}</b>.`, `The best score: <b>${numE(answer)}</b>.`], ["Đếm số 1 một lượt, trượt một lượt: <b>O(n)</b>, thêm O(1) bộ nhớ.", "One pass to count ones, one to slide: <b>O(n)</b>, O(1) extra memory."], ["Thử mọi chỗ cắt? Xem khi dời một bước thì <b>cái gì đổi</b>, rồi chỉ sửa phần đó. Bài 724 và 2270 cũng vậy.", "Trying every cut? See <b>what changes</b> in one step and fix only that. Problems 724 and 2270 work the same way."], { ...q, show: true });
    return { answer, steps, s, n, toy };
  },

  draw(st, g, { s, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(chuỗi dài, không vẽ)", "(string too long to draw)"]); else {
      y += 24;
      const R = cells("a", [...s], (ch, i) => { if (!st.show) return "g0"; const L = i < st.cut, good = L ? ch === "0" : ch === "1"; return good ? (i === st.moved ? "g2#" : "g2") : i === st.moved ? "g1#" : "line"; }, { idx: false, h: 40, max: 48 });
      if (st.show) { const x = W / 2 + (st.cut - n / 2) * R.c, c = st.bad ? "red" : "g1"; g.line("cut", x, R.y - 32, x, R.y + 32, { c, w: 3.4, layer: 2 }); }
      y += 14;
      if (st.show) {
        const w = 60, X = (i) => W / 2 + (i - 1) * 100, c = st.bad ? "red" : "g2";
        [[st.z, ["số 0 bên trái", "zeros left"]], [st.o, ["số 1 bên phải", "ones right"]], [st.z + st.o, ["điểm", "score"]]].forEach(([v, t], i) => { g.text("t" + i, X(i), y + 8, t, { size: 12.5 }); g.box("f" + i, X(i), y + 36, w, 34, { t: v, size: 18, bold: true, r: 7, ...look(i < 2 ? "g2" : c + "#") }); });
        g.text("p", (X(0) + X(1)) / 2, y + 36, "+", { size: 18, bold: true }); g.text("e", (X(1) + X(2)) / 2, y + 36, "=", { size: 18, bold: true });
      }
      y += 62;
      if (st.best !== undefined && !st.done) note("bs", [`cao nhất: ${st.best}`, `best: ${st.best}`], { size: 14.5, bold: true, c: "g2" }); else y += 24;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
