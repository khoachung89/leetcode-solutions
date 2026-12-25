const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 93, Restore IP Addresses. The digits are cut into four parts, one at a time; a table shows the three possible lengths of every part, which one is in use and which are rejected, and how many digits are left. Viewers play, pause, step or scrub, switch language, change speed and try random digit strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["25525511135"] },
    zeros: { name: ["Có số 0", "With zeros"], input: ["101023"] },
    none: { name: ["Không có đáp án", "No answer"], input: ["000256"] },
  },
  random() {
    const pick = () => String([0, 1 + Math.floor(Math.random() * 9), 10 + Math.floor(Math.random() * 90), 100 + Math.floor(Math.random() * 156)][Math.floor(Math.random() * 4)]);
    return [Array.from({ length: 4 }, pick).join("")];
  },
  code: [
    "def backtrack(start):",
    "    left = 4 - len(parts)",
    "    remaining = len(s) - start",
    "    if left == 0:",
    "        if remaining == 0: result.append('.'.join(parts))",
    "        return",
    "    if remaining < left or remaining > 3 * left: return",
    ["    for length in 1, 2, 3:  # dừng khi hết chuỗi", "    for length in 1, 2, 3:  # stop when s runs out"],
    "        piece = s[start:start + length]",
    "        if piece == '0…' or int(piece) > 255: break",
    "        parts.append(piece)",
    "        backtrack(start + length)",
    "        parts.pop()",
  ],

  record([s]) {
    const n = s.length, steps = [], result = [], parts = [], cols = [[], [], [], []], dots = (p) => p.join(".") || "…", dg = (k) => `${k} digit${k === 1 ? "" : "s"}`;
    const snap = (extra) => ({ parts: [...parts], cols: cols.map((c) => c.map((x) => ({ ...x }))), found: [...result], ...extra });
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...snap(extra) });
    // Independent check: put three dots in every possible way, then test the four parts.
    const all = [], good = (p) => p.length > 0 && p.length < 4 && String(Number(p)) === p && Number(p) < 256;
    let ways = 0;
    for (let a = 1; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) { ways++; const p = [s.slice(0, a), s.slice(a, b), s.slice(b, c), s.slice(c)]; if (p.every(good)) all.push(p.join(".")); }

    push(0, ["Địa chỉ IP bị mất dấu chấm", "An IP address lost its dots"], [`Chuỗi này có <b>${n}</b> chữ số. Hãy đặt lại <b>3 dấu chấm</b> để thành 4 phần, và tìm <b>mọi cách</b> đúng.`, `This string has <b>${dg(n)}</b>. Put back <b>3 dots</b> to make 4 parts, and find <b>every</b> valid way.`], { view: "line" });
    push(0, ["Thế nào là một phần đúng?", "What makes a part valid?"], ["Mỗi phần là số từ <b>0 đến 255</b> và không có <b>số 0 thừa</b> ở đầu. Riêng số 0 đứng một mình thì được.", "Each part is a number from <b>0 to 255</b> with no <b>extra zero</b> in front. A single 0 on its own is fine."], { view: "rules" });
    if (ways) {
      const p = [s[0], s[1], s[2], s.slice(3)], bad = p.findIndex((x) => !good(x));
      push(1, ["Đặt chấm bừa rồi kiểm tra?", "Place dots anywhere, then check?"], [`Có ${n - 1} khe, chọn 3 khe để đặt chấm: <b>${ways}</b> cách. Hình là cách đầu tiên: ${bad < 0 ? "bốn phần đều đúng." : `phần <b>${p[bad]}</b> sai.`}`, `There ${n === 2 ? "is" : "are"} ${n - 1} gaps and 3 of them get a dot: <b>${ways}</b> way${ways === 1 ? "" : "s"}. The first one is shown: ${bad < 0 ? "all four parts are valid." : `<b>${p[bad]}</b> is not valid.`}`], { view: "line", parts: p, wrong: bad });
      push(1, ["Kiểm tra sau cùng là quá muộn", "Checking at the end is too late"], [`Số cách đúng: <b>${all.length}</b> trên ${ways}. Chỉ một phần sai ở đầu đã làm <b>cả nhóm cách cắt</b> phía sau hỏng theo.`, `Valid ways: <b>${all.length}</b> out of ${ways}. One bad part near the front spoils <b>a whole group of cuts</b> behind it.`], { view: "line", parts: p, wrong: bad });
    } else push(1, ["Đặt chấm bừa rồi kiểm tra?", "Place dots anywhere, then check?"], [`Chỉ có ${n - 1} khe, không đủ chỗ cho 3 dấu chấm. Nên <b>đếm chữ số trước</b> thay vì cứ thử.`, `There are only ${n - 1} gaps, not enough for 3 dots. Better to <b>count the digits first</b> than to just try.`], { view: "line" });

    push(2, ["Ý tưởng: cắt từng phần một", "Idea: cut one part at a time"], ["Mỗi phần chỉ có <b>3 độ dài</b> để thử: 1, 2 hoặc 3 chữ số. Kiểm tra ngay khi cắt. Bế tắc thì <b>quay lại</b> đổi lựa chọn gần nhất.", "Each part has just <b>3 lengths</b> to try: 1, 2 or 3 digits. Check at once. When stuck, <b>go back</b> and change the latest choice."], { idea: true, lines: [7, 8] });
    push(2, ["Đếm chữ số còn lại", "Count the digits left"], ["Mỗi phần còn thiếu cần 1 đến 3 chữ số. Còn lại <b>quá ít hay quá nhiều</b> thì bỏ ngay, không cần cắt tiếp.", "Every missing part needs 1 to 3 digits. With <b>too few or too many</b> left, give up at once without cutting further."], { idea: true, lines: [1, 2, 6] });

    let events = 0;
    const list = [];
    const event = (kind, title, text, extra) => { events++; list.push({ kind, step: { part: 2, title, text, ...snap(extra) } }); };
    const back = (start) => {
      const left = 4 - parts.length, remaining = n - start, mine = parts.length;
      if (remaining < left || remaining > 3 * left) {
        if (mine) cols[mine - 1].at(-1).st = "bad";
        const few = remaining < left;
        event("dead", mine ? [`${dots(parts)}: ${few ? "còn quá ít" : "còn quá nhiều"}`, `${dots(parts)}: too ${few ? "few" : "many"} left`] : [few ? "Quá ít chữ số" : "Quá nhiều chữ số", few ? "Too few digits" : "Too many digits"],
          [`Còn <b>${remaining}</b> chữ số cho ${left} phần, mà chỉ được từ ${left} đến ${3 * left}. ${mine ? "Quay lại." : "Dừng ngay từ đầu."}`, `<b>${dg(remaining)}</b> left for ${left} part${left > 1 ? "s" : ""}, but only ${left} to ${3 * left} will do. ${mine ? "Go back." : "Stop right at the start."}`], { count: [remaining, left, true], lines: [1, 2, 6] });
        if (mine) cols[mine - 1].at(-1).st = "bad";
        return;
      }
      if (!events && mine) event("place", [`Phần ${mine}: lấy ${parts.at(-1)}`, `Part ${mine}: take ${parts.at(-1)}`], [`<b>${parts.at(-1)}</b> hợp lệ. Còn ${remaining} chữ số cho ${left} phần, vẫn đủ, nên cắt tiếp phần ${mine + 1}.`, `<b>${parts.at(-1)}</b> is valid. ${dg(remaining)} left for ${left} part${left > 1 ? "s" : ""} can still work, so go on to part ${mine + 1}.`], { count: [remaining, left, false], lines: [6, 7, 8, 10, 11] }), events--;
      for (let len = 1; len <= 3 && start + len <= n; len++) {
        const piece = s.slice(start, start + len), zero = len > 1 && piece[0] === "0", last = left === 1, rest = remaining - len;
        if (zero || Number(piece) > 255) {
          cols[mine].push({ t: piece, st: "bad" });
          const longer = len < 3 && start + len < n;
          event("dead", zero ? [`${piece} có số 0 thừa`, `${piece} has an extra zero`] : [`${piece} lớn hơn 255`, `${piece} is above 255`],
            [`${parts.length ? `Sau ${dots(parts)}, phần` : "Phần"} ${mine + 1} không thể là <b>${piece}</b>.${longer ? " Lấy dài hơn thì vẫn bắt đầu bằng 0, nên thôi luôn." : ""} Quay lại.`, `${parts.length ? `After ${dots(parts)}, part` : "Part"} ${mine + 1} cannot be <b>${piece}</b>.${longer ? " A longer piece starts with 0 too, so skip it." : ""} Go back.`], { bad: [start, len], lines: [8, 9] });
          break;
        }
        cols[mine].push({ t: piece, st: "on" });
        parts.push(piece);
        if (!last) back(start + len);
        else if (!rest) {
          result.push(parts.join("."));
          cols[mine].at(-1).st = "ok";
          event("ok", [`Tìm được: ${dots(parts)}`, `Found: ${dots(parts)}`], [`Đủ 4 phần và dùng hết chữ số.${len > 1 ? ` Phần cuối phải lấy <b>trọn ${len} chữ số</b> còn lại, ngắn hơn thì thừa.` : ""} Ghi lại, rồi quay lại tìm tiếp.`, `Four parts and every digit is used.${len > 1 ? ` The last part must take <b>all ${len} digits</b> left, a shorter one leaves some over.` : ""} Write it down, then go back for more.`], { fresh: true, lines: [3, 4] });
        }
        parts.pop();
        if (cols[mine].at(-1).st !== "bad") cols[mine].at(-1).st = "done";
      }
      cols[mine] = [];
    };
    back(0);
    // Long searches: show the first events, then only the answers.
    const most = 13;
    let skipped = 0;
    list.forEach((e, k) => {
      if (list.length > 20 && k >= most && e.kind !== "ok") { skipped++; return; }
      if (skipped) e.step.text = [`(Tua nhanh qua ${skipped} ngõ cụt.) ` + e.step.text[0], `(Skipped ${skipped} dead end${skipped > 1 ? "s" : ""}.) ` + e.step.text[1]];
      skipped = 0;
      steps.push(e.step);
    });
    if ([...result].sort().join() !== all.sort().join()) throw new Error("recorded run differs from trying all dots");

    push(3, [result.length === 1 ? "Có 1 địa chỉ" : `Có ${result.length} địa chỉ`, `${result.length} address${result.length === 1 ? "" : "es"}`], result.length ? [`Đã thử hết mọi hướng. Danh sách đầy đủ nằm trong hình${skipped ? ` (đã bỏ qua ${skipped} ngõ cụt cuối)` : ""}.`, `Every direction has been tried. The full list is in the picture${skipped ? ` (the last ${skipped} dead end${skipped > 1 ? "s were" : " was"} skipped)` : ""}.`] : ["Mọi hướng đều bế tắc, nên trả về <b>danh sách rỗng</b>.", "Every direction is a dead end, so the result is <b>an empty list</b>."], { view: "end" });
    push(3, ["Chi phí", "Cost"], ["4 phần, mỗi phần tối đa 3 độ dài: nhiều nhất 3 × 3 × 3 × 3 = <b>81</b> cách. Đó là hằng số, nên thời gian <b>O(1)</b>.", "4 parts with at most 3 lengths each: 3 × 3 × 3 × 3 = <b>81</b> ways at most. That is a constant, so the time is <b>O(1)</b>."], { view: "end" });
    push(3, ["Điều nên nhớ", "What to remember"], ["Quay lui: chọn, đi tiếp, rồi bỏ chọn. Hãy <b>kiểm tra sớm</b> để cắt bỏ cả nhánh thay vì từng kết quả.", "Backtracking: choose, go on, then undo. <b>Check early</b>, so you drop a whole branch rather than one result at a time."], { view: "end" });
    return { s, n, answer: result, steps };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g, phone = W < 500, gap = phone ? 12 : 20, c = Math.min(phone ? 38 : 46, (W - 8 - 3 * gap) / n), COL = ["g0", "g1", "g2", "g3"], y = 48;
    const len = st.parts.map((p) => p.length), cuts = len.map((_, k) => len.slice(0, k + 1).reduce((a, b) => a + b, 0)).filter((x) => x < n), x0 = W / 2 - (n * c + cuts.length * gap) / 2, X = (i) => x0 + (i + .5) * c + cuts.filter((k) => k <= i).length * gap;
    const owner = (i) => { let k = 0, t = 0; for (; k < len.length; k++) { t += len[k]; if (i < t) return k; } return -1; };
    [...s].forEach((ch, i) => {
      const o = owner(i), bad = st.bad && i >= st.bad[0] && i < st.bad[0] + st.bad[1] || o >= 0 && o === st.wrong;
      g.box("s" + i, X(i), y, c - 3, c - 3, { t: ch, size: Math.min(22, c * .56), c: bad ? "red" : o >= 0 ? COL[o] : "line", fill: bad || o >= 0 ? "tint" : "pane", on: bad });
    });
    cuts.forEach((k) => g.box("dot" + k, (X(k - 1) + X(k)) / 2, y + c / 2 - 6, 8, 8, { c: "ink", fill: "solid", r: 4 }));
    let from = 0;
    len.forEach((l, k) => { const a = X(from), b = X(from + l - 1); from += l; g.text("pn" + k, (a + b) / 2, y - c / 2 - 13, l * c < 48 ? String(k + 1) : [`phần ${k + 1}`, `part ${k + 1}`], { size: 14, c: k === st.wrong ? "red" : COL[k], bold: true }); });
    const y1 = y + c / 2 + 26;
    if (st.view === "line") return;
    if (st.view === "rules") {
      const w = phone ? 76 : 110, rules = [["0", 1, ["số 0 đơn", "single 0"]], ["255", 1, ["lớn nhất", "largest"]], ["256", 0, ["> 255", "> 255"]], ["01", 0, ["0 thừa", "extra 0"]]], X2 = (k) => W / 2 + (k - 1.5) * (w + 8);
      rules.forEach(([t, ok, why], k) => { const col = ok ? "g2" : "red"; g.box("r" + k, X2(k), y1 + 44, w, 42, { t, size: 20, c: col, fill: "tint", on: true }); g.text("rm" + k, X2(k), y1 + 10, ok ? "✓" : "✗", { c: col, bold: true, size: 18 }); g.text("rw" + k, X2(k), y1 + 82, why, { size: 14, c: col }); });
      return;
    }
    const side = W > 900, cw = Math.min(phone ? 66 : 92, (W - 40) / 4), cg = phone ? 18 : 40, tw = 4 * cw + 3 * cg, h = 32, end = st.view === "end";
    const lw = 190, left = side ? W / 2 - (tw + 70 + lw) / 2 : (W - tw) / 2, CX = (k) => left + cw / 2 + k * (cw + cg), top = y1 + 62, CY = (r) => top + r * (h + 8);
    if (st.count) { const [r, k, bad] = st.count; g.text("count", W / 2, y1, [`còn ${r} chữ số cho ${k} phần (được ${k} đến ${3 * k})`, `${r} left for ${k} part${k > 1 ? "s" : ""} (${k} to ${3 * k} allowed)`], { size: 15, c: bad ? "red" : "ink", bold: true }); }
    if (!end) for (let k = 0; k < 4; k++) {
      g.text("ch" + k, CX(k), top - h / 2 - 16, [`phần ${k + 1}`, `part ${k + 1}`], { size: 15, c: COL[k], bold: true });
      for (let r = 0; r < 3; r++) {
        const x = st.cols[k][r], bad = x?.st === "bad", on = x?.st === "on" || x?.st === "ok";
        g.box(`c${k},${r}`, CX(k), CY(r), cw, h, { t: x ? (bad ? "✗ " : x.st === "ok" ? "✓ " : "") + x.t : st.idea ? [`${r + 1} chữ số`, `${r + 1} digit${r ? "s" : ""}`] : "", size: st.idea ? 14 : 17, c: bad ? "red" : on ? COL[k] : "line", fill: on ? "tint" : bad ? "none" : "pane", on, dim: x?.st === "done" ? .5 : false, dash: !x });
      }
      const r = st.cols[k].findIndex((x) => x.st === "on"), q = k < 3 ? st.cols[k + 1].length - 1 : -1;
      if (r >= 0 && q >= 0) g.line("l" + k, CX(k) + cw / 2 + 2, CY(r), CX(k + 1) - cw / 2 - 3, CY(q), { arrow: true, c: COL[k], w: 2.5 });
    }
    // The addresses found so far; the space for all of them is kept from the start.
    const per = phone ? 2 : side ? answer.length > 7 ? 2 : 1 : 3, lx = side && !end ? left + tw + 70 : W / 2 - per * 150 / 2, ly = end ? y1 + 14 : side ? top - h / 2 - 16 : CY(2) + h / 2 + 24, pw = side && !end && per === 2 ? 118 : 150;
    g.text("fh", lx, ly, [`đã tìm được: ${st.found.length}`, `found: ${st.found.length}`], { a: "start", size: 15, bold: true, c: "ink" });
    st.found.forEach((t, k) => g.text("f" + t, lx + (k % per) * pw, ly + 26 + Math.floor(k / per) * 24, t, { a: "start", size: 16, c: st.fresh && k === st.found.length - 1 ? "red" : "ink", bold: st.fresh && k === st.found.length - 1 }));
    g.text("floor", 0, (side && !end ? CY(2) + 8 : ly + 26 + Math.floor((answer.length - 1) / per) * 24), "");
  },
};
