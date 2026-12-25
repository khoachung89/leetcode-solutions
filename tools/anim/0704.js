const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 704, Binary Search. Looking at the middle of a sorted array removes half of it every time. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a binary search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-1, 0, 3, 5, 9, 12, 15, 18, 21], 5] },
    no: { name: ["Không có", "Not there"], input: [[2, 4, 6, 8, 10, 12, 14, 16], 11] },
    edge: { name: ["Ở mép", "At the edge"], input: [[-1, 0, 3, 5, 9, 12], 12] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), a = []; let v = f(8) - 5; for (let k = 6 + f(7); k--;) { a.push(v); v += 1 + f(5); } return [a, Math.random() < .7 ? a[f(a.length)] : a[0] + f(v - a[0])]; },
  code: [
    "lo, hi = 0, len(nums) - 1",
    "while lo <= hi:",
    "    mid = (lo + hi) // 2",
    "    if nums[mid] == target: return mid",
    "    if nums[mid] < target: lo = mid + 1",
    "    else: hi = mid - 1",
    "return -1",
  ],

  record([nums, target]) {
    const n = nums.length, steps = [], show = (v) => String(v).replace("-", "−"), plain = nums.indexOf(target), t = show(target);
    let lo = 0, hi = n - 1, answer = -1, looks = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, lo, hi, ...extra });

    push(0, [`Số ${t} nằm ở đâu?`, `Where is ${t}?`], ["Mảng đã <b>tăng dần</b>. Trả về vị trí, hoặc −1 nếu không có.", "The array is <b>in rising order</b>. Return the place, or −1 if it is missing."]);
    push(0, plain < 0 ? ["Ở đây không có: −1", "Here it is missing: −1"] : [`Ở đây là vị trí ${plain}`, `Here it is place ${plain}`], plain < 0 ? [`Không có số nào bằng ${t}.`, `No number equals ${t}.`] : [`nums[${plain}] = ${t}.`, `nums[${plain}] = ${t}.`], { hit: plain < 0 ? undefined : plain });
    push(1, ["Đi từ đầu tới cuối?", "Walk from start to end?"], [`Có thể phải xem cả ${n} số: <b>O(n)</b>. Đề yêu cầu <b>O(log n)</b>.`, `It may take all ${n} number${n === 1 ? "" : "s"}: <b>O(n)</b>. The task asks for <b>O(log n)</b>.`]);
    push(1, ["Nhìn vào giữa, bỏ một nửa", "Look at the middle, drop half"], [`Số ở giữa nhỏ hơn ${t} thì <b>mọi số bên trái nó cũng nhỏ hơn</b>. Ngược lại cũng vậy. Mỗi lần nhìn là mất một nửa.`, `If the middle is below ${t}, <b>everything on its left is too</b>. The same holds the other way. Each look removes half.`]);

    push(2, [`Vùng tìm: từ 0 tới ${hi}`, `Search range: 0 to ${hi}`], [`Nếu ${t} có trong mảng thì nó nằm giữa lo và hi, <b>tính cả hai đầu</b>.`, `If ${t} is present, it lies between lo and hi, <b>both ends included</b>.`], { marks: true, lines: [0] });
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2), v = nums[mid], was = [lo, hi];
      looks++;
      if (v === target) { answer = mid; push(2, [`Giữa ${lo} và ${hi} là ${mid}`, `Middle of ${lo} and ${hi} is ${mid}`], [`nums[${mid}] = ${show(v)}. <b>Tìm thấy!</b>`, `nums[${mid}] = ${show(v)}. <b>Found!</b>`], { marks: true, mid, hit: mid, lines: [1, 2, 3] }); break; }
      const right = v < target;
      push(2, [`Giữa ${lo} và ${hi} là ${mid}`, `Middle of ${lo} and ${hi} is ${mid}`], [`${show(v)} ${right ? "&lt;" : "&gt;"} ${t}: phải tìm bên <b>${right ? "phải" : "trái"}</b>.`, `${show(v)} ${right ? "&lt;" : "&gt;"} ${t}: search on the <b>${right ? "right" : "left"}</b>.`], { marks: true, mid, lines: [1, 2, right ? 4 : 5] });
      if (right) lo = mid + 1; else hi = mid - 1;
      push(2, right ? [`lo = ${lo}`, `lo = ${lo}`] : [`hi = ${show(hi)}`, `hi = ${show(hi)}`], lo > hi ? ["lo đã vượt qua hi: <b>vùng tìm trống rỗng</b>.", "lo has passed hi: <b>the range is empty</b>."] : [`Từ ${was[1] - was[0] + 1} số còn <b>${hi - lo + 1}</b>.`, `From ${was[1] - was[0] + 1} down to <b>${hi - lo + 1}</b>.`], { marks: true, lines: [right ? 4 : 5] });
    }
    if (answer !== plain) throw new Error("recorded run differs from a plain scan");

    const end = { hit: answer < 0 ? undefined : answer, all: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${show(answer)}</b>.`, `Return <b>${show(answer)}</b>.`], { ...end, lines: [answer < 0 ? 6 : 3] });
    push(3, ["Chi phí", "Cost"], [`Chỉ nhìn ${looks} số trên ${n}. Thời gian <b>O(log n)</b>: một tỉ số cũng chỉ cần 30 lần. Bộ nhớ <b>O(1)</b>.`, `Only ${looks} of ${n} looked at. Time <b>O(log n)</b>: a billion numbers need just 30 looks. Memory <b>O(1)</b>.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đã tính cả hai đầu thì phải là <b>lo &lt;= hi</b> và <b>mid + 1, mid − 1</b>. Trộn hai kiểu viết là lặp vô hạn ngay.", "With both ends included, use <b>lo &lt;= hi</b> and <b>mid + 1, mid − 1</b>. Mixing two styles loops forever."], end);
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, show = (v) => String(v).replace("-", "−"), p = Math.min(64, (W - 14) / Math.max(n, 5)), c = p - Math.min(7, p * .16), y = 58, X = (i) => W / 2 + (i - (n - 1) / 2) * p, live = (i) => st.all ? st.hit === undefined ? false : i === st.hit : i >= st.lo && i <= st.hi;
    nums.forEach((v, i) => { const t = show(v), hit = st.hit === i, mid = st.mid === i; g.box("n" + i, X(i), y, c, c, { t, size: Math.min(c * .48, (c - 5) / t.length * 1.7), c: hit ? "g2" : mid ? "g1" : "g0", fill: hit || mid || live(i) && st.marks ? "tint" : "pane", on: hit || mid, dim: (st.marks || st.all) && !live(i) && .3 }); g.text("i" + i, X(i), y + c / 2 + 14, String(i), { size: Math.min(14, p * .42), c: "soft" }); });
    if (st.marks) {
      const low = y + c / 2 + 24, clampX = (i) => X(Math.max(-.3, Math.min(n - .7, i))), same = Math.abs(clampX(st.lo) - clampX(st.hi)) < 36;
      if (st.mid !== undefined) g.tag("mid", X(st.mid), y - c / 2 - 6, 12, ["giữa", "mid"], "g1");
      g.tag("lo", clampX(st.lo), low, low + 20, "lo", "g0");
      g.tag("hi", clampX(st.hi), low + (same ? 32 : 0), low + (same ? 46 : 20), "hi", "g3");
    }
    g.text("floor", 0, y + c / 2 + 88, "");
  },
};
