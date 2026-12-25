const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 83, Remove Duplicates from Sorted List. When the next node repeats the value, the arrow jumps over it; otherwise the pointer moves on. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a linked list visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 2, 3, 3, 3]] },
    same: { name: ["Tất cả giống nhau", "All the same"], input: [[4, 4, 4, 4]] },
    clean: { name: ["Không có trùng", "No duplicates"], input: [[1, 2, 5]] },
  },
  random() {
    let v = Math.floor(Math.random() * 6) - 2;
    return [Array.from({ length: 3 + Math.floor(Math.random() * 5) }, () => v += Math.random() < .5 ? 0 : 1 + Math.floor(Math.random() * 3))];
  },
  code: [
    "node = head",
    "while node and node.next:",
    "    if node.next.val == node.val:",
    "        node.next = node.next.next",
    "    else:",
    "        node = node.next",
    "return head",
  ],

  record([list]) {
    // cut: positions of the nodes that were unlinked.
    const n = list.length, cut = [], steps = [], show = (v) => String(v).replace("-", "−"), row = (a) => a.length ? a.map(show).join(" → ") : "null";
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cut: [...cut], ...extra });
    const goal = [...new Set(list)], extraCount = n - goal.length;

    push(0, ["Mỗi giá trị chỉ giữ một nút", "Keep one node per value"], [`Danh sách <b>đã sắp xếp</b>: ${row(list)}. Hãy bỏ các nút lặp lại.`, `The list is <b>sorted</b>: ${row(list)}. Remove the repeated nodes.`]);
    push(0, ["Kết quả mong muốn", "What we want"], extraCount ? [`<b>${row(goal)}</b>. Bỏ đi ${extraCount} nút.`, `<b>${row(goal)}</b>. ${extraCount} node${extraCount === 1 ? " goes" : "s go"} away.`] : [`<b>${row(goal)}</b>. Không có gì phải bỏ.`, `<b>${row(goal)}</b>. Nothing has to go.`]);
    push(1, ["Ghi nhớ các số đã gặp?", "Remember every value seen?"], ["Một tập hợp làm được việc này, nhưng tốn <b>O(n) bộ nhớ</b>.", "A set would do it, but takes <b>O(n) memory</b>."]);
    push(1, ["Số trùng luôn đứng cạnh nhau", "Equal values stand side by side"], ["Vì đã sắp xếp, chỉ cần so mỗi nút với <b>nút ngay sau nó</b>.", "Because the list is sorted, comparing each node with <b>the very next one</b> is enough."], { groups: true });

    push(2, ["Đứng ở nút đầu", "Stand on the first node"], n ? ["Nút đầu luôn được giữ, nên <b>head không bao giờ đổi</b>.", "The first node is always kept, so <b>head never changes</b>."] : ["Danh sách rỗng, không có gì để làm.", "The list is empty, so there is nothing to do."], { at: n ? 0 : undefined, lines: [0] });
    let at = 0, nxt = 1;
    while (nxt < n) {
      const a = list[at], b = list[nxt];
      if (a === b) {
        cut.push(nxt);
        const far = nxt + 1 < n ? show(list[nxt + 1]) : "null";
        push(2, [`Sau ${show(a)} lại là ${show(b)}: trùng`, `After ${show(a)} comes ${show(b)} again`], [`Nối mũi tên <b>vượt qua</b> nó, tới ${far}. <b>Đứng yên</b>, vì nút kế tiếp có thể vẫn trùng.`, `Point the arrow <b>past it</b>, to ${far}. <b>Stay put</b>: the next one may be a copy too.`], { at, gone: nxt, lines: [1, 2, 3] });
      } else {
        push(2, [`Sau ${show(a)} là ${show(b)}: khác`, `After ${show(a)} comes ${show(b)}: different`], [`Đã xong với ${show(a)}. <b>Tiến tới ${show(b)}</b>.`, `We are done with ${show(a)}. <b>Move on to ${show(b)}</b>.`], { at: nxt, lines: [1, 2, 4, 5] });
        at = nxt;
      }
      nxt++;
    }
    if (n) push(2, ["Không còn nút nào phía sau", "No node comes after"], ["node.next là null, nên vòng lặp <b>dừng</b>.", "node.next is null, so the loop <b>stops</b>."], { at, lines: [1] });
    const answer = list.filter((_, k) => !cut.includes(k));
    if (answer.join() !== goal.join()) throw new Error("recorded run differs from using a set");

    const end = { end: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${row(answer)}</b>.`, `Return <b>${row(answer)}</b>.`], { ...end, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bước bỏ một nút hoặc tiến một nút: thời gian <b>O(n)</b>. Một con trỏ: bộ nhớ <b>O(1)</b>.", "Every step removes a node or moves past one: <b>O(n)</b> time. One pointer: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Xóa nút trong danh sách liên kết nghĩa là <b>nối nút trước vượt qua nó</b>. Vừa xóa xong thì <b>đừng tiến vội</b>.", "Deleting from a linked list means <b>linking the previous node past it</b>. Right after deleting, <b>do not move yet</b>."], end);
    return { list, answer, steps };
  },

  draw(st, g, { list }) {
    const { W } = g, n = list.length, wide = n + 1, pitch = Math.min(96, (W - 6) / Math.max(4, wide)), c = Math.min(56, pitch * .7), y = 86, X = (k) => W / 2 + (k - (wide - 1) / 2) * pitch, drop = 70;
    const keep = list.map((_, k) => k).filter((k) => !st.cut.includes(k));
    list.forEach((v, k) => {
      const gone = st.cut.includes(k), now = st.at === k, group = st.groups && (list[k - 1] === v || list[k + 1] === v);
      g.box("n" + k, X(k), y + (gone ? drop : 0), c, c, { t: String(v).replace("-", "−"), size: c * .44, r: c / 2, c: gone ? "red" : group ? "g1" : now ? "g0" : st.end ? "g2" : "line", fill: gone ? "none" : group || now || st.end ? "tint" : "pane", dash: gone, on: now || st.gone === k, dim: gone && st.gone !== k && .45 });
    });
    keep.forEach((k, i) => {
      const to = keep[i + 1] ?? n, skip = to - k > 1, last = to === n;
      g.line("a" + k, X(k) + c / 2 + 1, y, X(to) - (last ? pitch * .26 : c / 2) - 3, y, { arrow: true, c: skip && st.at === k ? "red" : skip ? "g2" : "soft", w: skip ? 3 : 2 });
    });
    g.text("null", X(n), y, n ? "null" : ["danh sách rỗng", "empty list"], { size: n ? Math.min(16, pitch * .3) : 18 });
    if (st.at !== undefined) g.tag("node", X(st.at), y - c / 2 - 6, y - c / 2 - 40, "node", "g0");
    g.text("floor", 0, y + drop + c / 2 + 8, "");
  },
};
