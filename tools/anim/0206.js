const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 206, Reverse Linked List. Three pointers walk along the list: remember the rest, turn one arrow around, move on. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a linked list algorithm visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5]] },
    two: { name: ["Hai nút", "Two nodes"], input: [[1, 2]] },
    one: { name: ["Một nút", "One node"], input: [[42]] },
  },
  random() {
    return [Array.from({ length: 3 + Math.floor(Math.random() * 4) }, () => Math.floor(Math.random() * 30) - 5)];
  },
  code: [
    "prev = None",
    "cur = head",
    "while cur is not None:",
    "    nxt = cur.next",
    "    cur.next = prev",
    "    prev, cur = cur, nxt",
    "return prev",
  ],

  record([vals]) {
    // next[k] is the node that node k points to; -1 and n both stand for null, at the left and right end.
    const n = vals.length, next = vals.map((_, k) => k + 1), steps = [], show = (v) => String(v).replace("-", "−");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, next: [...next], ...extra });
    const name = (k) => k < 0 || k >= n ? "null" : show(vals[k]), rows = (a) => a.length ? a.map(show).join(" → ") : "null";

    push(0, ["Đảo ngược danh sách liên kết", "Reverse a linked list"], [`Danh sách có ${n} nút. Mỗi nút chỉ biết <b>nút ngay sau nó</b>, nút cuối trỏ tới null. Hãy làm cho mọi mũi tên quay ngược lại.`, `The list has ${n} node${n === 1 ? "" : "s"}. Each one knows only <b>the node right after it</b>, and the last points to null. Turn every arrow around.`], { head: 0 });
    push(0, ["Kết quả mong muốn", "What we want"], [`Đọc từ đầu mới phải ra <b>${rows([...vals].reverse())}</b>.`, `Read from the new head, it must give <b>${rows([...vals].reverse())}</b>.`], { next: vals.map((_, k) => k - 1), head: n - 1 });

    push(1, ["Chép ra mảng rồi dựng lại?", "Copy to an array and rebuild?"], ["Được, nhưng tốn thêm <b>O(n) bộ nhớ</b>. Các nút đã có sẵn, chỉ cần <b>đổi hướng mũi tên</b>.", "It works, but takes <b>O(n) extra memory</b>. The nodes are already there; only <b>the arrows need to turn</b>."], { head: 0 });
    push(1, ["Quay mũi tên ngay thì sao?", "Just turn the arrow right away?"], n > 1 ? [`Nút ${name(0)} vừa quay đi thì không còn ai trỏ tới ${name(1)} nữa. <b>Cả phần còn lại bị mất</b>, không có đường quay lại.`, `Once node ${name(0)} turns away, nothing points to ${name(1)} any more. <b>The whole rest is lost</b>, with no way back.`] : ["Với danh sách dài hơn, nút vừa quay đi thì không còn ai trỏ tới nút sau nó. <b>Cả phần còn lại bị mất.</b>", "In a longer list, once a node turns away nothing points to the one after it. <b>The whole rest is lost.</b>"], { next: vals.map((_, k) => k ? k + 1 : -1), lost: 1, cur: 0 });
    push(1, ["Nhớ phần còn lại trước đã", "Remember the rest first"], ["Trước khi quay một mũi tên, ghi lại <b>nút kế tiếp</b>. Ba con trỏ là đủ: <b>prev</b>, <b>cur</b>, <b>nxt</b>.", "Before turning an arrow, note <b>the next node</b>. Three pointers are enough: <b>prev</b>, <b>cur</b>, <b>nxt</b>."], { head: 0 });

    let prev = -1, cur = 0;
    push(2, ["Đứng ở đầu danh sách", "Stand at the head"], ["<b>prev</b> là đầu của phần đã đảo, lúc này còn trống. <b>cur</b> là nút sắp xử lý.", "<b>prev</b> is the head of the part already reversed, empty for now. <b>cur</b> is the node to handle."], { prev, cur, lines: [0, 1] });
    while (cur < n) {
      const nxt = next[cur], me = name(cur);
      push(2, [`Nút ${me}: nhớ phần còn lại`, `Node ${me}: remember the rest`], nxt < n ? [`<b>nxt</b> giữ nút ${name(nxt)}, để lát nữa còn đường đi tiếp.`, `<b>nxt</b> holds node ${name(nxt)}, so we can still go on later.`] : ["Phía sau là null: đây là <b>nút cuối cùng</b>.", "Behind it is null: this is <b>the last node</b>."], { prev, cur, nxt, lines: [2, 3] });
      next[cur] = prev;
      push(2, [`Nút ${me}: quay mũi tên`, `Node ${me}: turn the arrow`], prev < 0 ? [`${me} giờ trỏ về null, vì nó sẽ là <b>nút cuối</b> của danh sách mới.`, `${me} now points to null, because it will be <b>the last node</b> of the new list.`] : [`${me} giờ trỏ về <b>${name(prev)}</b>, nút ngay trước nó.`, `${me} now points back to <b>${name(prev)}</b>, the node before it.`], { prev, cur, nxt, turned: cur, lines: [4] });
      prev = cur;
      cur = nxt;
      push(2, ["Cả hai bước tới một nút", "Both step forward"], cur < n ? [`Phần đã đảo bắt đầu từ <b>${name(prev)}</b>. Tiếp theo là nút ${name(cur)}.`, `The reversed part starts at <b>${name(prev)}</b>. Node ${name(cur)} is next.`] : [`<b>cur</b> đã tới null nên dừng. Phần đã đảo bắt đầu từ <b>${name(prev)}</b>.`, `<b>cur</b> has reached null, so we stop. The reversed part starts at <b>${name(prev)}</b>.`], { prev, cur, lines: cur < n ? [5] : [5, 2] });
    }
    const answer = [];
    for (let k = prev; k >= 0; k = next[k]) answer.push(vals[k]);
    if (answer.join() !== [...vals].reverse().join()) throw new Error("recorded run differs from reversing the array");

    push(3, ["Trả về prev", "Return prev"], ["prev đang đứng ở nút cuối cũ, chính là <b>đầu mới</b>. Đừng trả về head: nút đó giờ nằm ở cuối.", "prev stands on the old last node, which is <b>the new head</b>. Do not return head: that node is now at the end."], { head: n - 1, lines: [6] });
    push(3, ["Xong", "Done"], [`Xếp lại cho dễ đọc: <b>${rows(answer)}</b>.`, `Laid out to read left to right: <b>${rows(answer)}</b>.`], { head: n - 1, flip: true });
    push(3, ["Chi phí", "Cost"], ["Mỗi mũi tên quay đúng một lần: thời gian <b>O(n)</b>. Chỉ dùng ba con trỏ: bộ nhớ <b>O(1)</b>.", "Each arrow turns once: <b>O(n)</b> time. Just three pointers: <b>O(1)</b> memory."], { head: n - 1, flip: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Trước khi <b>cắt một liên kết</b>, hãy cất thứ ở phía sau nó. Thứ tự luôn là: nhớ, quay, bước tới.", "Before you <b>cut a link</b>, save what is behind it. The order is always: remember, turn, step forward."], { head: n - 1, flip: true });
    return { vals, answer, steps };
  },

  draw(st, g, { vals }) {
    const { W } = g, n = vals.length, pitch = Math.min(104, (W - 8) / (n + 2)), c = Math.min(56, pitch * .62), y = 92, show = (v) => String(v).replace("-", "−");
    const spot = (k) => W / 2 + (k - (n - 1) / 2) * pitch, X = (k) => spot(st.flip ? n - 1 - k : k);
    const used = (k) => st.next.includes(k) || k === st.prev || k === st.cur || k === st.nxt;
    for (const k of [-1, n]) if (used(k) || !n && k === n) g.text("null" + k, X(k), y, "null", { size: Math.min(16, pitch * .38) });
    vals.forEach((v, k) => {
      const to = st.next[k], back = to < k, lost = st.lost !== undefined && k >= st.lost, hot = k === st.cur, dir = Math.sign(X(to) - X(k)), end = to < 0 || to >= n;
      const c1 = lost || hot ? "red" : back ? "g2" : "line";
      g.box("v" + k, X(k), y, c, c, { t: show(v), size: Math.min(24, c * .46), c: c1, fill: back && !hot ? "tint" : "pane", on: hot || k === st.head, dim: lost && .45, r: c / 2 });
      g.line("e" + k, X(k) + dir * (c / 2 + 2), y, X(to) - dir * (end ? Math.min(20, pitch * .42) : c / 2 + 4), y, { arrow: true, c: st.turned === k ? "red" : back ? "g2" : "soft", w: st.turned === k ? 4 : 2, dim: lost });
    });
    const up = y - c / 2 - 4, down = y + c / 2 + 4;
    if (st.cur !== undefined) g.tag("cur", X(st.cur), up, up - 36, "cur", "red");
    if (st.prev !== undefined) g.tag("prev", X(st.prev), down, down + 38, "prev", "g2");
    if (st.nxt !== undefined) g.tag("nxt", X(st.nxt), down, down + 38, "nxt", "g1");
    if (st.head !== undefined && n) g.tag("head", X(st.head), down, down + 38, st.head ? ["đầu mới", "new head"] : ["đầu", "head"], "g0");
    if (st.lost !== undefined && n > 1) g.text("lost", (X(1) + X(n - 1)) / 2, down + 30, ["mất!", "lost!"], { c: "red", bold: true, size: 17 });
    g.text("floor", 0, down + 46, "");
  },
};
