const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1036, Escape a Large Maze. A few blocked cells can only fence in a small area, so a search from each end may stop early. Viewers play, pause, step or scrub, switch language, change speed and try random walls. It reads like a breadth-first search visualizer.",
  samples: {
    main: { name: ["Đích bị nhốt", "Target fenced in"], input: [[[0, 3], [1, 2], [2, 1], [3, 0]], [5, 4], [0, 1]] },
    open: { name: ["Đi được", "Reachable"], input: [[[1, 2], [2, 2], [3, 2], [4, 3]], [2, 1], [2, 5]] },
    source: { name: ["Điểm đầu bị nhốt", "Source fenced in"], input: [[[2, 3], [3, 2], [3, 4], [4, 3]], [3, 3], [0, 0]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), cells = new Map(), pick = (m) => { for (;;) { const p = [R(m), R(m)]; if (!cells.has(p + "")) { cells.set(p + "", 1); return p; } } }, b = 3 + R(3), walls = [];
    if (R(2)) for (let i = 0; i < b; i++) { const p = [i, b - 1 - i]; cells.set(p + "", 1); walls.push(p); } else for (let i = 0; i < b; i++) walls.push(pick(6));
    return [walls, pick(7), pick(5)];
  },
  code: [
    "limit = b * (b - 1) // 2",
    "def escapes(start, goal):",
    "    seen = {start}; queue = [start]",
    "    while queue:",
    "        for cell in free_neighbours(queue.pop(0)):",
    "            if cell == goal: return True",
    "            seen.add(cell)",
    "            if len(seen) > limit: return True",
    "            queue.append(cell)",
    ["    return False      # hết ô mà vẫn kẹt", "    return False      # ran out, trapped"],
    "return escapes(source, target) \\",
    "   and escapes(target, source)",
  ],

  record([walls, S, T]) {
    const N = 1e6, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, id = ([r, c]) => r * N + c, shut = new Set(walls.map(id)), b = walls.length, limit = b * (b - 1) / 2;
    const escapes = (start, goal) => {
      const seen = new Set([id(start)]), layers = []; let q = [start];
      while (q.length) {
        const next = []; for (const [r, c] of q) for (const p of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
          if (p[0] < 0 || p[1] < 0 || p[0] >= N || p[1] >= N || shut.has(id(p)) || seen.has(id(p))) continue;
          if (id(p) === id(goal)) { layers.push({ add: [...next], end: "goal", count: seen.size }); return { ok: true, layers }; }
          seen.add(id(p)); next.push(p); if (seen.size > limit) { layers.push({ add: next, end: "big", count: seen.size }); return { ok: true, layers }; }
        }
        if (next.length) layers.push({ add: next, count: seen.size }); q = next;
      }
      return { ok: false, layers, count: seen.size };
    };
    const A = escapes(S, T), B = A.ok ? escapes(T, S) : null, answer = A.ok && B.ok;
    if ([...walls, S, T].every(([r, c]) => r < 9 && c < 9)) { const got = new Set([id(S)]), q = [S]; while (q.length) { const [r, c] = q.pop(); for (const p of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) if (p[0] >= 0 && p[1] >= 0 && p[0] < 11 && p[1] < 11 && !shut.has(id(p)) && !got.has(id(p))) { got.add(id(p)); q.push(p); } } if (got.has(id(T)) !== answer) throw new Error("a plain flood fill disagrees"); }

    push(0, ["Bảng một triệu × một triệu", "A million by a million"], [`Hình chỉ vẽ một góc bảng. Có <b>${b} ô bị chặn</b> màu đỏ.`, `Only one corner of the grid is drawn. <b>${s(b, "cell is", "cells are")} blocked</b>, in red.`], {});
    push(0, ["Đi từ S tới T được không?", "Can S reach T?"], ["Mỗi bước sang <b>một ô kề</b> lên, xuống, trái, phải và không vào ô chặn. Hỏi có đường từ <b>S tới T</b> không.", "Each move goes to <b>an adjacent cell</b>, up, down, left or right, never into a blocked one. Is there a path from <b>S to T</b>?"], { ask: true });
    push(1, ["Loang hết bảng?", "Flood the whole grid?"], ["Bảng có <b>một nghìn tỷ ô</b>. Nếu T bị nhốt kín, tìm từ S sẽ loang mãi mà không gặp.", "The grid has <b>a trillion cells</b>. If T is fenced in, a search from S would spread on and on without meeting it."], { ask: true });
    push(2, ["Ít ô chặn thì chỉ nhốt được vùng nhỏ", "Few blocks fence in little"], b > 1 ? [`Nhốt được nhiều nhất là xếp <b>chéo một góc bảng</b>. ${b} ô chặn chỉ quây được tối đa <b>${limit} ô</b>.`, `The best fence is <b>a diagonal across a corner</b>. ${b} blocks close off at most <b>${s(limit, "cell", "cells")}</b>.`] : [`Với ${b} ô chặn thì <b>không quây kín</b> được ô nào.`, `With ${s(b, "block", "blocks")} <b>nothing can be closed off</b>.`], { corner: true, calc: [{ t: `${b} × ${Math.max(0, b - 1)} / 2 = ${limit}`, c: "g2" }], lines: [0] });
    push(2, ["Thấy nhiều hơn thế là thoát", "See more than that and it is free"], [`Loang từ một đầu: thấy <b>quá ${limit} ô</b> thì chắc chắn không bị nhốt, <b>dừng ngay</b>. Hết ô trước đó thì đang bị nhốt.`, `Spread from one end: seeing <b>more than ${s(limit, "cell", "cells")}</b> proves it is not fenced in, so <b>stop at once</b>. Running out earlier means it is.`], { ask: true, lines: [1, 7, 9] });
    const run = (R, who, other) => {
      let got = []; const from = who === "S" ? S : T, KEEP = 7;
      R.layers.forEach(({ add, end, count }, i) => {
        got = [...got, ...add]; if (i >= KEEP && !end) return;
        push(2, end === "goal" ? [`Từ ${who} gặp ${other}`, `${who} meets ${other}`] : end ? [`${who} không bị nhốt`, `${who} is not fenced in`] : [`Loang từ ${who}, bước ${i + 1}`, `Spread from ${who}, round ${i + 1}`], end === "goal" ? [`Đã chạm tới <b>${other}</b>, vậy có đường đi.`, `The search touches <b>${other}</b>, so a path exists.`] : end ? [`Đã thấy ${count} ô, <b>vượt ${limit}</b>. Không hàng rào nào đủ lớn để giữ ${who}.`, `${count} cells seen, <b>more than ${limit}</b>. No fence is big enough to hold ${who}.`] : [`Thêm <b>${add.length} ô</b> kề còn trống. Đã thấy ${count} ô.`, `Add <b>${s(add.length, "free neighbour", "free neighbours")}</b>. ${count} cells seen so far.`], { ask: true, from, who, seen: got, add, count, limit, good: !!end, lines: end === "goal" ? [4, 5] : end ? [6, 7] : [3, 4, 6, 8] });
      });
      if (!R.ok) push(2, [`${who} bị nhốt`, `${who} is fenced in`], [`Hết ô để đi mà chỉ thấy <b>${R.count} ô</b>, chưa quá ${limit}, và không gặp ${other}.`, `No cell left to visit after only <b>${s(R.count, "cell", "cells")}</b>, not above ${limit}, and ${other} was never met.`], { ask: true, from, who, seen: got, add: [], count: R.count, limit, bad: true, lines: [3, 9] });
      return got;
    };
    let got = run(A, "S", "T"), who = "S"; if (A.ok) { push(2, ["Còn đầu kia", "Now the other end"], ["S thoát được <b>chưa đủ</b>: có thể T mới là bên bị nhốt. Loang tiếp từ T.", "S being free is <b>not enough</b>: T may be the one fenced in. Search from T as well."], { ask: true, from: T, who: "T", seen: [], add: [], count: 1, limit, lines: [10, 11] }); got = run(B, "T", "S"); who = "T"; }
    const end = { ask: true, from: who === "S" ? S : T, who, seen: got, add: [], good: answer, bad: !answer };
    push(3, answer ? ["Kết quả: đi được", "Result: reachable"] : ["Kết quả: không đi được", "Result: unreachable"], answer && [A, B].some((R) => R.layers.at(-1).end === "goal") ? ["Loang từ một đầu đã <b>chạm tới đầu kia</b>, nên chắc chắn có đường nối.", "The search from one end <b>touched the other</b>, so a path surely exists."] : answer ? ["Hai đầu <b>đều không bị nhốt</b> nên cùng nằm ở vùng ngoài rộng lớn, luôn có đường nối.", "<b>Neither end is fenced in</b>, so both lie in the vast open area and a path joins them."] : [`<b>${who} bị nhốt</b> trong vùng ${(A.ok ? B : A).count} ô, không có đường tới đầu kia.`, `<b>${who} is fenced in</b> an area of ${s((A.ok ? B : A).count, "cell", "cells")}, with no way to the other end.`], { ...end, lines: [10, 11] });
    push(3, ["Chi phí", "Cost"], ["Với b ô chặn, mỗi lần loang dừng sau khoảng b²/2 ô: thời gian và bộ nhớ <b>O(b²)</b>, <b>không phụ thuộc cỡ bảng</b>.", "With b blocks each search stops after about b²/2 cells: <b>O(b²)</b> time and memory, <b>whatever the grid size</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi bảng quá lớn mà vật cản ít, hãy tính <b>vùng lớn nhất có thể bị nhốt</b> để biết khi nào dừng. Nhớ xét <b>cả hai đầu</b>.", "When the grid is huge but obstacles are few, bound <b>the largest area they can enclose</b> to know when to stop. Check <b>both ends</b>."], end);
    return { answer, steps, walls, S, T, b, limit };
  },

  draw(st, g, { walls, S, T, b, limit }) {
    const { W } = g, n = 8, z = W > 640 ? 32 : 33, x0 = W / 2 - n * z / 2, X = (c) => x0 + (c + .5) * z, Y = (r) => 14 + (r + .5) * z, has = (l, r, c) => l?.some((p) => p[0] === r && p[1] === c);
    const wall = st.corner ? walls.map((_, i) => [i, b - 1 - i]) : walls;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const w = has(wall, r, c), s = !st.corner && st.ask && S[0] === r && S[1] === c, t = !st.corner && st.ask && T[0] === r && T[1] === c, start = st.from && st.from[0] === r && st.from[1] === c, add = has(st.add, r, c), seen = has(st.seen, r, c) || start, inner = st.corner && r + c < b - 1, tone = st.bad ? "g1" : st.good ? "g2" : "g0";
      g.box(`c${r}-${c}`, X(c), Y(r), z - 3, z - 3, { t: s ? "S" : t ? "T" : "", size: 17, bold: true, c: w ? "red" : s || t ? seen ? tone : "g3" : seen ? tone : inner ? "g2" : "line", fill: w ? "solid" : s || t || seen || inner ? "tint" : "pane", on: add || start, r: 5 });
    }
    const y = 14 + n * z + 20; g.text("floor", 0, y + 34, "");
    g.text("more", W / 2, y, ["Bảng còn kéo dài sang phải và xuống dưới", "The grid goes on to the right and downwards"], { size: 14 });
    if (st.corner) g.text("cnt", W / 2, y + 26, [`Quây được nhiều nhất: ${limit} ô`, `Closed off at most: ${limit}`], { size: 17, bold: true, c: "g2" });
    else if (st.count) g.text("cnt", W / 2, y + 26, [`Từ ${st.who} đã thấy ${st.count} ô, giới hạn ${st.limit}`, `From ${st.who}: ${st.count} seen, limit ${st.limit}`], { size: 17, bold: true, c: st.bad ? "g1" : st.good ? "g2" : "g0" });
  },
};
