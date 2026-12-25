const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 160, Intersection of Two Linked Lists. Each pointer walks its own list and then the other one, so both cover the same distance and meet at the shared node. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a two pointer linked list visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, [4, 1, 8, 4], [5, 6, 1, 8, 4], 2, 3] },
    none: { name: ["Không giao nhau", "They never meet"], input: [0, [2, 6, 4], [1, 5], 3, 2] },
    head: { name: ["Một danh sách nằm trong", "One inside the other"], input: [3, [1, 2, 3], [3], 2, 0] },
  },
  random() {
    const list = (k) => Array.from({ length: k }, () => 1 + Math.floor(Math.random() * 9)), a = Math.floor(Math.random() * 4), b = Math.floor(Math.random() * 4), meet = Math.random() < .75;
    if (!meet) return [0, list(a + 1), list(b + 1), a + 1, b + 1];
    const tail = list(1 + Math.floor(Math.random() * 3));
    return [tail[0], [...list(a), ...tail], [...list(b), ...tail], a, b];
  },
  code: [
    "a, b = headA, headB",
    "while a is not b:",
    "    a = a.next if a is not None else headB",
    "    b = b.next if b is not None else headA",
    "return a",
  ],

  record([, A, B, skipA, skipB]) {
    // Nodes: "a0".. only in A, "b0".. only in B, "s0".. shared. A route ends in "null".
    const steps = [], nodes = {}, tail = A.slice(skipA).map((v, k) => { nodes["s" + k] = v; return "s" + k; });
    const RA = [...A.slice(0, skipA).map((v, k) => { nodes["a" + k] = v; return "a" + k; }), ...tail, "null"], RB = [...B.slice(0, skipB).map((v, k) => { nodes["b" + k] = v; return "b" + k; }), ...tail, "null"];
    const show = (k) => k === "null" ? "null" : String(nodes[k]).replace("-", "−"), plain = tail.length ? "s0" : "null", push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const m = A.length, n = B.length;

    push(0, ["Hai danh sách nhập vào nhau ở đâu?", "Where do the two lists join?"], ["Hai danh sách có thể <b>dùng chung</b> một đoạn cuối. Tìm nút đầu tiên của đoạn chung đó.", "The two lists may <b>share</b> the same nodes at the end. Find the first shared node."]);
    push(0, tail.length ? [`Ở đây là nút ${show("s0")}`, `Here it is node ${show("s0")}`] : ["Ở đây không có", "Here there is none"], tail.length ? [`Từ nút <b>${show("s0")}</b> trở đi, cả hai đi chung một đường.`, `From node <b>${show("s0")}</b> on, both follow the same path.`] : ["Hai danh sách tách rời hoàn toàn, nên trả về <b>null</b>.", "The lists are fully separate, so return <b>null</b>."], { goal: true });
    push(1, ["So giá trị là đủ?", "Is comparing values enough?"], ["Không. Hai nút khác nhau có thể <b>cùng giá trị</b>. Phải là <b>đúng cùng một nút</b>.", "No. Two different nodes can hold <b>the same value</b>. It has to be <b>the very same node</b>."]);
    push(1, m === n ? ["Đi cùng lúc thì sao?", "What about walking together?"] : ["Đi cùng lúc thì lệch nhịp", "Walking together falls out of step"], m === n ? ["Ở đây hai danh sách dài bằng nhau nên gặp nhau ngay. Nhưng nếu dài khác nhau thì sẽ <b>lệch nhịp</b>.", "Here both lists are equally long, so they meet right away. With different lengths they would be <b>out of step</b>."] : [`Một bên dài ${m}, bên kia dài ${n}. Con trỏ ở danh sách ngắn sẽ <b>chạy qua trước</b>.`, `One has ${m} node${m === 1 ? "" : "s"}, the other ${n}. The pointer on the shorter list <b>gets there first</b>.`], { a: "0", start: true });
    push(1, ["Đổi đường cho nhau", "Swap routes"], [`Đi hết đường mình thì <b>sang đi đường kia</b>. Cả hai cùng đi ${m} + ${n} nút, nên <b>về tới đoạn chung cùng lúc</b>.`, `At the end of its own list, each pointer <b>moves to the other one</b>. Both cover ${m} + ${n} nodes, so they <b>reach the shared part together</b>.`], { swap: true });

    let i = 0, j = 0, onA = true, onB = true;
    const at = () => ({ a: (onA ? RA : RB)[i], b: (onB ? RB : RA)[j] });
    push(2, ["Mỗi con trỏ ở đầu danh sách mình", "Each pointer at its own head"], at().a === at().b ? ["Hai con trỏ <b>đã cùng một nút</b>.", "The two pointers are <b>already on the same node</b>."] : ["Cả hai cùng bước, mỗi lượt một nút.", "Both move at the same time, one node per turn."], { ...at(), lines: [0] });
    while (at().a !== at().b) {
      const was = at(), jumpA = was.a === "null", jumpB = was.b === "null";
      if (jumpA) { onA = !onA; i = 0; } else i++;
      if (jumpB) { onB = !onB; j = 0; } else j++;
      const now = at(), met = now.a === now.b;
      const title = met ? now.a === "null" ? ["Cả hai cùng tới null", "Both reach null together"] : [`Gặp nhau ở ${show(now.a)}!`, `They meet at ${show(now.a)}!`] : jumpA ? ["a sang đầu danh sách B", "a moves to the head of B"] : jumpB ? ["b sang đầu danh sách A", "b moves to the head of A"] : [`a tới ${show(now.a)}, b tới ${show(now.b)}`, `a to ${show(now.a)}, b to ${show(now.b)}`];
      push(2, title, met ? now.a === "null" ? ["Không có nút chung nào, và vòng lặp vẫn <b>tự dừng</b>.", "There is no shared node, and the loop still <b>stops by itself</b>."] : ["Đây là <b>cùng một nút</b>, không chỉ cùng giá trị.", "This is <b>the same node</b>, not just the same value."] : jumpA || jumpB ? [`Nó đã đi hết đường mình. ${jumpA ? `b tới <b>${show(now.b)}</b>` : `a tới <b>${show(now.a)}</b>`}.`, `It has finished its own list. ${jumpA ? `b goes to <b>${show(now.b)}</b>` : `a goes to <b>${show(now.a)}</b>`}.`] : now.a !== "null" && now.b !== "null" && nodes[now.a] === nodes[now.b] ? ["Cùng giá trị nhưng là <b>hai nút khác nhau</b>. Đi tiếp.", "Same value, but <b>two different nodes</b>. Go on."] : ["Chưa cùng một nút. <b>Đi tiếp.</b>", "Not the same node yet. <b>Go on.</b>"], { ...now, met, lines: [1, 2, 3] });
    }
    const hit = at().a;
    if (hit !== plain) throw new Error("recorded run differs from the known join");
    const answer = hit === "null" ? null : nodes[hit], end = { goal: true, ...at(), met: true };
    push(3, ["Xong", "Done"], [hit === "null" ? "Trả về <b>null</b>." : `Trả về nút <b>${show(hit)}</b>.`, hit === "null" ? "Return <b>null</b>." : `Return node <b>${show(hit)}</b>.`], { ...end, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Mỗi con trỏ đi nhiều nhất hai danh sách: thời gian <b>O(m + n)</b>. Hai con trỏ: bộ nhớ <b>O(1)</b>.", "Each pointer walks at most both lists: <b>O(m + n)</b> time. Two pointers: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai đường dài khác nhau? Cho mỗi bên <b>đi cả hai đường</b>, chênh lệch sẽ tự triệt tiêu.", "Two routes of different lengths? Let each side <b>walk both</b>, and the difference cancels out."], end);
    return { nodes, RA, RB, tail, skipA, skipB, answer, steps };
  },

  draw(st, g, { nodes, RA, RB, tail, skipA, skipB }) {
    // The shared part sits in the middle row, right after the longer private part.
    const { W } = g, lead = Math.max(skipA, skipB), wide = lead + tail.length + 1, pitch = Math.min(88, (W - 8) / Math.max(4, wide)), c = Math.min(50, pitch * .7), show = (v) => String(v).replace("-", "−"), top = 78, mid = top + 60, low = top + 120;
    const X = (i) => W / 2 + (i - (wide - 1) / 2) * pitch, pos = {};
    for (let k = 0; k < skipA; k++) pos["a" + k] = [X(lead - skipA + k), top];
    for (let k = 0; k < skipB; k++) pos["b" + k] = [X(lead - skipB + k), low];
    tail.forEach((k, i) => { pos[k] = [X(lead + i), mid]; });
    pos.null = [X(lead + tail.length), mid];
    [["A", RA, "g0"], ["B", RB, "g1"]].forEach(([name, route, col]) => route.slice(1).forEach((to, i) => {
      const from = route[i];
      if (name === "B" && from[0] === "s") return;
      const [x1, y1] = pos[from], [x2, y2] = pos[to], len = Math.hypot(x2 - x1, y2 - y1), r1 = c / 2 + 1, r2 = (to === "null" ? Math.min(20, pitch * .3) : c / 2) + 3, shared = from[0] === "s";
      g.line(`e${name}${i}`, x1 + (x2 - x1) / len * r1, y1 + (y2 - y1) / len * r1, x2 - (x2 - x1) / len * r2, y2 - (y2 - y1) / len * r2, { arrow: true, w: 2, c: shared && st.goal ? "g2" : shared ? "soft" : col });
    }));
    Object.entries(nodes).forEach(([k, v]) => {
      const on = st.a === k || st.b === k, both = st.a === k && st.b === k, shared = k[0] === "s", col = both || shared && st.goal ? "g2" : shared ? "soft" : k[0] === "a" ? "g0" : "g1";
      g.box(k, ...pos[k], c, c, { t: show(v), size: c * .44, r: c / 2, c: col, fill: on || shared && st.goal ? "tint" : "pane", on: on || st.goal && k === "s0", pop: both && st.met && st.part === 2 });
    });
    g.text("null", ...pos.null, "null", { size: Math.min(16, pitch * .32), c: st.met && st.a === "null" ? "g2" : "soft", bold: st.met && st.a === "null" });
    const tags = st.start ? [["a", RA[0]], ["b", RB[0]]] : st.a ? [["a", st.a], ["b", st.b]] : [];
    tags.forEach(([name, k]) => {
      const [x, y] = pos[k], up = y === top || y === mid && name === "a", r = k === "null" ? 14 : c / 2 + 4;
      g.tag(name, x, up ? y - r : y + r, up ? y - r - 30 : y + r + 30, name, name === "a" ? "g0" : "g1");
    });
    if (st.swap) {
      g.text("ra", W / 2, low + c / 2 + 26, W < 500 ? ["a: A rồi B   ·   b: B rồi A", "a: A then B   ·   b: B then A"] : ["a: hết A rồi sang B   ·   b: hết B rồi sang A", "a: all of A, then B   ·   b: all of B, then A"], { size: 16, c: "g2", bold: true });
    }
    g.text("floor", 0, low + c / 2 + 44, "");
  },
};
