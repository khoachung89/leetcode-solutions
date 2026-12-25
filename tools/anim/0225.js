const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 225, Implement Stack using Queues. After every push the older items are sent round to the back of one queue, so the newest is always in front. Viewers play, pause, step or scrub, switch language, change speed and try random calls. It reads like a queue and stack visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["MyStack", "push", "push", "push", "top", "pop", "empty"], [[], [1], [2], [3], [], [], []]] },
    mix: { name: ["Xen kẽ thêm và lấy", "Pushes and pops mixed"], input: [["MyStack", "push", "push", "pop", "push", "pop", "pop", "empty"], [[], [5], [8], [], [6], [], [], []]] },
    one: { name: ["Chỉ một phần tử", "Just one item"], input: [["MyStack", "empty", "push", "top", "pop", "empty"], [[], [], [7], [], [], []]] },
  },
  random() {
    const ops = ["MyStack"], args = [[]];
    let size = 0;
    for (let k = 0; k < 7; k++) {
      const op = size && Math.random() < .5 || size > 3 ? ["pop", "top", "empty"][Math.floor(Math.random() * 3)] : "push";
      size += op === "push" ? 1 : op === "pop" ? -1 : 0;
      ops.push(op);
      args.push(op === "push" ? [1 + Math.floor(Math.random() * 9)] : []);
    }
    return [ops, args];
  },
  code: [
    "def push(self, x):",
    "    self.q.append(x)",
    "    for _ in range(len(self.q) - 1):",
    "        self.q.append(self.q.popleft())",
    "def pop(self):",
    "    return self.q.popleft()",
    "def top(self):",
    "    return self.q[0]",
    "def empty(self):",
    "    return not self.q",
  ],

  record([ops, args]) {
    // q[0] is the front of the queue. Each item keeps its id so it can be seen moving.
    const steps = [], q = [], out = [], plain = [], check = [];
    let id = 0, wide = 0, size = 0;
    ops.forEach((op, k) => { if (op === "push") check.push(args[k][0]); plain.push(op === "push" || k === 0 ? null : op === "pop" ? check.pop() : op === "top" ? check[check.length - 1] : !check.length); size = check.length; wide = Math.max(wide, size); });
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, q: q.map((x) => ({ ...x })), out: out.length, ...extra }), say = (v) => v === null ? "—" : String(v);

    push(0, ["Làm ngăn xếp bằng hàng đợi", "Build a stack out of a queue"], ["Ngăn xếp: <b>vào sau, ra trước</b>. Hàng đợi: <b>vào trước, ra trước</b>. Chỉ được thêm vào cuối và lấy ra ở đầu hàng.", "A stack is <b>last in, first out</b>. A queue is <b>first in, first out</b>. We may only add at the back and take from the front."], { demo: [1, 2, 3] });
    push(0, ["Các lệnh sẽ chạy", "The calls to run"], ["Mỗi lệnh phải trả lời <b>đúng như một ngăn xếp thật</b>. Các câu trả lời hiện ở hàng dưới.", "Every call has to answer <b>just like a real stack</b>. The answers show up in the row below."], { goal: true });
    push(1, ["Số mới nằm ở sai đầu", "The newest is at the wrong end"], ["Thêm 1, 2, 3 vào hàng đợi thì <b>1</b> ra trước. Nhưng ngăn xếp cần <b>3</b> ra trước.", "Add 1, 2, 3 to a queue and <b>1</b> leaves first. But a stack has to give <b>3</b> first."], { demo: [1, 2, 3], wrong: true });
    push(1, ["Xoay vòng ngay sau khi thêm", "Turn the queue after each push"], ["Lấy từng số cũ ở đầu và cho xuống <b>cuối hàng</b>. Số mới sẽ được đẩy lên <b>đầu hàng</b>.", "Take each older item from the front and send it to <b>the back</b>. The new one ends up <b>in front</b>."], { demo: [3, 1, 2], right: true });

    ops.forEach((op, k) => {
      if (!k) { out.push(null); push(2, ["Tạo hàng đợi rỗng", "Start with an empty queue"], ["Đầu hàng luôn ở <b>bên trái</b>.", "The front is always on <b>the left</b>."], { op: 0, lines: [] }); return; }
      if (op === "push") {
        const x = args[k][0], turns = q.length;
        q.push({ v: x, id: id++, fresh: true });
        push(2, [`push(${x}): thêm vào cuối`, `push(${x}): add at the back`], turns ? [`Phía trước còn <b>${turns}</b> số cũ. Phải đưa chúng ra sau.`, `<b>${turns}</b> older item${turns === 1 ? " is" : "s are"} in front. They have to go behind it.`] : ["Hàng chỉ có nó, <b>không cần xoay</b>.", "It is alone, so <b>no turning</b> is needed."], { op: k, hot: [q.length - 1], lines: turns ? [0, 1] : [0, 1, 2] });
        for (let t = 0; t < turns; t++) {
          const y = q.shift();
          q.push(y);
          push(2, [`Đưa ${y.v} xuống cuối`, `Send ${y.v} to the back`], t + 1 < turns ? [`Còn ${turns - t - 1} số cũ nữa.`, `${turns - t - 1} more to go.`] : [`Giờ <b>${x}</b> đã ở đầu hàng: đúng là đỉnh ngăn xếp.`, `Now <b>${x}</b> is in front: exactly the top of the stack.`], { op: k, moved: y.id, lines: [2, 3] });
        }
        out.push(null);
        steps[steps.length - 1].out = out.length;
        return;
      }
      const res = op === "pop" ? q[0].v : op === "top" ? q[0].v : !q.length;
      out.push(res);
      if (op === "pop") {
        const gone = q.shift();
        push(2, [`pop() trả về ${res}`, `pop() returns ${res}`], ["Chỉ cần <b>lấy ở đầu hàng</b>.", "Just <b>take from the front</b>."], { op: k, gone, lines: [4, 5] });
      } else push(2, [`${op}() trả về ${say(res)}`, `${op}() returns ${say(res)}`], op === "top" ? ["Nhìn vào <b>đầu hàng</b>, không lấy ra.", "Look at <b>the front</b> without taking it."] : [res ? "Hàng đợi <b>không còn gì</b>." : "Hàng đợi <b>vẫn còn số</b>.", res ? "The queue <b>holds nothing</b>." : "The queue <b>still has items</b>."], { op: k, hot: op === "top" ? [0] : [], lines: op === "top" ? [6, 7] : [8, 9] });
    });
    if (JSON.stringify(out) !== JSON.stringify(plain)) throw new Error("recorded run differs from a real stack");

    push(3, ["Xong", "Done"], ["Mọi lệnh đều trả lời như một ngăn xếp thật.", "Every call answered like a real stack."], {});
    push(3, ["Chi phí", "Cost"], ["push phải xoay cả hàng: <b>O(n)</b>. pop, top và empty: <b>O(1)</b>. Bộ nhớ <b>O(n)</b>.", "push turns the whole queue: <b>O(n)</b>. pop, top and empty: <b>O(1)</b>. Memory: <b>O(n)</b>."], {});
    push(3, ["Điều nên nhớ", "What to remember"], ["Có thể trả công <b>lúc thêm vào</b> để lúc lấy ra thật nhanh. Bài hàng đợi bằng hai ngăn xếp (232) thì làm ngược lại.", "You can pay <b>when adding</b> so that taking is fast. A queue from two stacks (232) does it the other way round."], {});
    return { ops, args, results: plain, wide: Math.max(3, wide), answer: out, steps };
  },

  draw(st, g, { ops, args, results, wide }) {
    const { W } = g, pitch = Math.min(78, (W - 60) / wide), c = Math.min(56, pitch - 6), y = 68, X = (k) => W / 2 + (k - (wide - 1) / 2) * pitch, items = st.demo ? st.demo.map((v) => ({ v, id: "d" + v })) : st.q;
    g.box("pipe", W / 2, y, wide * pitch + 12, c + 18, { layer: 0, fill: "none", dash: true, r: 12, c: "g0" });
    g.text("front", X(0), y - c / 2 - 24, ["đầu hàng", "front"], { size: 15, c: "g0", bold: true });
    if (wide > 2 || W > 500) g.text("back", X(wide - 1), y - c / 2 - 24, ["cuối", "back"], { size: 15, c: "soft" });
    items.forEach(({ v, id }, k) => {
      const hot = st.hot?.includes(k), moved = st.moved === id, col = st.wrong && !k ? "red" : st.right && !k || k === 0 && !st.demo ? "g2" : moved ? "g1" : "g0";
      g.box("q" + id, X(k), y, c, c, { t: String(v), size: Math.min(c * .46, (c - 6) / String(v).length * 1.7), c: hot && k ? "red" : col, fill: "tint", on: hot || moved || st.demo && !k && (st.wrong || st.right), pop: hot || moved, from: hot && id === items[items.length - 1].id ? [X(wide - 1) + pitch * .4, y] : undefined });
    });
    if (!items.length) g.text("none", W / 2, y, ["rỗng", "empty"], { size: 16 });
    if (st.moved !== undefined) g.line("turn", X(0), y + c / 2 + 16, X(items.length - 1), y + c / 2 + 16, { bend: -16, arrow: true, c: "g1", w: 3 });
    // The calls, with the answers they gave so far, over two rows on a phone.
    const per = Math.min(ops.length, W < 500 ? 4 : 8), w = Math.min(112, (W - 4) / per), top = y + c / 2 + 78;
    ops.forEach((op, k) => {
      const x = W / 2 + (k % per - (per - 1) / 2) * w, ry = top + Math.floor(k / per) * 78, known = k < st.out || st.goal, r = results[k], t = op === "push" ? `push ${args[k][0]}` : k ? op : ["tạo", "new"];
      g.box("o" + k, x, ry, w - 6, 32, { t, size: 16, c: st.op === k ? "red" : "line", on: st.op === k, fill: st.op === k ? "tint" : "pane", dim: st.part === 2 && k > st.op && .5 });
      g.text("r" + k, x, ry + 28, known ? r === null ? "·" : String(r) : "", { size: 16, c: "g2", bold: true });
    });
    g.text("floor", 0, top + (Math.ceil(ops.length / per) - 1) * 78 + 40, "");
  },
};
