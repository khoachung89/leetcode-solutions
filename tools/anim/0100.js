const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 100, Same Tree. Two trees are walked together, comparing the pair of nodes in the same position until one pair differs. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a binary tree comparison visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, null, null, 5], [1, 2, 3, 4, null, null, 5]] },
    shape: { name: ["Khác hình dạng", "Different shapes"], input: [[1, 2], [1, null, 2]] },
    value: { name: ["Khác giá trị", "Different values"], input: [[1, 2, 1], [1, 1, 2]] },
  },
  random() {
    const grow = (d) => d < 3 && Math.random() < [1, .85, .5][d] ? [1 + Math.floor(Math.random() * 9), grow(d + 1), grow(d + 1)] : null, copy = (t) => t && Math.random() > .06 ? [Math.random() < .07 ? 1 + Math.floor(Math.random() * 9) : t[0], copy(t[1]), copy(t[2])] : null;
    const flat = (t) => { const out = [], q = [t]; while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); } while (out.length && out[out.length - 1] === null) out.pop(); return out; };
    const t = grow(0);
    return [flat(t), flat(copy(t))];
  },
  code: [
    "stack = [(p, q)]",
    "while stack:",
    "    a, b = stack.pop()",
    "    if a is None and b is None: continue",
    "    if a is None or b is None or a.val != b.val:",
    "        return False",
    "    stack.append((a.left, b.left))",
    "    stack.append((a.right, b.right))",
    "return True",
  ],

  record([p, q]) {
    // A tree is a map from path ("" is the root, "LR" is left then right) to value. Both trees share one layout.
    const parse = (list) => {
      const map = {}, order = [];
      if (list.length) { map[""] = list[0]; order.push(""); }
      for (let i = 0, k = 1; k < list.length; i++) for (const s of ["L", "R"]) { if (k < list.length && list[k] !== null) { map[order[i] + s] = list[k]; order.push(order[i] + s); } k++; }
      return map;
    };
    const A = parse(p), B = parse(q), at = (path) => [...path].reduce(([x, s], c) => [x + (c === "L" ? -s : s), s / 2], [.5, .25])[0];
    const all = [...new Set([...Object.keys(A), ...Object.keys(B)])].sort((a, b) => at(a) - at(b)), steps = [], good = [], show = (v) => String(v).replace("-", "−");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, good: [...good], ...extra }), plain = all.every((k) => A[k] === B[k]), off = all.filter((k) => A[k] !== B[k]);

    push(0, ["Hai cây có giống hệt nhau?", "Are the two trees identical?"], ["Phải giống cả <b>hình dạng</b> lẫn <b>giá trị</b> ở từng vị trí.", "Both the <b>shape</b> and the <b>value</b> at every position have to match."]);
    push(0, plain ? ["Ở đây là giống", "Here they are"] : ["Ở đây là khác", "Here they are not"], plain ? [all.length ? "Đặt chồng lên nhau thì mọi nút đều trùng khớp." : "Cả hai đều rỗng, nên coi là <b>giống nhau</b>.", all.length ? "Laid on top of each other, every node agrees." : "Both are empty, which counts as <b>identical</b>."] : [`Có <b>${off.length}</b> vị trí không khớp, được tô đỏ.`, `<b>${off.length}</b> position${off.length === 1 ? " does" : "s do"} not agree, shown in red.`], { off });
    push(1, ["Chỉ so danh sách giá trị?", "Compare just the values?"], ["Cây [1, 2] và cây [1, null, 2] có cùng các số khi duyệt trước, nhưng <b>khác hình dạng</b>.", "The trees [1, 2] and [1, null, 2] give the same numbers in preorder, yet their <b>shapes differ</b>."]);
    push(1, ["Đi trên hai cây cùng lúc", "Walk both trees at once"], ["Luôn xét <b>một cặp</b> ở cùng vị trí. Cặp giống nhau thì xét tiếp cặp con trái và cặp con phải.", "Always look at <b>one pair</b> in the same position. If it agrees, look at the left pair and the right pair."], { pair: all.length ? "" : undefined });

    const stack = [""];
    let answer = true, empty = 0;
    while (stack.length) {
      const k = stack.pop(), a = A[k], b = B[k];
      if (a === undefined && b === undefined) { empty++; continue; }
      if (a !== b) {
        answer = false;
        push(2, a === undefined || b === undefined ? ["Một bên trống", "One side is empty"] : [`${show(a)} khác ${show(b)}`, `${show(a)} is not ${show(b)}`], a === undefined || b === undefined ? [`Cây ${a === undefined ? "một" : "hai"} không có nút ở đây, cây kia có <b>${show(a ?? b)}</b>. <b>Dừng ngay.</b>`, `Tree ${a === undefined ? "one" : "two"} has no node here while the other has <b>${show(a ?? b)}</b>. <b>Stop at once.</b>`] : ["Chỉ cần một cặp lệch là hai cây đã khác nhau. <b>Dừng ngay.</b>", "One bad pair is enough to tell the trees apart. <b>Stop at once.</b>"], { pair: k, bad: true, lines: [2, 4, 5] });
        break;
      }
      good.push(k);
      stack.push(k + "L", k + "R");
      const kids = ["L", "R"].filter((s) => A[k + s] !== undefined || B[k + s] !== undefined);
      push(2, [`Cặp ${show(a)} và ${show(b)}: khớp`, `Pair ${show(a)} and ${show(b)}: match`], kids.length ? ["Cất <b>cặp con trái</b> và <b>cặp con phải</b> vào ngăn xếp để xét sau.", "Put the <b>left pair</b> and the <b>right pair</b> on the stack for later."] : ["Cả hai đều là lá. Các cặp con đều trống ở <b>cả hai bên</b>, nên cũng khớp.", "Both are leaves. Their children are missing on <b>both sides</b>, which also agrees."], { pair: k, lines: [1, 2, 6, 7] });
    }
    if (answer) push(2, ["Ngăn xếp đã rỗng", "The stack is empty"], ["Mọi cặp đều khớp, không còn gì để xét.", "Every pair matched and nothing is left to check."], { lines: [1, 3] });
    if (answer !== plain) throw new Error("recorded run differs from comparing all positions");

    const end = answer ? {} : { off: [off.find((k) => !good.includes(k) && steps.some((s) => s.bad && s.pair === k))] };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [answer ? 8 : 5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cặp xét nhiều nhất một lần: thời gian <b>O(min(m, n))</b>. Ngăn xếp sâu theo cây: bộ nhớ <b>O(h)</b>.", "Each pair is checked at most once: <b>O(min(m, n))</b> time. The stack follows the height: <b>O(h)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["So sánh hai cây? Hãy <b>đi song song</b> và luôn xử lý <b>nút trống</b> trước khi đọc giá trị.", "Comparing two trees? <b>Walk them side by side</b>, and handle <b>missing nodes</b> before reading any value."], end);
    return { A, B, all, at: all.map(at), answer, steps };
  },

  draw(st, g, { A, B, all }) {
    const { W } = g, n = Math.max(1, all.length), gap = W < 500 ? 14 : 50, half = (W - gap) / 2, pitch = Math.min(66, (half - 12) / Math.max(3, n)), d = Math.min(42, pitch + 2), lh = 66, top = 66, deep = Math.max(0, ...all.map((k) => k.length)), show = (v) => String(v).replace("-", "−");
    [A, B].forEach((T, t) => {
      const cx = t ? W - half / 2 : half / 2, X = (k) => cx + (all.indexOf(k) - (n - 1) / 2) * pitch, Y = (k) => top + k.length * lh;
      g.text("t" + t, cx, 18, t ? ["cây hai", "tree two"] : ["cây một", "tree one"], { size: 16, c: t ? "g1" : "g0", bold: true });
      if (!Object.keys(T).length && !st.off?.includes("") && st.pair !== "") g.text("e" + t, cx, top, ["rỗng", "empty"], { size: 16 });
      all.forEach((k) => {
        const has = T[k] !== undefined, bad = st.off?.includes(k) || st.bad && st.pair === k, now = st.pair === k, ok = st.good.includes(k), col = bad ? "red" : ok ? "g2" : t ? "g1" : "g0";
        if (!has && !bad) return;
        if (k && T[k.slice(0, -1)] !== undefined) g.line(`l${t}${k}`, X(k.slice(0, -1)), Y(k.slice(0, -1)), X(k), Y(k), { layer: 1, w: 2, c: ok ? "g2" : "line", dash: !has });
        g.box(`n${t}${k}`, X(k), Y(k), d, d, { t: has ? show(T[k]) : "", size: Math.min(20, d * .46, (d - 5) / show(T[k] ?? "").length * 1.7 || 20), r: d / 2, layer: 2, c: col, fill: has ? ok || bad ? "tint" : "pane" : "pane", dash: !has, on: now || bad, pop: now });
      });
    });
    g.text("floor", 0, top + deep * lh + d / 2 + 10, "");
  },
};
