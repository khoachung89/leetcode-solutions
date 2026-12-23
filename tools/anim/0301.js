const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 301, Remove Invalid Parentheses. Brackets draw a mountain that climbs on ( and falls on ), and a backtracking walk drops and restores brackets until every shortest repair is found. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a backtracking visualizer for balanced parentheses.",
  limit: 30,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["()())()"] },
    letters: { name: ["Có chữ cái", "With letters"], input: ["(a)())()"] },
    both: { name: ["Thừa cả hai loại", "Both kinds spare"], input: [")(a)(()"] },
  },
  random() {
    for (;;) {
      const s = Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => "(())a"[Math.floor(Math.random() * 5)]).join("");
      const run = this.record([s]);
      if (run.L + run.R > 0 && run.steps.length <= 36 && run.answer.length <= 6) return [s];
    }
  },
  code: [
    "def dfs(i, balance, rm_left, rm_right):",
    "    if i == len(s):",
    "        if balance == rm_left == rm_right == 0:",
    '            result.add("".join(path))',
    "        return",
    ['    if s[i] == "(" and rm_left:     # thử xoá', '    if s[i] == "(" and rm_left:     # try dropping'],
    "        dfs(i + 1, balance, rm_left - 1, rm_right)",
    '    if s[i] == ")" and rm_right:',
    "        dfs(i + 1, balance, rm_left, rm_right - 1)",
    ['    if s[i] == ")" and balance == 0: return', '    if s[i] == ")" and balance == 0: return'],
    ["    path.append(s[i])               # thử giữ", "    path.append(s[i])               # try keeping"],
    "    dfs(i + 1, balance + delta(s[i]), rm_left, rm_right)",
    "    path.pop()",
  ],

  record([s]) {
    const n = s.length, steps = [], b = [...s].filter((c) => "()".includes(c)).length, found = [];
    let state = Array(n).fill("k"), upto = n;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, state: [...state], upto, found: [...found], ...extra });
    const word = (x) => x ? `<b>${x}</b>` : null;

    // The scan: which ")" close nothing, how many "(" stay open.
    let open = 0, R = 0;
    const stack = [], bad = [], after = [];
    [...s].forEach((c, i) => { if (c === "(") { open++; stack.push(i); } else if (c === ")") { if (open) { open--; stack.pop(); } else { R++; bad.push(i); } } after.push(open); });
    const L = open, total = L + R, debt = (l, r) => [{ c: "g0", t: [`Còn phải xoá ( : <strong>${l}</strong>`, `( still to drop: <strong>${l}</strong>`] }, { c: "g1", t: [`Còn phải xoá ) : <strong>${r}</strong>`, `) still to drop: <strong>${r}</strong>`] }];

    push(0, ["Xoá ít nhất để ngoặc cân bằng", "Drop as few as possible"], [`Chuỗi ${word(s)} có ${b} dấu ngoặc. Xoá <b>ít dấu nhất</b> sao cho mọi ngoặc đều có cặp, và liệt kê <b>mọi</b> kết quả khác nhau. Chữ cái giữ nguyên.`, `The string ${word(s)} has ${b} bracket${b === 1 ? "" : "s"}. Drop <b>as few as possible</b> so that all are paired, and list <b>every</b> distinct result. Letters stay.`]);
    push(0, ["Nhìn ngoặc như một dãy núi", "See brackets as a mountain"], ["Dấu <b>(</b> đi lên một bậc, dấu <b>)</b> đi xuống một bậc. Cân bằng nghĩa là <b>không bao giờ xuống dưới mặt đất</b> và cuối cùng về đúng mặt đất.", "A <b>(</b> climbs one step, a <b>)</b> goes down one. Balanced means <b>never below the ground</b>, and back on the ground at the end."], { raw: true });

    push(1, ["Thử mọi cách xoá?", "Try every way to drop?"], [`Mỗi dấu ngoặc có thể xoá hoặc giữ: 2^${b} = <b>${2 ** b}</b> cách với chuỗi này. Với 20 dấu ngoặc là hơn một triệu, mà đa số xoá sai số lượng.`, `Each bracket is dropped or kept: 2^${b} = <b>${2 ** b}</b> way${b ? "s" : ""} for this string. With 20 brackets it is over a million, and most drop the wrong number.`], { raw: true });
    for (const i of [...bad, ...stack]) state[i] = "d";
    const naive = [...s].filter((_, i) => state[i] === "k").join("");
    const greedy = { state: [...state] };
    state = Array(n).fill("k");

    // The real walk, with one step for each drop, return and leaf.
    const events = [], seen = new Set();
    const now = Array(n).fill(null), snap = (type, i, extra) => events.push({ type, i, state: now.map((x) => x || "k"), found: [...seen], ...extra });
    const dfs = (i, bal, l, r, path) => {
      if (i === n) {
        const ok = !bal && !l && !r, again = ok && seen.has(path);
        if (ok) seen.add(path);
        snap(ok ? again ? "again" : "found" : "owe", i, { path, l, r });
        return;
      }
      const c = s[i], can = c === "(" && l > 0 || c === ")" && r > 0;
      if (can) {
        now[i] = "d";
        snap("drop", i, { l: l - (c === "("), r: r - (c === ")") });
        dfs(i + 1, bal, l - (c === "("), r - (c === ")"), path);
      }
      if (c === ")" && !bal) { now[i] = "x"; snap(can ? "cannot" : "dead", i, { l, r }); now[i] = null; return; }
      now[i] = "k";
      if (can) snap("keep", i, { l, r });
      dfs(i + 1, bal + (c === "(" ? 1 : c === ")" ? -1 : 0), l, r, path + c);
      now[i] = null;
    };
    dfs(0, 0, L, R, "");
    const answer = [...seen];

    push(1, ["Chỉ xoá những dấu bị lẻ?", "Drop only the unpaired ones?"], !total ? ["Chuỗi này không có dấu lẻ nào. Nếu có, xoá đúng những dấu lẻ chỉ cho <b>một</b> đáp án, trong khi đề hỏi tất cả.", "No bracket is unpaired here. If some were, dropping just those would give only <b>one</b> answer, while the task wants all."]
      : answer.length > 1 ? [`Xoá đúng những dấu không có cặp được ${word(naive) || "chuỗi rỗng"}. Đúng, nhưng <b>còn thiếu</b>: chuỗi này có tới ${answer.length} đáp án.`, `Dropping exactly the unpaired ones gives ${word(naive) || "the empty string"}. Correct, but <b>not all</b>: this string has ${answer.length} answers.`]
        : [`Xoá đúng những dấu không có cặp được ${word(naive) || "chuỗi rỗng"}. Ở đây đó là đáp án duy nhất, nhưng nhiều chuỗi khác có <b>nhiều đáp án</b> và cách này bỏ sót.`, `Dropping exactly the unpaired ones gives ${word(naive) || "the empty string"}. Here it is the only answer, but many strings have <b>several</b>, and this way misses them.`], greedy);

    push(2, ["Biết trước phải xoá bao nhiêu", "Know how many to drop first"], ["Đi một lượt từ trái sang phải là biết <b>chính xác</b> số dấu ( và số dấu ) phải xoá. Khi đó chỉ còn chọn <b>dấu nào</b>.", "One walk from left to right tells <b>exactly</b> how many ( and how many ) must go. Then we only choose <b>which ones</b>."], { upto: 0, lines: [] });
    for (const [k, i] of bad.entries()) push(2, ["Dấu ) này không đóng được gì", "This ) closes nothing"], [`Đang ở mặt đất mà gặp ) thì sẽ rơi xuống dưới. Vậy phải xoá một dấu <b>)</b>: đếm được ${k + 1}.`, `We stand on the ground and meet a ), which would take us below. So one <b>)</b> must go: ${k + 1} so far.`], { state: [...s].map((_, j) => bad.slice(0, k + 1).includes(j) ? "b" : "k"), upto: i + 1, calc: debt("?", k + 1) });
    push(2, L ? [`Cuối chuỗi còn ở độ cao ${L}`, `We end at height ${L}`] : ["Cuối chuỗi về đúng mặt đất", "We end on the ground"], [`Còn ${L} dấu ( chưa đóng, và ${R} dấu ) đã rơi. Phải xoá đúng <b>${L} dấu (</b> và <b>${R} dấu )</b>${total ? ", không thể ít hơn." : ": không cần xoá gì."}`, `${L} ( ${L === 1 ? "is" : "are"} still open, and ${R} ) had nothing to close. We must drop exactly <b>${L} (</b> and <b>${R} )</b>${total ? ", never fewer." : ": nothing at all."}`], { state: [...s].map((_, j) => bad.includes(j) ? "b" : "k"), upto: n, height: L, calc: debt(L, R) });
    push(2, ["Đi từng dấu: xoá hoặc giữ", "Bracket by bracket: drop or keep"], ["Còn nợ thì <b>thử xoá trước</b>, rồi quay lại <b>thử giữ</b>. Bỏ ngay nhánh nào giữ một dấu ) khi đang ở mặt đất.", "While we still owe drops, <b>try dropping first</b>, then come back and <b>try keeping</b>. Give up at once if a ) would be kept on the ground."], { upto: 0, calc: debt(L, R), lines: [0] });
    for (const e of events) {
      const c = s[e.i], extra = { state: e.state, upto: Math.min(n, e.i + 1), found: e.found, at: e.i < n ? e.i : undefined, calc: debt(e.l, e.r) }, w = word(e.path) || "∅";
      if (e.type === "drop") push(2, [`Thử xoá dấu ${c} ở vị trí ${e.i + 1}`, `Try dropping the ${c} at place ${e.i + 1}`], [`Vẫn còn nợ dấu ${c} nên được xoá nó. Núi đi ngang qua chỗ này. ${e.l + e.r ? `Còn nợ ${e.l + e.r} dấu.` : "Đã trả hết nợ, phần sau phải giữ nguyên."}`, `We still owe a ${c}, so it may go. The path stays level here. ${e.l + e.r ? `${e.l + e.r} more to drop.` : "The debt is paid; everything after this stays."}`], { ...extra, lines: c === "(" ? [5, 6] : [7, 8] });
      else if (e.type === "keep") push(2, [`Quay lại, giữ dấu ${c} ở vị trí ${e.i + 1}`, `Go back, keep the ${c} at place ${e.i + 1}`], ["Nhánh xoá nó đã xem xong. Trả nó về chỗ cũ và để dành món nợ cho một dấu phía sau.", "The branch without it is finished. Put it back and save the debt for a later bracket."], { ...extra, lines: [10, 11] });
      else if (e.type === "cannot") push(2, [`Dấu ) ở vị trí ${e.i + 1} không giữ được`, `The ) at place ${e.i + 1} cannot stay`], ["Đang ở mặt đất, giữ dấu ) là rơi xuống dưới. Vậy chỉ có cách xoá nó, đã thử xong. <b>Lùi lại</b>.", "We are on the ground, so keeping this ) would fall below. Dropping was the only way, and that is done. <b>Step back</b>."], { ...extra, lines: [9] });
      else if (e.type === "dead") push(2, [`Dấu ) ở vị trí ${e.i + 1} kéo ta xuống dưới`, `The ) at place ${e.i + 1} falls below`], ["Đã ở mặt đất mà không còn được xoá dấu ) nào nữa. Nhánh này <b>hỏng</b>, dừng ngay tại đây.", "We are on the ground and have no ) left to drop. This branch <b>fails</b>, so stop right here."], { ...extra, lines: [9] });
      else if (e.type === "owe") push(2, ["Hết chuỗi mà vẫn còn nợ", "The end, but still in debt"], [`Còn ${e.l + e.r} dấu phải xoá mà chuỗi đã hết. Nhánh này <b>không tính</b>.`, `${e.l + e.r} more should have been dropped, but the string has ended. This branch <b>does not count</b>.`], { ...extra, lines: [1, 4], fail: true });
      else push(2, e.type === "found" ? ["Tìm được một đáp án", "Found an answer"] : ["Lại đúng chuỗi đã có", "The same string again"], e.type === "found" ? [`Hết chuỗi, về đúng mặt đất, nợ đã trả hết. Ghi lại ${w}.`, `The string ends on the ground with the debt paid. Record ${w}.`] : [`Xoá dấu khác nhưng vẫn ra ${w}. Tập hợp (set) chỉ giữ <b>một bản</b>.`, `Different brackets were dropped, yet we get ${w} again. The set keeps <b>one copy</b>.`], { ...extra, lines: [1, 2, 3], hit: e.path });
    }

    found.push(...answer);
    const look = { summary: true, upto: n };
    push(3, answer.length > 1 ? [`${answer.length} đáp án`, `${answer.length} answers`] : ["Một đáp án", "One answer"], [`Đã thử hết mọi nhánh. ${total ? `Mỗi đáp án xoá đúng <b>${total}</b> dấu ngoặc.` : "Chuỗi vốn đã cân bằng nên giữ nguyên."}`, `Every branch has been tried. ${total ? `${answer.length > 1 ? "Each answer drops" : "The answer drops"} exactly <b>${total}</b> bracket${total === 1 ? "" : "s"}.` : "The string was balanced already, so it stays as it is."}`], look);
    push(3, ["Chi phí", "Cost"], ["Xấu nhất vẫn là <b>O(2ⁿ · n)</b>, vì có thể có rất nhiều đáp án. Nhưng biết trước số dấu phải xoá giúp <b>cắt phần lớn</b> các nhánh. Độ sâu đệ quy O(n).", "The worst case is still <b>O(2ⁿ · n)</b>, since there can be very many answers. But knowing the counts in advance <b>cuts most</b> branches. Recursion depth is O(n)."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trước khi quay lui, hãy <b>đếm xem phải trả giá bao nhiêu</b>. Con số đó vừa bảo đảm đáp án là tối thiểu, vừa cho biết khi nào nên dừng.", "Before backtracking, <b>count what you must pay</b>. That number guarantees the answers are minimal and tells you when to stop."], look);
    // How high and how low the mountain ever gets, for the scale of the picture.
    let high = 1, low = -1;
    for (const e of steps) {
      let h = 0;
      for (let i = 0; i < e.upto; i++) { if (e.raw || !"db".includes(e.state[i])) h += s[i] === "(" ? 1 : s[i] === ")" ? -1 : 0; high = Math.max(high, h); low = Math.min(low, h); }
    }
    return { s, n, L, R, answer, steps, high, low };
  },

  draw(st, g, { s, n, answer, high, low }) {
    const { W } = g, phone = W < 500, pitch = Math.min(phone ? 44 : 76, (W - 30) / Math.max(n, 1)), c = Math.min(phone ? 38 : 50, pitch - 5), x0 = (W - pitch * n) / 2 + 8, X = (i) => x0 + (i + .5) * pitch, y0 = c / 2 + 22;
    const color = (ch) => ch === "(" ? "g0" : ch === ")" ? "g1" : "soft";
    // Heights: raw follows every bracket, otherwise dropped (d), spare (b) and forbidden (x) ones stay level.
    let h = 0;
    const unit = Math.min(phone ? 38 : 46, (phone ? 150 : 180) / (high - low)), ground = y0 + c / 2 + 34 + high * unit, bottom = ground - low * unit;
    [...s].forEach((ch, i) => {
      const x = st.state[i], drop = x === "d", bad = x === "b" || x === "x", hot = st.at === i, reached = i < st.upto;
      g.box("c" + i, X(i), y0 - (drop && reached ? 14 : 0), c, c, { t: ch, size: c * .52, c: reached && (drop || bad) ? "red" : reached ? color(ch) : "line", fill: reached && !drop && "()".includes(ch) ? "tint" : "pane", dash: drop && reached, on: hot || bad && reached, dim: reached ? drop && !hot && .55 : .6 });
      g.text("i" + i, X(i), y0 + c / 2 + 13, i + 1, { size: 13, c: hot ? "red" : "soft", bold: hot });
      if (drop && reached) g.line("cut" + i, X(i) - c * .3, y0 - 14 + c * .3, X(i) + c * .3, y0 - 14 - c * .3, { c: "red", w: 3, layer: 2 });
    });
    if (!n) g.text("none", W / 2, y0, ["chuỗi rỗng", "empty string"]);
    g.line("ground", x0 - 4, ground, x0 + pitch * n + 4, ground, { c: "ink", w: 2 });
    g.text("zero", x0 - 14, ground, "0", { size: 14 });
    h = 0;
    for (let i = 0; i < Math.min(n, st.upto); i++) {
      const x = st.state[i], flat = !st.raw && (x === "d" || x === "b"), to = flat ? h : h + (s[i] === "(" ? 1 : s[i] === ")" ? -1 : 0), under = Math.min(h, to) < 0;
      g.line("m" + i, x0 + i * pitch, ground - h * unit, x0 + (i + 1) * pitch, ground - to * unit, { c: flat || under ? "red" : color(s[i]), w: 4, dash: flat, layer: 1 });
      h = to;
    }
    if (st.height) { g.line("up", x0 + pitch * n - 2, ground - 3, x0 + pitch * n - 2, ground - st.height * unit + 5, { c: "red", w: 3, arrow: true, layer: 2 }); }
    // What has been found so far.
    const y1 = bottom + (phone ? 26 : 34), longest = Math.max(4, ...answer.map((a) => a.length)), bw = longest * 9 + 22, per = Math.max(1, Math.floor((W - 4) / (bw + 8))), row = Math.min(per, answer.length);
    if (st.part === 2 && st.lines?.length || st.summary) {
      g.text("fl", W / 2, y1, st.found.length ? ["Đáp án đã tìm được", "Answers found"] : ["Chưa có đáp án nào", "No answer yet"], { size: 14, bold: true });
      st.found.forEach((a, k) => {
        const line = Math.floor(k / per), inLine = Math.min(per, answer.length - line * per);
        g.box("f" + k, W / 2 + (k % per - (inLine - 1) / 2) * (bw + 8), y1 + 28 + line * 36, bw, 30, { t: a || ["(rỗng)", "(empty)"], size: 16, c: "g2", fill: st.hit === a ? "solid" : "tint", on: st.hit === a, from: st.hit === a ? [W / 2, y0] : undefined });
      });
    }
    g.text("floor", 0, y1 + 28 + (Math.ceil(answer.length / per) - 1) * 36 + 8, "");
  },
};
