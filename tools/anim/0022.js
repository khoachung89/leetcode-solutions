const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 22, Generate Parentheses. Each bracket string is drawn as a mountain that must never dip below the ground, while a tree of choices grows only along moves that keep it valid. Viewers play, pause, step or scrub, switch language, change speed and try other sizes. It reads like a backtracking tree visualizer.",
  samples: {
    main: { name: ["n = 3", "n = 3"], input: [3] },
    two: { name: ["n = 2", "n = 2"], input: [2] },
    one: { name: ["n = 1", "n = 1"], input: [1] },
  },
  random() { return [1 + Math.floor(Math.random() * 3)]; },
  code: [
    "def backtrack(opened, closed):",
    "    if len(path) == 2 * n:",
    "        result.append(\"\".join(path)); return",
    "    if opened < n:",
    "        path.append(\"(\")",
    "        backtrack(opened + 1, closed)",
    "        path.pop()",
    "    if closed < opened:",
    "        path.append(\")\")",
    "        backtrack(opened, closed + 1)",
    "        path.pop()",
    "backtrack(0, 0)",
    "return result",
  ],

  record([n]) {
    const steps = [], result = [], path = [], seen = [], len = 2 * n, total = 2 ** len;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, path: path.join(""), seen: [...seen], words: result.length, ...extra });
    // Every string of length 2n, to check the run and to count the waste.
    const valid = (s) => { let h = 0; for (const ch of s) if ((h += ch === "(" ? 1 : -1) < 0) return false; return h === 0; };
    const every = Array.from({ length: total }, (_, k) => k.toString(2).padStart(len, "0").replace(/0/g, "(").replace(/1/g, ")")), good = every.map(valid), goal = every.filter(valid);
    const show = goal[Math.floor(goal.length / 3)], bad = ")(" + "()".repeat(n - 1);

    push(0, [`Mọi chuỗi đúng từ ${n} cặp ngoặc`, `Every valid string of ${n} pair${n === 1 ? "" : "s"}`], [`Dùng <b>${n}</b> dấu ( và <b>${n}</b> dấu ). Mỗi dấu ) phải đóng một dấu ( đã mở trước nó. Hãy liệt kê mọi cách xếp.`, `Use <b>${n}</b> opening and <b>${n}</b> closing bracket${n === 1 ? "" : "s"}. Every ) must close a ( that came before it. List all the ways.`], { path: show });
    push(0, ["Nhìn chuỗi như một ngọn núi", "See the string as a mountain"], [`Dấu ( đi <b>lên</b>, dấu ) đi <b>xuống</b>. Chuỗi đúng là ngọn núi về lại mặt đất và <b>không lúc nào chui xuống đất</b>. Với n = ${n} có <b>${goal.length}</b> ngọn.`, `A ( goes <b>up</b>, a ) goes <b>down</b>. A valid string comes back to the ground and <b>never dips below it</b>. For n = ${n} there ${goal.length === 1 ? "is" : "are"} <b>${goal.length}</b>.`], { path: show, peaks: true });

    push(1, ["Sinh hết rồi lọc?", "Make them all, then filter?"], [`Mỗi chỗ có 2 lựa chọn, vậy có 2 mũ ${len} = <b>${total}</b> chuỗi, mỗi chấm là một chuỗi. Chỉ <b>${goal.length}</b> chuỗi đúng.`, `Each place has 2 choices, so there are 2 to the ${len} = <b>${total}</b> strings, one per dot. Only <b>${goal.length}</b> ${goal.length === 1 ? "is" : "are"} valid.`], { dots: true, path: show });
    push(1, ["Sai từ đầu thì không cứu được", "A bad start cannot be saved"], [`Bắt đầu bằng ) là núi đã chui xuống đất. Mọi chuỗi như vậy, cả <b>${total / 2}</b> chuỗi (viền đỏ), đều bỏ đi. Hãy <b>chặn ngay từ bước sai đầu tiên</b>.`, `Starting with ) puts us underground at once. All <b>${total / 2}</b> such strings (red rings) are wasted. Better to <b>stop at the first wrong move</b>.`], { dots: true, half: true, path: bad });

    push(2, ["Hai luật để luôn đúng", "Two rules keep it valid"], [`Thêm ( khi <b>chưa dùng hết ${n} dấu (</b>. Thêm ) khi <b>đang ở trên mặt đất</b>, tức số ) ít hơn số (. Chỉ đi những nhánh được phép.`, `Add ( while <b>fewer than ${n}</b> ${n === 1 ? "is" : "are"} used. Add ) only <b>above the ground</b>, that is while there are fewer ) than (. Walk only the allowed branches.`], { tree: true, lines: [11] });
    let popped = 0, backs = 0, ends = 0;
    const chips = (o, c) => [
      { c: o < n ? "g2" : "red", t: o < n ? [`thêm ( : ${o} &lt; ${n}, <strong>được</strong>`, `add ( : ${o} &lt; ${n}, <strong>yes</strong>`] : [`thêm ( : đã hết, <strong>không</strong>`, `add ( : none left, <strong>no</strong>`] },
      { c: c < o ? "g2" : "red", t: c < o ? [`thêm ) : ${c} &lt; ${o}, <strong>được</strong>`, `add ) : ${c} &lt; ${o}, <strong>yes</strong>`] : [`thêm ) : ${c} = ${o}, <strong>không</strong>`, `add ) : ${c} = ${o}, <strong>no</strong>`] },
    ];
    const backtrack = (o, c, quiet) => {
      if (path.length === len) {
        result.push(path.join(""));
        const rest = c - quiet;
        push(2, [`Chuỗi thứ ${result.length} đã xong`, `String number ${result.length} is done`], ends++
          ? [`Hết dấu ( nên chỉ còn cách đóng nốt ${rest} dấu ). Ghi lại <b>${path.join("")}</b>.`, `No ( left, so the remaining ${rest === 1 ? ") closes" : rest + " ) close"} everything. Write down <b>${path.join("")}</b>.`]
          : [`Đã dùng hết dấu (, nên phần còn lại chỉ có một cách: <b>đóng nốt</b> cho tới mặt đất. Ghi lại <b>${path.join("")}</b>.`, `All ( are used, so there is one way left: <b>close everything</b> down to the ground. Write down <b>${path.join("")}</b>.`], { tree: true, now: path.join(""), words: result.length, lines: [7, 8, 9, 1, 2] });
        return;
      }
      const go = (ch) => {
        const from = path.join(""), undo = popped;
        path.push(ch);
        seen.push(path.join(""));
        popped = 0;
        const o2 = o + (ch === "("), c2 = c + (ch === ")");
        // Once every ( is used, only ) can follow: those moves are shown as one step.
        const closing = ch === ")" && o === n;
        if (!closing) {
          const up = ch === "(";
          push(2, up ? ["Thêm (: đi lên", "Add (: go up"] : ["Thử nhánh ): đi xuống", "Try the ) branch: go down"], undo
            ? backs++ ? [`Bỏ ra ${undo} dấu, về lại <b>${from}</b>. Ở đó còn một lối chưa đi: thêm <b>${ch}</b>.`, `Take back ${undo} bracket${undo === 1 ? "" : "s"}, back to <b>${from}</b>. One way is still open there: add <b>${ch}</b>.`]
              : [`<b>Quay lại</b>: bỏ ra ${undo} dấu để về <b>${from}</b>, nơi vẫn còn được thêm ). Rồi đi tiếp từ đó.`, `<b>Go back</b>: take off ${undo} bracket${undo === 1 ? "" : "s"} to reach <b>${from}</b>, where a ) is still allowed. Then go on from there.`]
            : from ? [`Đang ở <b>${path.join("")}</b>. Luôn thử ( trước, khi vẫn còn dấu ( để dùng.`, `We are at <b>${path.join("")}</b>. We always try ( first, as long as one is left.`]
              : ["Ở mặt đất <b>không được</b> thêm ), nên dấu đầu tiên luôn là (.", "On the ground a ) is <b>not allowed</b>, so the first bracket is always (."],
            { tree: true, now: path.join(""), calc: chips(o2, c2), lines: up ? [3, 4, 5] : [6, 7, 8, 9] });
        }
        backtrack(o2, c2, closing ? quiet : c2);
        path.pop();
        popped++;
      };
      if (o < n) go("(");
      if (c < o) go(")");
    };
    backtrack(0, 0, 0);
    if (result.join() !== goal.join()) throw new Error("recorded run differs from filtering every string");

    push(3, ["Xong", "Done"], [`Có <b>${result.length}</b> chuỗi đúng, đi tới lá nào cũng được một chuỗi, <b>không phải lọc</b> và không trùng.`, `There ${result.length === 1 ? "is <b>1</b> valid string" : `are <b>${result.length}</b> valid strings`}. Every leaf is an answer, with <b>nothing to filter</b> and no repeats.`], { tree: true, lines: [12] });
    push(3, ["Chi phí", "Cost"], ["Số đáp án là số Catalan C, cỡ 4ⁿ chia cho n√n. Mỗi chuỗi dài 2n nên thời gian là <b>O(C · n)</b>. Ngoài đáp án, bộ nhớ chỉ <b>O(n)</b>.", "The number of answers is the Catalan number C, about 4ⁿ over n√n. Each string has length 2n, so the time is <b>O(C · n)</b>. Besides the answer, memory is just <b>O(n)</b>."], { tree: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng sinh hết rồi mới lọc. Hãy <b>chỉ đi những bước còn giữ cho phần đầu hợp lệ</b>, thì mọi đường đi đều tới đáp án.", "Do not generate everything and filter later. <b>Only take moves that keep the prefix valid</b>, and every path ends in an answer."], { tree: true });
    return { n, answer: result, good, steps };
  },

  draw(st, g, { n, answer, good }) {
    const { W } = g, phone = W < 640, len = 2 * n, tone = (ch) => ch === "(" ? "g0" : "g1";
    // The mountain of the current string.
    const mw = phone ? W : Math.min(360, W * .36), left = phone ? 0 : Math.max(0, (W - 1000) / 2), sx = Math.min(44, (mw - 70) / len), up = phone ? 19 : 34;
    const mx = left + mw / 2 - sx * len / 2, ground = (phone ? 20 : 34) + n * up;
    let h = 0;
    g.line("ground", mx - 14, ground, mx + sx * len + 14, ground, { c: "g2", w: 3 });
    g.text("gl", mx + sx * len + (n < 3 ? 22 : 14), n < 3 ? ground : ground + (phone ? 16 : 20), ["mặt đất", "ground"], { size: 14, c: "g2", a: n < 3 ? "start" : "end" });
    [...st.path].forEach((ch, k) => {
      const next = h + (ch === "(" ? 1 : -1), under = Math.min(h, next) < 0;
      g.line("m" + k, mx + k * sx, ground - h * up, mx + (k + 1) * sx, ground - next * up, { c: under ? "red" : tone(ch), w: 4, layer: 1 });
      h = next;
    });
    g.box("peak", mx + st.path.length * sx, ground - h * up, 12, 12, { r: 6, c: "ink", fill: "solid", layer: 2 });
    const sy = ground + (phone ? 42 : 58) + (phone ? 0 : 6);
    for (let k = 0; k < len; k++) {
      const ch = st.path[k];
      g.box("s" + k, mx + (k + .5) * sx, sy, sx - 5, 30, { t: ch || "", size: 19, bold: true, c: ch ? tone(ch) : "line", fill: ch ? "tint" : "none", dash: !ch });
    }
    const top = phone ? sy + 38 : 24, x0 = phone ? 0 : left + mw + 30, x1 = phone ? W : W - left, cx = (x0 + x1) / 2;

    // All the answers as small mountains.
    if (st.peaks) answer.forEach((s, k) => {
      const cols = Math.min(3, answer.length), w = Math.min(150, (x1 - x0) / cols - 10), u = w / len, row = Math.floor(k / cols), inRow = Math.min(cols, answer.length - row * cols);
      const bx = cx + (k % cols - (inRow - 1) / 2) * (w + 10) - w / 2, by = top + 60 + row * 98;
      let y = 0;
      g.line("pg" + k, bx, by, bx + w, by, { c: "g2", w: 2 });
      [...s].forEach((ch, q) => { const z = y + (ch === "(" ? 1 : -1); g.line(`p${k}-${q}`, bx + q * u, by - y * 17, bx + (q + 1) * u, by - z * 17, { c: tone(ch), w: 3, layer: 1 }); y = z; });
      g.text("pt" + k, bx + w / 2, by + 16, s, { size: 15, bold: true, c: "ink" });
    });

    // One dot for every string of length 2n.
    if (st.dots) {
      const side = 2 ** n, p = phone ? 24 : 28, y0 = top + 24;
      good.forEach((ok, k) => {
        const lost = st.half && k >= good.length / 2, x = cx + (k % side - (side - 1) / 2) * p, y = y0 + Math.floor(k / side) * p;
        g.box("q" + k, x, y, ok ? 18 : 14, ok ? 18 : 14, { r: ok ? 4 : 7, c: ok ? "g2" : lost ? "red" : "soft", fill: ok ? "solid" : "none", t: ok ? "✓" : "", size: 13, edge: 2, dim: st.half && !lost && !ok && .5 });
      });
      g.text("ql", cx, top, st.half ? ["viền đỏ: bắt đầu bằng )", "red rings: they start with )"] : ["ô ✓: chuỗi đúng", "✓ boxes: valid strings"], { size: 14, c: st.half ? "red" : "g2", bold: true });
    }

    const gap = phone ? 35 : 43, y0 = phone ? top + 14 : top, low = y0 + gap * len;
    if (st.tree) {
      const pitch = Math.min(120, (x1 - x0) / answer.length), r = phone ? 12 : 14, at = (s) => {
        const own = answer.map((w, k) => w.startsWith(s) ? k : -1).filter((k) => k >= 0);
        return cx + ((own[0] + own[own.length - 1]) / 2 - (answer.length - 1) / 2) * pitch;
      };
      g.box("root", cx, y0, 14, 14, { r: 7, c: "soft", fill: "solid" });
      const nodes = new Set(answer.flatMap((w) => [...w].map((_, k) => w.slice(0, k + 1))));
      nodes.forEach((s) => {
        const i = s.length, x = at(s), y = y0 + gap * i, px = at(s.slice(0, -1)), known = st.seen.includes(s), on = known && st.now?.startsWith(s), len0 = Math.hypot(x - px, gap), ux = (x - px) / len0, uy = gap / len0, pr = i > 1 ? r : 7;
        g.line((known ? "e" : "o") + s, px + ux * pr, y - gap + uy * pr, x - ux * r, y - uy * r, known ? { c: on ? "red" : tone(s[i - 1]), w: on ? 4 : 2 } : { c: "soft", w: 1, dim: true });
        g.box((known ? "n" : "m") + s, x, y, r * 2, r * 2, known ? { t: s[i - 1], size: 17, bold: true, r, c: s === st.now ? "red" : tone(s[i - 1]), fill: "tint", on } : { r, c: "soft", fill: "none", dash: true, dim: true });
        if (i === len && known) g.text("w" + s, x, y + r + 14, s, { size: phone ? 15 : 17, bold: true, c: s === st.now ? "red" : "g2" });
      });
      g.text("count", phone ? 4 : left + mw / 2, phone ? y0 : sy + 48, [`đã ghi ${st.words}`, `${st.words} written down`], { size: 15, bold: true, c: "g2", a: phone ? "start" : "middle" });
    }
    g.text("floor", 0, low + 24, "");
  },
};
