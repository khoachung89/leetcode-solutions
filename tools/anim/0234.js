const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 234, Palindrome Linked List. The middle is found with two runners, the second half is reversed in place, and both halves are compared from the ends. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a linked list visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 3, 2, 1]] },
    odd: { name: ["Số nút lẻ", "An odd length"], input: [[4, 7, 9, 7, 4]] },
    bad: { name: ["Không đối xứng", "Not a palindrome"], input: [[1, 2, 5, 1]] },
  },
  random() {
    const half = Array.from({ length: 1 + Math.floor(Math.random() * 3) }, () => 1 + Math.floor(Math.random() * 9)), odd = Math.random() < .5 ? [1 + Math.floor(Math.random() * 9)] : [], list = [...half, ...odd, ...[...half].reverse()];
    if (Math.random() < .4) list[Math.floor(Math.random() * list.length)] = 1 + Math.floor(Math.random() * 9);
    return [list];
  },
  code: [
    "slow = fast = head",
    "while fast and fast.next:",
    "    slow, fast = slow.next, fast.next.next",
    "prev, cur = None, slow",
    "while cur:",
    "    cur.next, prev, cur = prev, cur, cur.next",
    "left, right, ok = head, prev, True",
    "while right:",
    "    if left.val != right.val: ok = False; break",
    "    left, right = left.next, right.next",
    "# restore the second half, then return ok",
  ],

  record([list]) {
    // turned: how many nodes from the middle on already point backwards.
    const n = list.length, show = (v) => String(v).replace("-", "−"), steps = [], plain = list.join() === [...list].reverse().join(), good = [];
    let turned = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, turned, good: [...good], ...extra });

    push(0, ["Đọc ngược có giống đọc xuôi?", "Same forwards and backwards?"], [`Danh sách <b>${list.map(show).join(" → ")}</b>. Chỉ đi được theo chiều mũi tên.`, `The list <b>${list.map(show).join(" → ")}</b>. We can only follow the arrows.`]);
    push(0, plain ? ["Ở đây là có", "Here it is"] : ["Ở đây là không", "Here it is not"], plain ? ["Mỗi cặp đối diện đều <b>bằng nhau</b>.", "Every facing pair is <b>equal</b>."] : ["Có cặp đối diện <b>khác nhau</b>.", "Some facing pair <b>differs</b>."], { arcs: true });
    push(1, ["Chép ra mảng rồi so hai đầu?", "Copy to an array and compare?"], ["Đúng, nhưng tốn <b>O(n) bộ nhớ</b>. Đề thách thức: bộ nhớ <b>O(1)</b>.", "Correct, but takes <b>O(n) memory</b>. The challenge is <b>O(1)</b> memory."]);
    push(1, ["Lật nửa sau lại", "Turn the second half around"], ["Danh sách không đi lùi được. Nhưng nếu <b>đảo mũi tên của nửa sau</b>, ta đi được từ cả hai đầu vào giữa.", "We cannot walk backwards. But if <b>the arrows of the second half are reversed</b>, we can walk in from both ends."], { arcs: true });

    let s = 0, f = 0;
    push(2, ["Bước 1: tìm điểm giữa", "Step 1: find the middle"], ["Hai người cùng xuất phát. Người nhanh đi <b>gấp đôi</b> người chậm.", "Two runners start together. The fast one goes <b>twice</b> as fast."], { s, f, lines: [0] });
    while (f < n && f + 1 < n) {
      s++;
      f += 2;
      const over = !(f < n && f + 1 < n);
      push(2, [`Chậm tới ${show(list[s])}`, `Slow is on ${show(list[s])}`], over ? ["Người nhanh đã hết đường, nên người chậm <b>đang ở giữa</b>.", "The fast runner is out of road, so the slow one <b>is in the middle</b>."] : ["Chậm một bước, nhanh hai bước.", "One step for slow, two for fast."], { s, f: Math.min(f, n), lines: [1, 2] });
    }
    const mid = s;
    for (let k = mid; k < n; k++) {
      turned++;
      push(2, k === mid ? ["Bước 2: đảo nửa sau", "Step 2: reverse the second half"] : [`Đảo mũi tên của ${show(list[k])}`, `Turn the arrow of ${show(list[k])}`], k === mid ? [`Nút giữa <b>${show(list[k])}</b> giờ trỏ tới null: nó thành điểm cuối.`, `The middle node <b>${show(list[k])}</b> now points to null: it becomes the end.`] : [`<b>${show(list[k])}</b> trỏ ngược về <b>${show(list[k - 1])}</b>.`, `<b>${show(list[k])}</b> points back to <b>${show(list[k - 1])}</b>.`], { cur: k, lines: k === mid ? [3, 4, 5] : [4, 5] });
    }
    let ok = true, l = 0, r = n - 1, fail;
    while (r >= mid) {
      const same = list[l] === list[r];
      if (!same) { ok = false; fail = [l, r]; } else good.push(l, r);
      push(2, l === 0 ? [`Bước 3: so ${show(list[l])} và ${show(list[r])}`, `Step 3: compare ${show(list[l])} and ${show(list[r])}`] : [`So ${show(list[l])} và ${show(list[r])}`, `Compare ${show(list[l])} and ${show(list[r])}`], same ? l === r ? ["Hai con trỏ gặp nhau ở nút giữa. <b>Luôn bằng nhau.</b>", "Both pointers are on the middle node. <b>Always equal.</b>"] : ["Bằng nhau. Cả hai <b>tiến vào giữa</b>.", "Equal. Both <b>move inwards</b>."] : ["Khác nhau. <b>Không đối xứng.</b>", "Different. <b>Not a palindrome.</b>"], { l, r, fail, lines: l === 0 ? [6, 7, 8, 9] : [7, 8, 9] });
      if (!same) break;
      l++;
      r--;
    }
    if (ok !== plain) throw new Error("recorded run differs from comparing with the reversed array");
    turned = 0;
    push(2, ["Bước 4: trả danh sách về như cũ", "Step 4: put the list back"], ["Đảo nửa sau thêm lần nữa để <b>không làm hỏng</b> dữ liệu của người gọi.", "Reverse the second half once more so the caller's list <b>is not damaged</b>."], { fail, lines: [10] });

    const end = { fail, arcs: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${ok}</b>.`, `Return <b>${ok}</b>.`], { ...end, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Đi qua danh sách vài lần: thời gian <b>O(n)</b>. Chỉ vài con trỏ: bộ nhớ <b>O(1)</b>.", "A few passes over the list: <b>O(n)</b> time. A handful of pointers: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai mảnh ghép quen thuộc: <b>rùa và thỏ</b> để tìm giữa, và <b>đảo danh sách</b> tại chỗ.", "Two familiar building blocks: <b>the tortoise and the hare</b> for the middle, and <b>reversing a list</b> in place."], end);
    return { list, mid, answer: ok, steps };
  },

  draw(st, g, { list, mid }) {
    const { W } = g, n = list.length, pitch = Math.min(96, (W - 6) / Math.max(4, n + 1)), c = Math.min(54, pitch * .7), y = 104, X = (k) => W / 2 + (k - n / 2) * pitch, show = (v) => String(v).replace("-", "−");
    list.forEach((v, k) => {
      const bad = st.fail?.includes(k), ok = st.good.includes(k), now = [st.s, st.cur, st.l, st.r].includes(k), back = k >= mid && k < mid + st.turned;
      g.box("n" + k, X(k), y, c, c, { t: show(v), size: Math.min(c * .44, (c - 6) / show(v).length * 1.7), r: c / 2, c: bad ? "red" : ok ? "g2" : st.f === k && st.s !== k ? "g1" : now ? "g0" : back ? "g3" : "line", fill: bad || ok || now || back || st.f === k ? "tint" : "pane", on: now || st.f === k || bad });
      if (back) { if (k > mid) g.line("a" + k, X(k) - c / 2 - 1, y + 8, X(k - 1) + c / 2 + 3, y + 8, { arrow: true, c: "g3", w: 3 }); } else if (k + 1 < n) g.line("a" + k, X(k) + c / 2 + 1, y - (st.turned && k === mid - 1 ? 8 : 0), X(k + 1) - c / 2 - 3, y - (st.turned && k === mid - 1 ? 8 : 0), { arrow: true, c: "soft", w: 2 });
      else g.line("a" + k, X(k) + c / 2 + 1, y, X(n) - pitch * .29, y, { arrow: true, c: "soft", w: 2 });
    });
    if (!st.turned || mid + st.turned < n || st.f !== undefined) g.text("null", X(n), y, "null", { size: Math.min(16, pitch * .3) });
    if (st.arcs) for (let k = 0; k < Math.floor(n / 2); k++) g.line("p" + k, X(k), y - c / 2 - 6, X(n - 1 - k), y - c / 2 - 6, { bend: Math.min(52, 10 + (n - 1 - 2 * k) * 8), c: list[k] === list[n - 1 - k] ? "g2" : "red", w: 3 });
    const up = y - c / 2 - 6, down = y + c / 2 + 6;
    if (st.s !== undefined) { g.tag("s", X(st.s), down, down + 34, ["chậm", "slow"], "g0"); g.tag("f", Math.min(X(st.f), W - 24), up, up - 34, ["nhanh", "fast"], "g1"); }
    if (st.l !== undefined) { g.tag("l", X(st.l), up, up - 34, "left", "g0"); g.tag("r", X(st.r), down, down + 34, "right", "g3"); }
    g.text("floor", 0, down + 42, "");
  },
};
