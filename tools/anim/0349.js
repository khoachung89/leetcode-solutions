const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 349, Intersection of Two Arrays. The first array becomes a set, and each value found there is reported and removed so it is never reported twice. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a hash set visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 5], [9, 4, 9, 8, 4]] },
    twins: { name: ["Toàn số trùng", "Full of repeats"], input: [[1, 2, 2, 1], [2, 2]] },
    none: { name: ["Không có số chung", "Nothing in common"], input: [[1, 2, 3], [4, 5, 6]] },
  },
  random() { const a = () => Array.from({ length: 3 + Math.floor(Math.random() * 4) }, () => 1 + Math.floor(Math.random() * 8)); return [a(), a()]; },
  code: [
    "seen = set(nums1)",
    "ans = []",
    "for x in nums2:",
    "    if x in seen:",
    "        ans.append(x)",
    "        seen.remove(x)",
    "return ans",
  ],

  record([a, b]) {
    const steps = [], bag = [...new Set(a)], home = [...bag], seen = [...bag], ans = [], plain = [...new Set(b)].filter((x) => a.includes(x)), all = (v) => v.length ? v.join(", ") : "[ ]";
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], ans: [...ans], ...extra });

    push(0, ["Những số có ở cả hai mảng", "The numbers found in both arrays"], ["Mỗi số chung chỉ ghi <b>một lần</b>, theo thứ tự nào cũng được.", "Each common number is listed <b>once</b>, in any order."]);
    push(0, ["Kết quả mong muốn", "What we want"], plain.length ? [`<b>${all(plain)}</b>.`, `<b>${all(plain)}</b>.`] : ["Không có số nào chung, nên kết quả <b>rỗng</b>.", "Nothing is shared, so the result is <b>empty</b>."], { goal: true });
    push(1, ["So từng cặp?", "Compare every pair?"], [`${a.length} × ${b.length} = ${a.length * b.length} lần so, tức là <b>O(n·m)</b>. Lại còn phải tự loại các số trùng.`, `${a.length} × ${b.length} = ${a.length * b.length} comparisons, that is <b>O(n·m)</b>. And repeats still have to be filtered out.`]);
    push(1, ["Biến mảng đầu thành tập hợp", "Turn the first array into a set"], ["Tập hợp trả lời ngay “có hay không”. Khi đã ghi một số thì <b>lấy nó ra</b>, thế là không bao giờ ghi hai lần.", "A set answers “in or not” at once. Once a number is reported, <b>take it out</b>, and it is never reported twice."]);

    push(2, ["Bỏ mảng đầu vào tập hợp", "Put the first array in a set"], a.length > bag.length ? ["Các số trùng trong nums1 <b>tự nhập làm một</b>.", "Repeats inside nums1 <b>merge into one</b>."] : ["Giờ ta chỉ cần đi qua nums2.", "Now we only need to walk through nums2."], { bag: true, lines: [0, 1] });
    b.forEach((x, i) => {
      const hit = seen.includes(x), again = ans.includes(x);
      if (hit) { ans.push(x); seen.splice(seen.indexOf(x), 1); }
      push(2, hit ? [`${x} có trong tập hợp`, `${x} is in the set`] : again ? [`${x} đã được ghi rồi`, `${x} was reported already`] : [`${x} không có`, `${x} is not there`], hit ? ["Ghi vào kết quả và <b>lấy ra khỏi tập hợp</b>.", "Add it to the result and <b>take it out of the set</b>."] : again ? ["Nó không còn trong tập hợp, nên <b>tự động bị bỏ qua</b>.", "It has left the set, so it is <b>skipped by itself</b>."] : ["Mảng đầu không có số này. Bỏ qua.", "The first array does not have it. Skip."], { bag: true, i, hit, x, lines: hit ? [2, 3, 4, 5] : [2, 3] });
    });
    const same = (p, q) => [...p].sort((x, y) => x - y).join() === [...q].sort((x, y) => x - y).join();
    if (!same(ans, plain)) throw new Error("recorded run differs from filtering");

    const end = { bag: true, end: true };
    push(3, ["Xong", "Done"], ans.length ? [`Trả về <b>${all(ans)}</b>.`, `Return <b>${all(ans)}</b>.`] : ["Trả về <b>danh sách rỗng</b>.", "Return <b>an empty list</b>."], { ...end, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Đi qua mỗi mảng một lần: thời gian <b>O(n + m)</b>. Tập hợp: bộ nhớ <b>O(n)</b>.", "One pass over each array: <b>O(n + m)</b> time. The set: <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tra cứu “có hay không” thì dùng <b>tập hợp</b>. Cần cả số lần xuất hiện (bài 350) thì dùng <b>bảng đếm</b>.", "For “in or not”, use a <b>set</b>. If the number of copies matters (problem 350), use a <b>count map</b>."], end);
    return { a, b, home, plain, answer: ans, steps };
  },

  draw(st, g, { a, b, home, plain }) {
    const { W } = g, side = W < 500 ? 0 : 90, m = Math.max(a.length, b.length, 4), pitch = Math.min(66, (W - side - 8) / m), c = Math.min(48, pitch - 4), left = side + (W - side - pitch * m) / 2, X = (k) => left + (k + .5) * pitch, up = W < 500 ? 22 : 0, step = c + 18 + up, size = (v) => Math.min(c * .46, (c - 5) / String(v).length * 1.7), Y = (r) => c / 2 + 8 + up + r * step;
    const label = (key, r, t, col) => side ? g.text(key, left - 12, Y(r), t, { a: "end", size: 15, c: col, bold: true }) : g.text(key, left + 2, Y(r) - c / 2 - 12, t, { a: "start", size: 14, c: col, bold: true });
    label("la", 0, "nums1", "soft");
    label("lb", 1, "nums2", "soft");
    a.forEach((v, k) => { const on = st.goal && plain.includes(v); g.box("a" + k, X(k), Y(0), c, c, { t: String(v), size: size(v), c: on ? "g2" : "line", fill: on ? "tint" : "pane", dim: st.bag && .5 }); });
    b.forEach((v, k) => { const now = st.i === k, on = st.goal && plain.includes(v); g.box("b" + k, X(k), Y(1), c, c, { t: String(v), size: size(v), c: now ? st.hit ? "g2" : "red" : on ? "g2" : "line", fill: now || on ? "tint" : "pane", on: now, pop: now, dim: (st.i > k || st.end) && .45 }); });
    if (st.bag) {
      label("ls", 2, ["tập hợp", "set"], "g0");
      label("lr", 3, ["kết quả", "result"], "g2");
      // A value keeps its key while it moves from the set to the result.
      home.forEach((v, k) => { const at = st.ans.indexOf(v), out = at >= 0; g.box("s" + v, X(out ? at : k), Y(out ? 3 : 2), c, c, { t: String(v), size: size(v), c: out ? "g2" : "g0", fill: "tint", on: out && (st.x === v && st.hit || st.end), from: [X(a.indexOf(v)), Y(0)] }); });
      if (!st.ans.length) g.text("none", X(0) - c / 2 + 2, Y(3), ["trống", "empty"], { a: "start", size: 15 });
    }
    g.text("floor", 0, Y(3) + c / 2 + 8, "");
  },
};
