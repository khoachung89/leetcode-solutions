const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1544, Make The String Great. Removing a pair brings two older letters together, which may cancel too. A stack keeps the survivors, so only its top must be compared. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 9 letters a, b, A, B.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["xabBAcC"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leEeetcode"] },
    ex1: { name: ["Cùng chữ, cùng kiểu", "Same letter, same case"], input: ["aa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => "aAbB"[r(0, 3)]).join("")];
  },
  code: [
    "stack = []",
    "for ch in s:",
    "    if stack and abs(ord(stack[-1]) - ord(ch)) == 32:",
    "        stack.pop()          # they cancel",
    "    else:",
    "        stack.append(ch)",
    "return \"\".join(stack)",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, st0 = [], S = [], anti = (a, b) => a !== b && a.toLowerCase() === b.toLowerCase(), toy = n <= 12; [...s].forEach((ch, i) => { const t = st0[st0.length - 1], hit = t !== undefined && anti(s[t], ch); if (hit) st0.pop(); else st0.push(i); S.push({ i, t, hit, stack: [...st0] }); });
    const answer = st0.map((i) => s[i]).join(""); { let v = s, k = 1; while (k) { k = 0; for (let i = 1; i < v.length; i++) if (anti(v[i - 1], v[i])) { v = v.slice(0, i - 1) + v.slice(i + 1); k = 1; break; } } if (v !== answer) throw new Error("differs from deleting again and again"); }
    let once = ""; const gone = []; for (let i = 0; i < n; i++) if (i + 1 < n && anti(s[i], s[i + 1])) { gone.push(i, i + 1); i++; } else once += s[i]; const bad = once !== answer, q = (v) => (v ? `“${v}”` : "“”");
    push(0, ["Xóa các cặp cùng chữ khác kiểu", "Delete pairs of one letter in both cases"], ["Hai ký tự <b>kề nhau</b> là cùng một chữ, một hoa một thường, thì cùng biến mất. Làm tới khi hết cặp.", "Two <b>neighbours</b> that are the same letter, one upper and one lower case, vanish together. Repeat until no pair is left."]);
    push(0, answer ? [`Còn lại: ${q(answer)}`, `What is left: ${q(answer)}`] : ["Không còn chữ nào", "Nothing is left"], answer ? ["Các chữ sáng là những chữ sống sót.", "The bright letters survive."] : ["Mọi chữ đều bị xóa.", "Every letter is deleted."], { keep: st0 });
    push(1, ["Quét một lượt rồi thôi?", "One sweep and done?"], bad ? [`Còn lại ${q(once)}, vẫn có cặp. Xóa ở giữa làm hai chữ cũ <b>chạm vào nhau</b>. Quét lại từ đầu mỗi lần thì O(n²).`, `That leaves ${q(once)}, which still has a pair. Deleting in the middle makes two older letters <b>touch</b>. Sweeping again each time is O(n²).`] : ["Ở đây không sao, nhưng “abBA” thì hỏng: xóa bB xong, a và A mới <b>chạm vào nhau</b>.", "It does no harm here, but “abBA” fails: once bB is gone, a and A <b>touch</b>."], bad ? { gone } : {});
    push(1, ["Giữ những chữ còn sống trong ngăn xếp", "Keep the survivors on a stack"], ["Chữ mới chỉ có thể xóa với chữ sống <b>gần nhất bên trái</b>, tức đỉnh ngăn xếp.", "A new letter can only cancel with the <b>nearest survivor on its left</b>, the top of the stack."], { stack: [] });
    if (toy) S.forEach((e) => push(2, e.hit ? [`“${s[e.i]}” gặp “${s[e.t]}”: cả hai biến mất`, `“${s[e.i]}” meets “${s[e.t]}”: both vanish`] : [`“${s[e.i]}” vào ngăn xếp`, `“${s[e.i]}” goes on the stack`], e.hit ? [e.stack.length ? `Đỉnh giờ là “${s[e.stack[e.stack.length - 1]]}”, chữ này <b>lộ ra</b> để so tiếp.` : "Ngăn xếp rỗng.", e.stack.length ? `The top is now “${s[e.stack[e.stack.length - 1]]}”, <b>exposed</b> for the next letter.` : "The stack is empty."] : e.t === undefined ? ["Ngăn xếp đang rỗng, không có gì để so.", "The stack was empty, so there is nothing to compare."] : [`Đỉnh “${s[e.t]}” không khớp với nó.`, `The top “${s[e.t]}” does not cancel it.`], { ...e, lines: e.hit ? [1, 2, 3] : [1, 2, 4, 5] }));
    else push(2, ["Đi qua từng chữ", "Go through the letters"], [`${num(n)} chữ.`, `${numE(n)} letters.`], { lines: [1, 2, 3, 4, 5] });
    end(answer ? [`${q(answer)}.`, `${q(answer)}.`] : ["Chuỗi rỗng.", "An empty string."], ["Mỗi chữ vào và ra ngăn xếp tối đa một lần: <b>O(n)</b>.", "Each letter enters and leaves the stack at most once: <b>O(n)</b>."], ["Xóa cặp kề nhau mà <b>lộ ra cặp mới</b>? Đó là dấu hiệu của ngăn xếp. Bài 20 và 1047 cùng dạng.", "Deleting neighbours <b>exposes new pairs</b>? That calls for a stack. Problems 20 and 1047 are the same kind."], { keep: st0, stack: st0 });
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
      const R = cells("a", [...s], (c, i) => (st.keep ? (st.keep.includes(i) ? "g2" : "line") : st.gone ? (st.gone.includes(i) ? "line" : "red#") : i === st.i ? (st.hit ? "red#" : "g1#") : st.hit && i === st.t ? "red#" : st.i !== undefined ? (i > st.i ? "g0" : st.stack.includes(i) ? "g3" : "line") : "g0"), { idx: false, h: 38, max: 48 });
      if (st.hit) g.line("p", R.X(st.t) + 2, R.y + 23, R.X(st.i) - 2, R.y + 23, { c: "red", w: 2.4, bend: -14 });
      y += 28;
      if (st.stack) { const c = Math.min(38, (W - 96) / n), x0 = 88; g.text("h", x0 - 8, y + 18, ["ngăn xếp", "stack"], { size: 13, a: "end" }); st.stack.forEach((i, k) => g.box("s" + i, x0 + 4 + c * (k + .5), y + 17, c - 5, 30, { t: s[i], size: 16, bold: true, r: 6, ...look(i === st.i ? "g1#" : k === st.stack.length - 1 && !st.done ? "g3#" : "g3") })); g.line("f0", x0, y + 37, x0 + 4 + c * n, y + 37, { c: "soft", w: 2 }); g.line("f1", x0, y + 1, x0, y + 37, { c: "soft", w: 2 }); }
      y += 44;
    }
    if (st.done) ans(answer || ["(chuỗi rỗng)", "(empty string)"]);
    g.text("floor", 0, y, "");
  },
};
