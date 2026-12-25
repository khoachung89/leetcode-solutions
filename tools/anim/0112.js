const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 112, Path Sum. Walking down from the root, each node is subtracted from what is still needed, and a leaf that brings it to zero is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a depth first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1], 22] },
    none: { name: ["Không có đường nào", "No such path"], input: [[1, 2, 3, 4, 5], 9] },
    trap: { name: ["Đủ tổng nhưng chưa tới lá", "Right sum, not a leaf"], input: [[1, 2, 3, 4], 3] },
  },
  random() {
    let count = 0;
    const grow = (d) => d < 4 && count < 8 && Math.random() < [1, .92, .65, .4][d] ? (count++, [1 + Math.floor(Math.random() * 9), grow(d + 1), grow(d + 1)]) : null;
    const root = grow(0), sums = [], walk = (t, s) => { if (!t[1] && !t[2]) sums.push(s + t[0]); for (const c of [t[1], t[2]]) if (c) walk(c, s + t[0]); }, out = [], q = [root];
    walk(root, 0);
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out, sums[Math.floor(Math.random() * sums.length)] + (Math.random() < .35 ? 1 : 0)];
  },
  code: [
    "stack = [(root, target)] if root else []",
    "while stack:",
    "    node, need = stack.pop()",
    "    need -= node.val",
    "    if node is a leaf and need == 0:",
    "        return True",
    "    if node.right: stack.append((node.right, need))",
    "    if node.left: stack.append((node.left, need))",
    "return False",
  ],

  record([list, target]) {
    const T = [], steps = [], show = (v) => String(v).replace("-", "−"), minus = (v) => v < 0 ? `(${show(v)})` : show(v);
    if (list.length) {
      T.push({ v: list[0], p: -1, d: 0 });
      for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) {
        if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); }
        k++;
      }
    }
    let column = 0;
    const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = column++; walk(T[k].r); };
    walk(T.length ? 0 : undefined);
    const leaf = (k) => T[k].l === undefined && T[k].r === undefined, path = (k) => { const out = []; for (; k >= 0; k = T[k].p) out.unshift(k); return out; }, sum = (ks) => ks.reduce((a, k) => a + T[k].v, 0);
    const goals = T.map((_, k) => k).filter((k) => leaf(k) && sum(path(k)) === target), plain = goals.length > 0, seen = [], eq = (k) => path(k).map((x) => minus(T[x].v)).join(" + ");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], ...extra });

    push(0, [`Có đường nào cộng lại bằng ${show(target)}?`, `Does some path add up to ${show(target)}?`], ["Đường đi phải bắt đầu ở <b>gốc</b> và kết thúc ở một <b>lá</b>.", "The path has to start at the <b>root</b> and end at a <b>leaf</b>."]);
    push(0, plain ? ["Ở đây là có", "Here there is"] : ["Ở đây là không", "Here there is not"], plain ? [`<b>${eq(goals[0])} = ${show(target)}</b>.`, `<b>${eq(goals[0])} = ${show(target)}</b>.`] : [T.length ? "Không đường nào từ gốc tới lá có tổng như vậy." : "Cây rỗng thì không có đường nào cả.", T.length ? "No path from the root to a leaf has that sum." : "An empty tree has no path at all."], { path: plain ? path(goals[0]) : [], good: true });
    const early = T.findIndex((_, k) => !leaf(k) && sum(path(k)) === target);
    push(1, ["Vừa đủ tổng là được?", "Is reaching the sum enough?"], early >= 0 ? [`Tới <b>${show(T[early].v)}</b> đã đủ ${show(target)}, nhưng nó <b>còn con</b>, chưa phải lá. Không được tính.`, `At <b>${show(T[early].v)}</b> the sum is already ${show(target)}, but it <b>has children</b>, so it is no leaf. It does not count.`] : ["Chưa. Nút đó còn phải là <b>lá</b>. Dừng giữa chừng thì không được tính.", "Not yet. That node must also be a <b>leaf</b>. Stopping half way does not count."], { path: early >= 0 ? path(early) : [] });
    push(1, ["Mang theo số còn thiếu", "Carry what is still missing"], ["Thay vì cộng lại cả đường mỗi lần, ta <b>trừ dần</b> từ mục tiêu. Tới lá mà còn <b>0</b> là trúng.", "Rather than adding up the whole path each time, <b>subtract as we go</b>. A leaf that leaves <b>0</b> is a hit."]);

    let answer = false, hit;
    const stack = T.length ? [[0, target]] : [], needs = {};
    push(2, T.length ? ["Bắt đầu ở gốc", "Start at the root"] : ["Không có gốc", "No root"], T.length ? [`Còn thiếu <b>${show(target)}</b>. Các nút chờ xét nằm trong <b>ngăn xếp</b>.`, `Still missing: <b>${show(target)}</b>. Nodes waiting their turn sit on a <b>stack</b>.`] : ["Ngăn xếp rỗng nên vòng lặp <b>không chạy</b>.", "The stack is empty, so the loop <b>never runs</b>."], { wait: T.length ? [0] : [], calc: [{ c: "g0", t: [`còn thiếu <strong>${show(target)}</strong>`, `missing <strong>${show(target)}</strong>`] }], lines: [0] });
    while (stack.length) {
      const [k, before] = stack.pop(), need = before - T[k].v;
      needs[k] = need;
      seen.push(k);
      if (leaf(k) && need === 0) { answer = true; hit = k; } else { if (T[k].r !== undefined) stack.push([T[k].r, need]); if (T[k].l !== undefined) stack.push([T[k].l, need]); }
      const math = `${show(before)} − ${minus(T[k].v)} = <b>${show(need)}</b>`, nextOne = stack.length ? stack[stack.length - 1][0] : undefined;
      push(2, answer ? [`Lá ${show(T[k].v)}: còn 0!`, `Leaf ${show(T[k].v)}: 0 left!`] : leaf(k) ? [`Lá ${show(T[k].v)}: còn ${show(need)}`, `Leaf ${show(T[k].v)}: ${show(need)} left`] : [`Tới ${show(T[k].v)}`, `Reach ${show(T[k].v)}`], answer ? [`${math}. Đúng là một lá: <b>tìm thấy rồi</b>.`, `${math}. And it is a leaf: <b>found it</b>.`] : leaf(k) ? [`${math}, khác 0. ${nextOne === undefined ? "Không còn nút nào chờ." : `Quay lại <b>${show(T[nextOne].v)}</b> đang chờ.`}`, `${math}, not 0. ${nextOne === undefined ? "No node is waiting." : `Go back to <b>${show(T[nextOne].v)}</b>, which is waiting.`}`] : [`${math}. ${need === 0 ? "Bằng 0 nhưng chưa phải lá, " : ""}${need === 0 ? "đi tiếp" : "Đi tiếp"} xuống các con.`, `${math}. ${need === 0 ? "It is 0, but not a leaf, so " : ""}${need === 0 ? "go on" : "Go on"} down to the children.`], { now: k, path: path(k), good: answer, miss: leaf(k) && !answer, wait: stack.map((x) => x[0]), calc: [{ c: answer ? "g2" : "g0", t: [`còn thiếu <strong>${show(need)}</strong>`, `missing <strong>${show(need)}</strong>`] }], lines: answer ? [1, 2, 3, 4, 5] : leaf(k) ? [1, 2, 3, 4] : [1, 2, 3, 6, 7] });
      if (answer) break;
    }
    if (answer !== plain) throw new Error("recorded run differs from adding up every path");

    const end = { path: hit === undefined ? [] : path(hit), good: true };
    push(3, ["Xong", "Done"], answer ? ["Trả về <b>true</b>.", "Return <b>true</b>."] : ["Đã thử mọi lá mà không trúng. Trả về <b>false</b>.", "Every leaf was tried without a hit. Return <b>false</b>."], { ...end, lines: [answer ? 5 : 8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút xét nhiều nhất một lần: thời gian <b>O(n)</b>. Ngăn xếp sâu theo cây: bộ nhớ <b>O(h)</b>.", "Each node is seen at most once: <b>O(n)</b> time. The stack follows the height: <b>O(h)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi đi xuống cây, hãy <b>mang theo trạng thái</b> của đường đang đi. Và <b>không bỏ sớm</b> khi quá tổng: giá trị có thể âm.", "Going down a tree, <b>carry the state</b> of the current path. And <b>do not give up early</b> when over the target: values may be negative."], end);
    return { T, answer, steps };
  },

  draw(st, g, { T }) {
    const { W } = g, n = T.length, deep = Math.max(0, ...T.map((t) => t.d)), pitch = Math.min(80, (W - 12) / Math.max(4, n)), d = Math.min(46, pitch + 2), lh = 74, top = 38, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, show = (v) => String(v).replace("-", "−");
    if (!n) g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    T.forEach((t, k) => {
      const on = st.path?.includes(k), now = st.now === k, wait = st.wait?.includes(k), tone = st.good ? "g2" : st.miss || st.part === 1 ? "red" : "g0", col = on ? tone : wait ? "g1" : "soft";
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: on ? 4 : 2, c: on ? tone : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(t.v), size: Math.min(20, d * .46, (d - 6) / show(t.v).length * 1.7), r: d / 2, layer: 2, c: col, fill: col === "soft" ? "pane" : "tint", on, pop: now, dim: st.seen.includes(k) && !on ? .4 : undefined });
    });
    if (st.wait?.length) g.text("cap", W / 2, top + deep * lh + d / 2 + 24, ["cam: đang chờ trong ngăn xếp", "orange: waiting on the stack"], { size: 14, c: "g1" });
    g.text("floor", 0, top + deep * lh + d / 2 + 34, "");
  },
};
