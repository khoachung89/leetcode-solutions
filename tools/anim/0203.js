const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 203, Remove Linked List Elements. A dummy node stands in front of the head, so every matching node is unlinked in the same way. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a linked list visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 6, 3, 6, 6], 6] },
    head: { name: ["Phải bỏ cả nút đầu", "The head goes too"], input: [[5, 5, 1, 5, 2], 5] },
    all: { name: ["Bỏ hết", "Remove everything"], input: [[7, 7, 7], 7] },
  },
  random() {
    const val = 1 + Math.floor(Math.random() * 5);
    return [Array.from({ length: 2 + Math.floor(Math.random() * 5) }, () => Math.random() < .4 ? val : 1 + Math.floor(Math.random() * 6)), val];
  },
  code: [
    "dummy = ListNode(0, head)",
    "prev = dummy",
    "while prev.next is not None:",
    "    if prev.next.val == val:",
    "        prev.next = prev.next.next",
    "    else:",
    "        prev = prev.next",
    "return dummy.next",
  ],

  record([list, val]) {
    // Position 0 is the dummy, the nodes are 1..n and n + 1 is null. cut lists the unlinked positions.
    const n = list.length, cut = [], steps = [], show = (v) => String(v).replace("-", "−"), row = (a) => a.length ? a.map(show).join(" → ") : "null", goal = list.filter((v) => v !== val), away = n - goal.length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cut: [...cut], ...extra });

    push(0, [`Bỏ mọi nút có giá trị ${show(val)}`, `Remove every node holding ${show(val)}`], [`Danh sách: ${row(list)}.`, `The list: ${row(list)}.`], { marks: true });
    push(0, ["Kết quả mong muốn", "What we want"], away ? [`<b>${row(goal)}</b>. Bỏ đi ${away} nút.`, `<b>${row(goal)}</b>. ${away} node${away === 1 ? " goes" : "s go"} away.`] : [`<b>${row(goal)}</b>. Không có gì phải bỏ.`, `<b>${row(goal)}</b>. Nothing has to go.`], { marks: true });
    push(1, ["Muốn xóa phải đứng ở nút trước", "To delete, stand on the node before"], ["Xóa một nút là nối nút <b>trước nó</b> vượt qua nó. Vậy <b>nút đầu tiên</b> thì sao? Trước nó không có gì cả.", "Deleting means linking the node <b>before it</b> past it. So what about <b>the first node</b>? Nothing stands before it."], { marks: true });
    push(1, ["Thêm một nút giả ở trước", "Add a dummy node in front"], ["Giờ nút nào cũng có nút đứng trước. <b>Không còn trường hợp đặc biệt</b> cho nút đầu.", "Now every node has one before it. <b>No special case</b> for the head."], { dummy: true, marks: true });

    push(2, ["prev đứng ở nút giả", "prev stands on the dummy"], ["Ta luôn nhìn vào nút <b>ngay sau prev</b>.", "We always look at the node <b>right after prev</b>."], { dummy: true, at: 0, lines: [0, 1] });
    let at = 0;
    for (let k = 1; k <= n; k++) {
      const v = list[k - 1];
      if (v === val) {
        cut.push(k);
        push(2, [`Sau prev là ${show(v)}: bỏ`, `After prev comes ${show(v)}: remove`], [`Nối prev vượt qua nó, tới <b>${k < n ? show(list[k]) : "null"}</b>. prev <b>đứng yên</b>, vì nút mới phía sau có thể cũng phải bỏ.`, `Link prev past it, to <b>${k < n ? show(list[k]) : "null"}</b>. prev <b>stays put</b>: the new next node may have to go too.`], { dummy: true, at, gone: k, lines: [2, 3, 4] });
      } else {
        at = k;
        push(2, [`Sau prev là ${show(v)}: giữ`, `After prev comes ${show(v)}: keep`], ["Nó khác giá trị cần bỏ. prev <b>tiến tới nó</b>.", "It is not the value to remove. prev <b>moves on to it</b>."], { dummy: true, at, lines: [2, 3, 5, 6] });
      }
    }
    push(2, ["Sau prev là null", "After prev comes null"], ["Hết danh sách, vòng lặp <b>dừng</b>.", "The list is over, so the loop <b>stops</b>."], { dummy: true, at, lines: [2] });
    const answer = list.filter((_, k) => !cut.includes(k + 1));
    if (answer.join() !== goal.join()) throw new Error("recorded run differs from filtering");

    const end = { dummy: true, end: true };
    push(3, ["Xong", "Done"], [`Trả về nút sau nút giả: <b>${row(answer)}</b>.`, `Return what follows the dummy: <b>${row(answer)}</b>.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút xét một lần: thời gian <b>O(n)</b>. Một nút giả và một con trỏ: bộ nhớ <b>O(1)</b>.", "Each node is looked at once: <b>O(n)</b> time. One dummy and one pointer: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi <b>nút đầu có thể thay đổi</b>, hãy đặt một nút giả phía trước rồi trả về dummy.next.", "Whenever <b>the head may change</b>, put a dummy in front and return dummy.next."], end);
    return { list, val, answer, steps };
  },

  draw(st, g, { list, val }) {
    const { W } = g, n = list.length, wide = n + 2, pitch = Math.min(92, (W - 6) / Math.max(4, wide)), c = Math.min(54, pitch * .7), y = 88, drop = 70, X = (k) => W / 2 + (k - (wide - 1) / 2) * pitch;
    const keep = Array.from({ length: n + 1 }, (_, k) => k).filter((k) => !st.cut.includes(k) && (k || st.dummy)), size = (v) => Math.min(c * .44, (c - 6) / String(v).length * 1.7);
    if (st.dummy) g.box("n0", X(0), y, c, c, { t: "0", size: c * .44, r: c / 2, c: st.at === 0 ? "g0" : "line", dash: true, fill: st.at === 0 ? "tint" : "none", ink: "soft", on: st.at === 0, dim: st.end && .4 });
    list.forEach((v, i) => {
      const k = i + 1, gone = st.cut.includes(k), now = st.at === k, bad = v === val && !gone && !st.end, kept = st.end || st.at !== undefined && k <= st.at;
      g.box("n" + k, X(k), y + (gone ? drop : 0), c, c, { t: String(v).replace("-", "−"), size: size(v), r: c / 2, c: gone || bad ? "red" : now ? "g0" : kept ? "g2" : "line", fill: gone ? "none" : now || kept || bad && st.marks ? "tint" : "pane", dash: gone, on: now || st.gone === k, dim: gone && st.gone !== k && .45 });
    });
    keep.forEach((k, i) => {
      const to = keep[i + 1] ?? n + 1, skip = to - k > 1, last = to === n + 1;
      g.line("a" + k, X(k) + c / 2 + 1, y, X(to) - (last ? pitch * .26 : c / 2) - 3, y, { arrow: true, c: skip && st.at === k ? "red" : skip ? "g2" : "soft", w: skip ? 3 : 2, dim: st.end && !k && .4 });
    });
    g.text("null", X(n + 1), y, "null", { size: Math.min(16, pitch * .3) });
    if (st.at !== undefined) g.tag("prev", X(st.at), y - c / 2 - 6, y - c / 2 - 40, "prev", "g0");
    g.text("floor", 0, y + drop + c / 2 + 8, "");
  },
};
