const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 744, Find Smallest Letter Greater Than Target. Binary search finds the first letter beyond the target, and the end wraps to the start. Viewers play, pause, step or scrub, switch language, change speed and try random letters. It reads like a binary search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["c", "f", "j", "m", "p", "s", "v"], "g"] },
    equal: { name: ["Có chữ trùng", "With equal letters"], input: [["e", "e", "e", "k", "q"], "e"] },
    wrap: { name: ["Vòng về đầu", "Wrapping round"], input: [["c", "f", "j"], "j"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), abc = "abcdefghijklmnopqrstuvwxyz"; for (;;) { const a = Array.from({ length: 4 + f(7) }, () => abc[f(26)]).sort(); if (a[0] !== a[a.length - 1]) return [a, abc[f(26)]]; } },
  code: [
    "lo, hi = 0, len(letters)",
    "while lo < hi:",
    "    mid = (lo + hi) // 2",
    "    if letters[mid] <= target: lo = mid + 1",
    "    else: hi = mid",
    "return letters[lo % len(letters)]",
  ],

  record([letters, target]) {
    const n = letters.length, steps = [], spot = letters.findIndex((c) => c > target), plain = spot < 0 ? letters[0] : letters[spot];
    let lo = 0, hi = n, looks = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, lo, hi, ...extra });

    push(0, [`Chữ nhỏ nhất lớn hơn ${target}`, `The smallest letter after ${target}`], [`Các chữ đã xếp theo thứ tự. Nếu không có chữ nào lớn hơn ${target}, <b>vòng về chữ đầu tiên</b>.`, `The letters are in order. If none comes after ${target}, <b>wrap round to the first one</b>.`]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], spot < 0 ? ["Không chữ nào lớn hơn, nên lấy chữ đầu.", "None is larger, so take the first."] : [`Ở vị trí ${spot}.`, `At place ${spot}.`], { hit: Math.max(spot, 0) });
    push(1, ["Đi từ trái tới khi gặp?", "Walk from the left until we meet it?"], ["Đúng, nhưng là <b>O(n)</b>. Mảng đã có thứ tự thì có thể nhanh hơn nhiều.", "Right, but <b>O(n)</b>. With an ordered array we can do far better."]);
    push(1, ["Mảng chia làm hai vùng", "The array has two zones"], [`Bên trái toàn chữ <b>≤ ${target}</b>, bên phải toàn chữ <b>&gt; ${target}</b>. Cần tìm <b>chỗ bắt đầu vùng phải</b>: tìm kiếm nhị phân.`, `On the left everything is <b>≤ ${target}</b>, on the right everything is <b>&gt; ${target}</b>. Find <b>where the right zone starts</b> by binary search.`], { zones: true });

    push(2, [`lo = 0, hi = ${n}`, `lo = 0, hi = ${n}`], ["hi nằm <b>ngoài mảng</b>: có thể không có chữ nào lớn hơn.", "hi lies <b>past the end</b>: maybe no letter is larger."], { marks: true, lines: [0] });
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2), c = letters[mid], small = c <= target;
      looks++;
      push(2, [`Giữa là vị trí ${mid}: chữ ${c}`, `The middle is place ${mid}: ${c}`], small ? [`${c} ≤ ${target}: nó và mọi chữ bên trái <b>đều bị loại</b>.`, `${c} ≤ ${target}: it and all to its left <b>are out</b>.`] : [`${c} &gt; ${target}: nó <b>có thể là đáp án</b>, giữ lại và tìm bên trái.`, `${c} &gt; ${target}: it <b>may be the answer</b>, so keep it and look left.`], { marks: true, mid, small, lines: [1, 2, small ? 3 : 4] });
      if (small) lo = mid + 1; else hi = mid;
      push(2, small ? [`lo = ${lo}`, `lo = ${lo}`] : [`hi = ${hi}`, `hi = ${hi}`], lo === hi ? ["lo gặp hi: <b>đã tìm ra ranh giới</b>.", "lo meets hi: <b>the border is found</b>."] : [`Còn ${hi - lo} chữ để xét.`, `${hi - lo} left to consider.`], { marks: true, lines: [small ? 3 : 4] });
    }
    const at = lo % n, answer = letters[at];
    if (answer !== plain) throw new Error("recorded run differs from a plain scan");

    push(3, ["Xong", "Done"], lo === n ? [`${n} chia ${n} dư 0: vòng về đầu. Trả về <b>${answer}</b>.`, `${n} mod ${n} is 0: wrap to the start. Return <b>${answer}</b>.`] : [`Vị trí ${lo}. Trả về <b>${answer}</b>.`, `Place ${lo}. Return <b>${answer}</b>.`], { hit: at, wrap: lo === n, lines: [5] });
    push(3, ["Chi phí", "Cost"], [`Chỉ nhìn ${looks} chữ trên ${n}: thời gian <b>O(log n)</b>, bộ nhớ <b>O(1)</b>.`, `Only ${looks} of ${n} looked at: <b>O(log n)</b> time, <b>O(1)</b> memory.`], { hit: at, wrap: lo === n });
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm <b>vị trí đầu tiên thỏa điều kiện</b>: dùng lo &lt; hi, và <b>hi = mid</b> (không trừ 1) vì mid vẫn có thể là đáp án.", "To find <b>the first place that qualifies</b>, use lo &lt; hi and <b>hi = mid</b> (no minus 1), since mid may still be the answer."], { hit: at, wrap: lo === n });
    return { letters, target, answer, steps };
  },

  draw(st, g, { letters, target }) {
    const { W } = g, n = letters.length, p = Math.min(62, (W - 14) / Math.max(n + 1, 5)), c = p - Math.min(7, p * .16), y = 84, X = (i) => W / 2 + (i - n / 2) * p;
    letters.forEach((ch, i) => { const mid = st.mid === i, hit = st.hit === i, live = i >= st.lo && i < st.hi, col = hit ? "g2" : mid ? "g1" : st.zones ? ch > target ? "g2" : "red" : "g0"; g.box("n" + i, X(i), y, c, c, { t: ch, size: c * .52, c: col, fill: hit || mid || st.zones || live && st.marks ? "tint" : "pane", on: hit || mid, dim: (st.marks && !live && i !== st.hi || st.hit !== undefined && !hit) && .35 }); g.text("i" + i, X(i), y + c / 2 + 14, String(i), { size: Math.min(14, p * .42), c: "soft" }); });
    if (st.marks) g.box("end", X(n), y, c, c, { t: "", c: "line", fill: "none", dash: true });
    if (st.wrap) g.line("wrap", X(n), y - c / 2 - 8, X(0), y - c / 2 - 8, { bend: -34, arrow: true, c: "g2", w: 3 });
    if (st.marks) {
      const low = y + c / 2 + 24, near = Math.abs(st.lo - st.hi) * p < 36;
      if (st.mid !== undefined) g.tag("mid", X(st.mid), y - c / 2 - 6, y - c / 2 - 28, ["giữa", "mid"], "g1");
      g.tag("lo", X(st.lo), low, low + 20, "lo", "g0");
      g.tag("hi", X(st.hi), low + (near ? 32 : 0), low + (near ? 46 : 20), "hi", "g3");
    }
    g.text("floor", 0, y + c / 2 + 88, "");
  },
};
