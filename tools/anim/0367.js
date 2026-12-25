const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 367, Valid Perfect Square. Squares grow with their roots, so the root is found by halving the range of candidates. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a binary search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [16] },
    no: { name: ["Không phải", "Not a square"], input: [14] },
    big: { name: ["Số lớn", "A big number"], input: [808201] },
  },
  random() { const r = 1 + Math.floor(Math.random() * 40); return [Math.random() < .5 ? r * r : 1 + Math.floor(Math.random() * 600)]; },
  code: [
    "lo, hi = 1, min(num, 46340)",
    "while lo <= hi:",
    "    mid = (lo + hi) // 2",
    "    sq = mid * mid",
    "    if sq == num: return True",
    "    if sq < num: lo = mid + 1",
    "    else: hi = mid - 1",
    "return False",
  ],

  record([num]) {
    const vi = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "."), en = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, ","), top = Math.min(num, 46340), steps = [];
    let lo = 1, hi = top, root = 0, answer = false;
    while ((root + 1) * (root + 1) <= num) root++;
    const plain = root * root === num, push = (part, title, text, extra = {}) => steps.push({ part, title, text, lo, hi, ...extra });

    push(0, [`${vi(num)} có phải số chính phương?`, `Is ${en(num)} a perfect square?`], ["Có số nguyên nào <b>nhân với chính nó</b> ra số này không? Không được dùng hàm căn bậc hai có sẵn.", "Is there a whole number that <b>times itself</b> gives it? The built-in square root is not allowed."]);
    push(0, plain ? ["Ở đây là có", "Here there is"] : ["Ở đây là không", "Here there is not"], plain ? [`<b>${vi(root)} × ${vi(root)} = ${vi(num)}</b>.`, `<b>${en(root)} × ${en(root)} = ${en(num)}</b>.`] : [`${vi(root)}² = ${vi(root * root)} thì thiếu, ${vi(root + 1)}² = ${vi((root + 1) ** 2)} thì thừa.`, `${en(root)}² = ${en(root * root)} is too small, ${en(root + 1)}² = ${en((root + 1) ** 2)} too big.`]);
    push(1, ["Thử lần lượt 1², 2², 3²…?", "Try 1², 2², 3²… in turn?"], ["Tốn <b>O(√n)</b>. Với n cỡ 2 tỉ là hơn 46.000 lần thử.", "That costs <b>O(√n)</b>: more than 46,000 tries for n around 2 billion."]);
    push(1, ["Số càng lớn, bình phương càng lớn", "Bigger number, bigger square"], ["Vì vậy thử <b>số ở giữa</b>: bình phương thiếu thì bỏ nửa dưới, thừa thì bỏ nửa trên.", "So try <b>the middle one</b>: if its square is too small drop the lower half, if too big the upper half."]);

    push(2, [`Căn nằm trong 1..${vi(top)}`, `The root is in 1..${en(top)}`], num > 46340 ? ["Số 32 bit có căn <b>không quá 46.340</b>, nên dừng ở đó để bình phương không tràn số.", "A 32-bit number has a root of <b>at most 46,340</b>, so stop there and no square overflows."] : ["Căn của num không bao giờ lớn hơn num.", "The root of num is never larger than num."], { live: true, lines: [0] });
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2), sq = mid * mid;
      if (sq === num) {
        answer = true;
        push(2, [`${vi(mid)}² = ${vi(sq)}: trúng!`, `${en(mid)}² = ${en(sq)}: a hit!`], ["Đúng bằng số đã cho. <b>Dừng.</b>", "Exactly the given number. <b>Stop.</b>"], { live: true, mid, cmp: 0, lines: [1, 2, 3, 4] });
        break;
      }
      if (sq < num) lo = mid + 1; else hi = mid - 1;
      push(2, sq < num ? [`${vi(mid)}² = ${vi(sq)}: thiếu`, `${en(mid)}² = ${en(sq)}: too small`] : [`${vi(mid)}² = ${vi(sq)}: thừa`, `${en(mid)}² = ${en(sq)}: too big`], lo > hi ? ["Không còn số nào để thử. lo đã <b>vượt qua hi</b>.", "No candidate is left. lo has <b>passed hi</b>."] : [`Bỏ ${vi(mid)} và mọi số ${sq < num ? "nhỏ" : "lớn"} hơn. Còn <b>${vi(lo)}..${vi(hi)}</b>.`, `Drop ${en(mid)} and everything ${sq < num ? "below" : "above"}. Left: <b>${en(lo)}..${en(hi)}</b>.`], { live: true, mid, cmp: sq < num ? -1 : 1, lines: sq < num ? [1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 6] });
    }
    if (answer !== plain) throw new Error("recorded run differs from trying every root");

    const end = { end: true, root: answer ? root : undefined };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [answer ? 4 : 7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần thử bỏ một nửa: thời gian <b>O(log n)</b>, nhiều nhất 16 lần. Bộ nhớ <b>O(1)</b>.", "Each try drops half: <b>O(log n)</b> time, at most 16 tries. Memory: <b>O(1)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm nhị phân không cần mảng. Chỉ cần một đại lượng <b>luôn tăng</b>, ở đây là bình phương.", "Binary search needs no array. Any quantity that <b>only grows</b> will do; here, the square."], end);
    return { num, top, answer, steps };
  },

  draw(st, g, { num, top }) {
    const { W } = g, y = 94, tone = st.cmp === 0 ? "g2" : "red";
    if (top <= 16) {
      const pitch = Math.min(66, (W - 8) / Math.max(5, top)), c = Math.min(48, pitch - 3), X = (k) => W / 2 + (k - (top + 1) / 2) * pitch;
      for (let k = 1; k <= top; k++) {
        const now = st.mid === k, gone = st.live && (k < st.lo || k > st.hi) && !now, hit = st.root === k;
        g.box("v" + k, X(k), y, c, 48, { t: String(k), size: Math.min(20, c * .55), c: now ? tone : hit ? "g2" : st.live && !gone ? "g0" : "line", fill: now || hit || st.live && !gone ? "tint" : "pane", on: now || hit, pop: now, dim: gone && .4 });
        g.text("s" + k, X(k), y + 40, String(k * k), { size: Math.min(14, pitch * .5), c: now || hit ? "ink" : "soft" });
      }
      g.text("ls", W / 2, y + 66, ["hàng dưới: bình phương", "row below: the squares"], { size: 14 });
    } else {
      const L = 14, R = W - 14, X = (k) => L + (k - 1) / (top - 1) * (R - L), clamp = (x, w) => Math.min(R - w / 2, Math.max(L + w / 2, x));
      g.box("all", W / 2, y, R - L, 32, { fill: "pane", c: "line", r: 6 });
      if (st.live && st.lo <= st.hi && st.cmp !== 0) { const w = Math.max(6, X(st.hi) - X(st.lo)); g.box("range", clamp((X(st.lo) + X(st.hi)) / 2, w), y, w, 32, { fill: "tint", c: "g0", on: true, r: 6 }); }
      const at = st.mid ?? st.root;
      if (at !== undefined) { g.line("m", X(at), y - 26, X(at), y + 26, { c: st.root ? "g2" : tone, w: 4 }); }
      if (st.live) g.text("t", W / 2, y + 54, st.cmp === 0 ? "" : st.lo > st.hi ? `lo = ${st.lo} > hi = ${st.hi}` : `lo = ${st.lo}   hi = ${st.hi}`, { size: 17, bold: true, c: "ink" });
    }
    const at = st.mid ?? st.root;
    const eq = at === undefined ? `? × ? = ${num}` : `${at} × ${at} = ${at * at}${at * at === num ? "" : (at * at < num ? " < " : " > ") + num}`;
    g.text("cmp", W / 2, 26, eq, { size: Math.min(22, (W - 10) / eq.length * 1.7), bold: true, c: at === undefined ? "soft" : st.root || st.cmp === 0 ? "g2" : "red" });
    g.text("floor", 0, 178, "");
  },
};
