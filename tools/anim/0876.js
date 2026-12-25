const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 876, Middle of the Linked List. When the fast pointer moves two nodes for each one of the slow, the slow stops in the middle. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a linked list visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5]] },
    even: { name: ["Số nút chẵn", "An even length"], input: [[1, 2, 3, 4, 5, 6]] },
    one: { name: ["Một nút", "One node"], input: [[1]] },
  },
  random() { return [Array.from({ length: 2 + Math.floor(Math.random() * 7) }, () => 1 + Math.floor(Math.random() * 60))]; },
  code: [
    "slow = fast = head",
    "while fast and fast.next:",
    "    slow = slow.next",
    "    fast = fast.next.next",
    "return slow",
  ],

  record([list]) {
    const n = list.length, mid = Math.floor(n / 2), steps = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    let slow = 0, fast = 0;

    push(0, ["Nút nào ở chính giữa?", "Which node is in the middle?"], ["Trả về <b>nút giữa</b> cùng phần còn lại phía sau. Nếu có hai nút giữa thì lấy <b>nút thứ hai</b>.", "Return <b>the middle node</b> with everything after it. If there are two middles, take <b>the second</b>."]);
    push(0, [`Ở đây là nút ${list[mid]}`, `Here it is node ${list[mid]}`], [`Danh sách có ${n} nút, đây là nút thứ ${mid + 1}.`, `Of ${n} node${n === 1 ? "" : "s"}, it is number ${mid + 1}.`], { hit: mid });
    push(1, ["Đếm trước, đi lại sau?", "Count first, walk again?"], ["Danh sách liên kết <b>không cho biết độ dài</b>. Đi một lượt để đếm, rồi đi thêm nửa lượt: đúng, nhưng phải <b>đi hai lần</b>.", "A linked list <b>does not know its length</b>. Walk once to count, then half again: right, but <b>two walks</b>."]);
    push(1, ["Một người đi, một người chạy", "One walks, one runs"], ["<b>fast</b> bước hai nút trong lúc <b>slow</b> bước một. Khi fast tới cuối, slow mới đi được <b>đúng một nửa</b>.", "<b>fast</b> moves two nodes while <b>slow</b> moves one. When fast reaches the end, slow is <b>exactly halfway</b>."]);

    push(2, ["Cả hai ở nút đầu", "Both at the head"], ["Bắt đầu.", "Ready to go."], { slow, fast, lines: [0] });
    while (fast < n - 1) {
      const a = slow, b = fast;
      slow++; fast += 2;
      push(2, [`slow tới nút ${list[slow]}`, `slow reaches node ${list[slow]}`], fast >= n ? ["fast bước hai nút và <b>ra ngoài danh sách</b>.", "fast takes two steps and <b>leaves the list</b>."] : [`fast bước hai nút, tới nút ${list[fast]}.`, `fast takes two steps, to node ${list[fast]}.`], { slow, fast, was: [a, b], lines: [1, 2, 3] });
    }
    push(2, ["fast không đi tiếp được", "fast cannot go on"], fast >= n ? ["fast là <b>None</b>: vòng lặp dừng.", "fast is <b>None</b>: the loop stops."] : ["fast đang ở nút cuối, <b>fast.next là None</b>: vòng lặp dừng.", "fast is on the last node, <b>fast.next is None</b>: the loop stops."], { slow, fast, hit: slow, lines: [1] });
    if (slow !== mid) throw new Error("recorded run differs from counting");

    const answer = list.slice(slow);
    push(3, ["Xong", "Done"], [`Trả về <b>nút ${list[slow]}</b>, tức là danh sách [${answer.join(", ")}].`, `Return <b>node ${list[slow]}</b>, that is the list [${answer.join(", ")}].`], { hit: slow, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Một lượt đi: thời gian <b>O(n)</b>. Hai con trỏ: bộ nhớ <b>O(1)</b>.", "One walk: <b>O(n)</b> time. Two pointers: <b>O(1)</b> memory."], { hit: slow });
    push(3, ["Điều nên nhớ", "What to remember"], ["Con trỏ nhanh chậm còn dùng để <b>tìm vòng lặp</b> (bài 141) và <b>chia đôi danh sách</b> (bài 148). Muốn nút giữa thứ nhất thì cho fast xuất phát trước một nút.", "Fast and slow pointers also <b>find cycles</b> (141) and <b>split a list</b> (148). For the first middle, give fast a one-node head start."], { hit: slow });
    return { list, answer, steps };
  },

  draw(st, g, { list }) {
    const { W } = g, n = list.length, p = Math.min(84, (W - 14) / Math.max(n + 1, 4)), d = Math.min(50, p * .7), y = 74, X = (i) => W / 2 + (Math.min(i, n) - n / 2) * p;
    for (let i = 0; i < n; i++) {
      const hit = st.hit === i, after = st.hit !== undefined && i > st.hit, t = String(list[i]);
      g.line("a" + i, X(i) + d / 2 + 2, y, X(i + 1) - (i + 1 === n ? 15 : d / 2 + 3), y, { arrow: true, c: hit || after ? "g2" : "soft", w: 3 });
      g.box("n" + i, X(i), y, d, d, { t, size: Math.min(d * .46, (d - 6) / t.length * 1.7), r: d / 2, c: hit || after ? "g2" : st.slow === i ? "g0" : st.fast === i ? "g1" : "ink", fill: hit || after || st.slow === i || st.fast === i ? "tint" : "pane", on: hit, dim: st.hit !== undefined && i < st.hit && .4 });
    }
    g.text("nil", X(n), y, "∅", { size: 20, c: st.fast >= n ? "g1" : "soft" });
    if (st.slow !== undefined) {
      g.tag("slow", X(st.slow), y + d / 2 + 6, y + d / 2 + 30, "slow", "g0");
      g.tag("fast", X(st.fast), y - (st.fast >= n ? 14 : d / 2 + 6), 14, "fast", "g1");
      if (st.was) g.line("js", X(st.was[0]), y + d / 2 + 48, X(st.slow), y + d / 2 + 48, { arrow: true, c: "g0", w: 3 });
    }
    g.text("floor", 0, y + d / 2 + 62, "");
  },
};
