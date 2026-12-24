const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 141, Linked List Cycle. A slow and a fast runner follow the arrows; on a loop the fast one must catch the slow one. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like Floyd's tortoise and hare visualizer.",
  samples: {
    main: { name: ["Có vòng", "With a cycle"], input: [[[3, 2, 0, -4, 6, 1], 2]] },
    straight: { name: ["Không có vòng", "No cycle"], input: [[[1, 2, 3, 4, 5], -1]] },
    self: { name: ["Tự trỏ vào mình", "Points to itself"], input: [[[7], 0]] },
  },
  random() {
    const vals = Array.from({ length: 3 + Math.floor(Math.random() * 5) }, () => Math.floor(Math.random() * 24) - 4);
    return [[vals, Math.random() < .3 ? -1 : Math.floor(Math.random() * vals.length)]];
  },
  code: [
    "slow = fast = head",
    "while fast and fast.next:",
    "    slow = slow.next",
    "    fast = fast.next.next",
    "    if slow is fast:",
    "        return True",
    "return False",
  ],

  record([[vals, pos]]) {
    // Nodes are numbered from 0; n stands for null, which is where the last node points when there is no cycle.
    const n = vals.length, steps = [], next = (k) => k === n - 1 ? pos < 0 ? n : pos : k + 1, size = n - pos, loop = pos >= 0;
    const show = (k) => k >= n ? "null" : String(vals[k]).replace("-", "−"), push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Danh sách có đi vòng không?", "Does the list go in circles?"], ["Từ đầu danh sách, cứ đi theo mũi tên. Nếu có lúc <b>quay lại nút cũ</b> thì danh sách có vòng.", "Start at the head and follow the arrows. If you ever <b>come back to a node</b>, the list has a cycle."]);
    push(0, loop ? ["Ở đây có vòng", "Here there is a cycle"] : ["Ở đây không có vòng", "Here there is none"], loop ? [`Nút cuối ${show(n - 1)} không trỏ tới null mà trỏ về nút <b>${show(pos)}</b>.`, `The last node ${show(n - 1)} does not point to null but back to node <b>${show(pos)}</b>.`] : n ? ["Nút cuối trỏ tới <b>null</b>, nên đường đi có điểm dừng.", "The last node points to <b>null</b>, so the road ends."] : ["Danh sách rỗng, không có nút nào để đi vòng.", "The list is empty, so there is nothing to go around."], { ring: true });

    push(1, ["Cứ đi tới khi gặp null?", "Just walk until null?"], ["Nếu có vòng thì <b>không bao giờ gặp null</b>. Chương trình chạy mãi không dừng.", "With a cycle you <b>never reach null</b>. The program runs forever."], { ring: true });
    push(1, ["Đánh dấu các nút đã qua?", "Mark the nodes you passed?"], ["Lưu mọi nút đã gặp vào một tập hợp thì đúng, nhưng tốn <b>O(n) bộ nhớ</b>. Giá trị có thể trùng nhau, nên phải lưu chính nút đó.", "Keeping every node in a set is correct, but takes <b>O(n) memory</b>. Values may repeat, so it must keep the nodes themselves."], { seen: true });
    push(1, ["Hãy nghĩ tới đường chạy vòng tròn", "Think of a running track"], ["Hai người chạy, một nhanh một chậm. Đường thẳng thì người nhanh tới đích trước. <b>Đường vòng thì người nhanh sẽ bắt kịp</b> người chậm.", "Two runners, one fast, one slow. On a straight road the fast one simply finishes. <b>On a loop the fast one catches up</b> with the slow one."], { ring: true });

    let slow = n ? 0 : n, fast = slow, rounds = 0, met = false;
    push(2, ["Cùng đứng ở vạch xuất phát", "Both at the start"], n ? ["<b>Chậm</b> mỗi lượt đi 1 nút. <b>Nhanh</b> mỗi lượt đi 2 nút.", "<b>Slow</b> moves 1 node per round. <b>Fast</b> moves 2."] : ["Không có nút nào, cả hai đều đứng ở <b>null</b>.", "There are no nodes, so both stand on <b>null</b>."], { slow, fast, lines: [0] });
    while (fast < n && next(fast) < n) {
      const mid = next(fast);
      slow = next(slow);
      fast = next(mid);
      rounds++;
      const inside = loop && slow >= pos && fast >= pos, gap = inside ? ((slow - fast) % size + size) % size : 0;
      met = slow === fast;
      push(2, met ? [`Lượt ${rounds}: gặp nhau!`, `Round ${rounds}: they meet!`] : [`Lượt ${rounds}`, `Round ${rounds}`], met ? [`Cả hai đứng ở <b>cùng một nút</b> ${show(slow)}. Đường thẳng thì không thể có chuyện này, vậy <b>có vòng</b>.`, `Both stand on <b>the very same node</b> ${show(slow)}. That cannot happen on a straight road, so <b>there is a cycle</b>.`]
        : [`Chậm tới <b>${show(slow)}</b>. Nhanh qua ${show(mid)} rồi tới <b>${show(fast)}</b>.${inside ? ` Nhanh còn cách chậm ${gap} nút.` : ""}`, `Slow reaches <b>${show(slow)}</b>. Fast goes through ${show(mid)} to <b>${show(fast)}</b>.${inside ? ` Fast is ${gap} node${gap === 1 ? "" : "s"} behind slow.` : ""}`],
        { slow, fast, met, calc: inside ? [{ c: "g1", t: [`khoảng cách <strong>${gap}</strong>`, `gap <strong>${gap}</strong>`] }] : undefined, lines: met ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] });
      if (met) break;
    }
    if (!met) push(2, ["Nhanh hết đường", "Fast runs out of road"], fast >= n ? ["Nhanh đã tới <b>null</b>. Có điểm cuối nghĩa là <b>không có vòng</b>.", "Fast has reached <b>null</b>. A road with an end has <b>no cycle</b>."] : [`Sau nút ${show(fast)} là <b>null</b>. Có điểm cuối nghĩa là <b>không có vòng</b>.`, `After node ${show(fast)} comes <b>null</b>. A road with an end has <b>no cycle</b>.`], { slow, fast, end: true, lines: [1, 6] });
    if (met !== loop) throw new Error("recorded run differs from the input");

    const last = { slow, fast, met, end: !met };
    push(3, ["Xong", "Done"], [`Đáp án là <b>${met}</b>, sau ${rounds} lượt.`, `The answer is <b>${met}</b>, after ${rounds} round${rounds === 1 ? "" : "s"}.`], last);
    push(3, ["Có khi nào nhanh nhảy qua mất chậm?", "Could fast jump over slow?"], ["Không. Khi cả hai đã ở trong vòng, mỗi lượt khoảng cách <b>giảm đúng 1</b>: …, 2, 1, 0. Chắc chắn sẽ chạm nhau.", "No. Once both are on the loop, the gap <b>shrinks by exactly 1</b> each round: …, 2, 1, 0. They must meet."], last);
    push(3, ["Chi phí", "Cost"], ["Chậm chưa đi hết một vòng thì đã bị bắt kịp: thời gian <b>O(n)</b>. Chỉ hai con trỏ: bộ nhớ <b>O(1)</b>.", "Slow is caught before it finishes one lap: <b>O(n)</b> time. Just two pointers: <b>O(1)</b> memory."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai con trỏ <b>khác tốc độ</b> phát hiện được vòng lặp mà không cần nhớ đường đã đi. Cách này gọi là rùa và thỏ (Floyd).", "Two pointers at <b>different speeds</b> detect a loop without remembering the way. This is the tortoise and hare (Floyd)."], last);
    return { vals, pos, answer: met, steps };
  },

  draw(st, g, { vals, pos }) {
    const { W } = g, n = vals.length, slots = pos < 0 ? n + 1 : n, pitch = Math.min(94, (W - 24) / Math.max(1, slots)), c = Math.min(50, pitch * .66), y = 150, X = (k) => W / 2 + (k - (slots - 1) / 2) * pitch;
    if (pos < 0) g.text("null", X(n), y, "null", { size: Math.min(16, pitch * .36) });
    vals.forEach((v, k) => {
      const ring = pos >= 0 && k >= pos && st.ring, both = st.met && k === st.slow, s = st.slow === k, f = st.fast === k;
      g.box("v" + k, X(k), y, c, c, { t: String(v).replace("-", "−"), size: c * .44, r: c / 2, c: both ? "g2" : f ? "red" : s ? "g0" : ring ? "g1" : st.seen ? "g3" : "line", fill: both || f || s || ring || st.seen ? "tint" : "pane", on: both || s || f, pop: both });
      if (k < n - 1 || pos < 0) g.line("e" + k, X(k) + c / 2 + 2, y, X(k + 1) - (k === n - 1 ? Math.min(20, pitch * .4) : c / 2 + 4), y, { arrow: true, c: ring ? "g1" : "soft", w: ring ? 3 : 2 });
    });
    const deep = pos < 0 ? 0 : Math.min(46, 20 + (n - 1 - pos) * 7), a = X(n - 1), b = X(pos);
    if (pos === n - 1) {
      g.line("back1", a + 8, y + c / 2 + 2, a, y + c / 2 + 34, { bend: -8, c: st.ring ? "g1" : "soft", w: st.ring ? 3 : 2 });
      g.line("back2", a, y + c / 2 + 34, a - 8, y + c / 2 + 4, { bend: -8, arrow: true, c: st.ring ? "g1" : "soft", w: st.ring ? 3 : 2 });
    } else if (pos >= 0) g.line("back", a, y + c / 2 + 3, b, y + c / 2 + 5, { bend: deep, arrow: true, c: st.ring ? "g1" : "soft", w: st.ring ? 3 : 2 });

    if (st.slow !== undefined) {
      const w = 58, at = (k) => Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, X(k)));
      const pill = (key, k, yy, words, col) => { g.line(key + "l", X(k), yy + 15, X(k), y - c / 2 - 4, { c: col, w: 2 }); g.box(key, at(k), yy, w, 30, { t: words, size: 15, r: 15, c: col, fill: "tint", on: true, bold: true, layer: 2 }); };
      pill("fast", st.fast, 34, ["nhanh", "fast"], st.met ? "g2" : "red");
      pill("slow", st.slow, 78, ["chậm", "slow"], st.met ? "g2" : "g0");
    }
    if (st.seen) g.text("seen", W / 2, 78, [`phải nhớ ${n} nút`, `${n} node${n === 1 ? "" : "s"} to remember`], { c: "g3", bold: true });
    g.text("floor", 0, y + c / 2 + 56, "");
  },
};
