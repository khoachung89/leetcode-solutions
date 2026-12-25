const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 232, Implement Queue using Stacks. New items land in the inbox, and pouring it into the empty outbox turns their order around. Viewers play, pause, step or scrub, switch language, change speed and try random calls. It reads like a two stack queue visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["MyQueue", "push", "push", "peek", "push", "pop", "pop", "empty"], [[], [1], [2], [], [3], [], [], []]] },
    pour: { name: ["Đổ một lần, lấy nhiều lần", "Pour once, take many"], input: [["MyQueue", "push", "push", "push", "pop", "pop", "pop", "empty"], [[], [4], [5], [6], [], [], [], []]] },
    one: { name: ["Chỉ một phần tử", "Just one item"], input: [["MyQueue", "empty", "push", "peek", "pop", "empty"], [[], [], [7], [], [], []]] },
  },
  random() {
    const ops = ["MyQueue"], args = [[]];
    let size = 0;
    for (let k = 0; k < 7; k++) {
      const op = size && Math.random() < .5 || size > 3 ? ["pop", "peek", "empty"][Math.floor(Math.random() * 3)] : "push";
      size += op === "push" ? 1 : op === "pop" ? -1 : 0;
      ops.push(op);
      args.push(op === "push" ? [1 + Math.floor(Math.random() * 9)] : []);
    }
    return [ops, args];
  },
  code: [
    "def push(self, x):",
    "    self.inbox.append(x)",
    "def _shift(self):",
    "    if not self.outbox:",
    "        while self.inbox:",
    "            self.outbox.append(self.inbox.pop())",
    "def pop(self):",
    "    self._shift(); return self.outbox.pop()",
    "def peek(self):",
    "    self._shift(); return self.outbox[-1]",
    "def empty(self):",
    "    return not self.inbox and not self.outbox",
  ],

  record([ops, args]) {
    // The last element of each list is the top of that stack.
    const steps = [], inbox = [], outbox = [], out = [], plain = [], check = [];
    let id = 0, tall = 3;
    ops.forEach((op, k) => { if (op === "push") check.push(args[k][0]); plain.push(op === "push" || k === 0 ? null : op === "pop" ? check.shift() : op === "peek" ? check[0] : !check.length); tall = Math.max(tall, check.length); });
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, inbox: inbox.map((x) => ({ ...x })), outbox: outbox.map((x) => ({ ...x })), out: out.length, ...extra }), demo = (vs) => vs.map((v) => ({ v, id: "d" + v }));

    push(0, ["Làm hàng đợi bằng hai ngăn xếp", "Build a queue out of two stacks"], ["Hàng đợi: <b>vào trước, ra trước</b>. Ngăn xếp chỉ cho thêm và lấy ở <b>trên cùng</b>.", "A queue is <b>first in, first out</b>. A stack only lets us add and take <b>at the top</b>."]);
    push(0, ["Các lệnh sẽ chạy", "The calls to run"], ["Mỗi lệnh phải trả lời <b>đúng như một hàng đợi thật</b>. Các câu trả lời hiện ở hàng dưới.", "Every call has to answer <b>just like a real queue</b>. The answers show up in the row below."], { goal: true });
    push(1, ["Số cũ nhất nằm dưới đáy", "The oldest is at the bottom"], ["Thêm 1, 2, 3 vào ngăn xếp thì <b>1</b> bị chôn dưới cùng, mà hàng đợi lại cần nó ra trước.", "Push 1, 2, 3 and <b>1</b> is buried at the bottom, yet a queue has to give it first."], { inbox: demo([1, 2, 3]), buried: true });
    push(1, ["Đổ sang ngăn kia là đảo thứ tự", "Pouring turns the order around"], ["Lấy từng số từ trên xuống rồi chồng sang ngăn thứ hai: <b>1 lên trên cùng</b>.", "Take the items off one by one and stack them on the other side: <b>1 comes out on top</b>."], { outbox: demo([3, 2, 1]), ready: true });
    push(1, ["Chỉ đổ khi ngăn ra đã trống", "Pour only when the outbox is empty"], ["Nếu đổ thêm lên trên thì số mới sẽ <b>chặn mất</b> số cũ. Đợi trống rồi mới đổ.", "Pouring on top of what is left would let new items <b>block</b> old ones. Wait until it is empty."], { outbox: demo([3, 2, 1]), ready: true });

    ops.forEach((op, k) => {
      if (!k) { out.push(null); push(2, ["Hai ngăn đều rỗng", "Both stacks are empty"], ["Bên trái để <b>nhận vào</b>, bên phải để <b>lấy ra</b>.", "The left one <b>takes in</b>, the right one <b>gives out</b>."], { op: 0, lines: [] }); return; }
      if (op === "push") {
        const x = args[k][0];
        inbox.push({ v: x, id: id++ });
        out.push(null);
        push(2, [`push(${x})`, `push(${x})`], ["Đặt lên ngăn vào. <b>Không làm gì thêm.</b>", "Put it on the inbox. <b>Nothing else.</b>"], { op: k, hot: inbox[inbox.length - 1].id, lines: [0, 1] });
        return;
      }
      if (op !== "empty" && !outbox.length) {
        const count = inbox.length;
        for (let t = 0; t < count; t++) {
          const y = inbox.pop();
          outbox.push(y);
          push(2, [`${op}(): đổ ${y.v} sang`, `${op}(): pour ${y.v} across`], t + 1 < count ? ["Ngăn ra đang trống nên phải đổ hết sang.", "The outbox was empty, so everything is poured across."] : [`Đổ xong. Số cũ nhất, <b>${y.v}</b>, nằm trên cùng.`, `All poured. The oldest, <b>${y.v}</b>, is on top.`], { op: k, hot: y.id, lines: [2, 3, 4, 5] });
        }
      }
      const top = outbox[outbox.length - 1], res = op === "empty" ? !inbox.length && !outbox.length : top.v;
      out.push(res);
      if (op === "pop") outbox.pop();
      push(2, [`${op}() trả về ${res}`, `${op}() returns ${res}`], op === "pop" ? ["Lấy số <b>trên cùng của ngăn ra</b>.", "Take <b>the top of the outbox</b>."] : op === "peek" ? ["Nhìn số <b>trên cùng của ngăn ra</b>, không lấy.", "Look at <b>the top of the outbox</b> without taking it."] : [res ? "Cả hai ngăn <b>đều trống</b>." : "Vẫn còn số ở <b>ít nhất một ngăn</b>.", res ? "Both stacks <b>are empty</b>." : "At least <b>one stack</b> still has items."], { op: k, look: op === "peek" ? top.id : undefined, lines: op === "pop" ? [6, 7] : op === "peek" ? [8, 9] : [10, 11] });
    });
    if (JSON.stringify(out) !== JSON.stringify(plain)) throw new Error("recorded run differs from a real queue");

    push(3, ["Xong", "Done"], ["Mọi lệnh đều trả lời như một hàng đợi thật.", "Every call answered like a real queue."], {});
    push(3, ["Chi phí", "Cost"], ["Một lần đổ có thể tốn O(n), nhưng mỗi số <b>chỉ được đổ một lần</b>. Chia đều ra thì mỗi lệnh tốn <b>O(1)</b>. Bộ nhớ <b>O(n)</b>.", "One pour may cost O(n), but each item is <b>poured only once</b>. Spread out, every call costs <b>O(1)</b>. Memory: <b>O(n)</b>."], {});
    push(3, ["Điều nên nhớ", "What to remember"], ["Đảo ngược hai lần là về thứ tự ban đầu. Và hãy <b>trì hoãn việc nặng</b> tới khi thật sự cần.", "Reversing twice restores the order. And <b>put off heavy work</b> until it is really needed."], {});
    return { ops, args, results: plain, tall, answer: out, steps };
  },

  draw(st, g, { ops, args, results, tall }) {
    const { W } = g, w = Math.min(120, W * .3), h = 38, gap = 44, cx = [W / 2 - Math.min(130, W * .25), W / 2 + Math.min(130, W * .25)], base = 34 + tall * gap, Y = (k) => base - (k + .5) * gap;
    [["in", ["ngăn vào", "inbox"], "g1", st.inbox], ["out", ["ngăn ra", "outbox"], "g2", st.outbox]].forEach(([name, label, col, list], s) => {
      const l = cx[s] - w / 2 - 8, r = cx[s] + w / 2 + 8, t = base - tall * gap - 2;
      g.line(name + "l", l, t, l, base + 4, { c: "soft", w: 3 });
      g.line(name + "b", l, base + 4, r, base + 4, { c: "soft", w: 3 });
      g.line(name + "r", r, base + 4, r, t, { c: "soft", w: 3 });
      g.text(name, cx[s], base + 24, label, { size: 16, c: col, bold: true });
      list.forEach(({ v, id }, k) => {
        const bad = st.buried && !k, on = st.hot === id || st.look === id || bad || st.ready && k === list.length - 1;
        g.box("i" + id, cx[s], Y(k), w, h, { t: String(v), size: Math.min(20, (w - 8) / String(v).length * 1.7), c: bad ? "red" : col, fill: "tint", on, from: st.hot === id && !s ? [cx[0], 10] : undefined });
      });
    });
    const per = Math.min(ops.length, W < 500 ? 4 : 8), ow = Math.min(112, (W - 4) / per), top = base + 72;
    ops.forEach((op, k) => {
      const x = W / 2 + (k % per - (per - 1) / 2) * ow, ry = top + Math.floor(k / per) * 78, known = k < st.out || st.goal, r = results[k], t = op === "push" ? `push ${args[k][0]}` : k ? op : ["tạo", "new"];
      g.box("o" + k, x, ry, ow - 6, 32, { t, size: 16, c: st.op === k ? "red" : "line", on: st.op === k, fill: st.op === k ? "tint" : "pane", dim: st.part === 2 && k > st.op && .5 });
      g.text("r" + k, x, ry + 28, known ? r === null ? "·" : String(r) : "", { size: 16, c: "g2", bold: true });
    });
    g.text("floor", 0, top + (Math.ceil(ops.length / per) - 1) * 78 + 40, "");
  },
};
