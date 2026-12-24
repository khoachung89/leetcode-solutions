const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 818, Race Car. A car drives on a number line in doubling hops, each straight run on its own lane with U-turns between them, while a DP table keeps the shortest instruction string for every distance. Viewers play, pause, step or scrub, switch language, change speed and try random targets. It reads like a path planner for a car that only accelerates or reverses.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6] },
    short: { name: ["Dừng sớm thì hơn", "Stopping short wins"], input: [5] },
    far: { name: ["Đích xa hơn", "A farther target"], input: [11] },
  },
  random: () => [2 + Math.floor(Math.random() * 11)],
  code: [
    "dp = [0] * (target + 1)",
    "for t in range(1, target + 1):",
    ["    n = t.bit_length()         # n lần A tới 2^n - 1 >= t", "    n = t.bit_length()         # n A's reach 2^n - 1 >= t"],
    "    if 2**n - 1 == t:",
    "        dp[t] = n; continue",
    ["    # vượt quá, quay đầu, đi ngược phần dư", "    # overshoot, reverse, cover the gap"],
    "    dp[t] = n + 1 + dp[2**n - 1 - t]",
    ["    # dừng sớm, lùi m lần A, quay lại", "    # stop short, back up m A's, turn again"],
    "    for m in range(n - 1):",
    "        rest = t - 2**(n - 1) + 2**m",
    "        cost = (n - 1) + 1 + m + 1 + dp[rest]",
    "        dp[t] = min(dp[t], cost)",
    "return dp[target]",
  ],

  record([T]) {
    const steps = [], dp = [0], way = [""], A = (k) => "A".repeat(k), up = (k) => `2${[...String(k)].map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("")}`, S = (k, w) => `${k} ${w}${k === 1 ? "" : w === "A" ? "'s" : "s"}`;
    const bits = (t) => 32 - Math.clz32(t), N = bits(T);
    const options = (t) => {
      const n = bits(t), full = 2 ** n - 1;
      if (full === t) return [{ kind: "exact", n, head: A(n), rest: 0, cost: n }];
      const list = [{ kind: "over", n, full, head: A(n) + "R", rest: full - t, cost: n + 1 + dp[full - t] }];
      for (let m = 0; m < n - 1; m++) { const rest = t - 2 ** (n - 1) + 2 ** m; list.push({ kind: "short", n, m, head: A(n - 1) + "R" + A(m) + "R", rest, cost: n - 1 + 1 + m + 1 + dp[rest] }); }
      return list;
    };
    for (let t = 1; t <= T; t++) {
      const best = options(t).reduce((a, b) => b.cost < a.cost ? b : a);
      dp[t] = best.cost;
      way[t] = best.head + way[best.rest];
    }
    let x = 0, v = 1;
    for (const c of way[T]) if (c === "A") { x += v; v *= 2; } else v = v > 0 ? -1 : 1;
    if (x !== T || way[T].length !== dp[T]) throw new Error("the string does not reach the target");

    const answer = dp[T], push = (part, title, text, extra = {}) => steps.push({ part, title, text, dp, known: 0, ...extra });
    push(0, ["A: chạy, rồi tăng gấp đôi", "A: drive, then double"], ["Xe ở vị trí 0, tốc độ 1. Mỗi lệnh <b>A</b> đi một đoạn bằng tốc độ rồi <b>nhân đôi tốc độ</b>. Hai lệnh A đi 1 rồi 2.", "The car is at 0 with speed 1. Each <b>A</b> moves it by its speed, then <b>doubles the speed</b>. Two A's move it 1, then 2."], { head: "AA" });
    push(0, ["R: quay đầu, tốc độ về 1", "R: turn round, speed back to 1"], ["Lệnh <b>R</b> không di chuyển xe. Nó đổi hướng và đưa tốc độ về <b>1</b>, dù trước đó đang chạy rất nhanh.", "An <b>R</b> does not move the car. It flips the direction and resets the speed to <b>1</b>, however fast the car was going."], { head: "AARA" });
    push(0, [`Dừng đúng ở vị trí ${T}`, `Land exactly on ${T}`], [`Tìm chuỗi lệnh <b>ngắn nhất</b> đưa xe tới đúng vị trí ${T}. Chạy ngang qua thì không tính.`, `Find the <b>shortest</b> string of instructions that brings the car to exactly ${T}. Driving past it does not count.`], { head: "", goal: true });

    const slow = 3 * T - 2;
    push(1, ["Đi từng bước 1 cho chắc?", "Creep one step at a time?"], slow > answer ? [`Cứ A rồi RR để giữ tốc độ 1 thì chắc chắn tới nơi, nhưng tốn <b>${slow} lệnh</b>. Đáp án chỉ cần ${answer}. Phải tận dụng việc tăng tốc.`, `Using A then RR keeps the speed at 1 and surely gets there, but takes <b>${S(slow, "instruction")}</b>. The answer needs only ${answer}. We must use the speed.`] : [`Cứ A rồi RR để giữ tốc độ 1: ở đây tốn ${slow} lệnh, cũng là ít nhất. Nhưng với đích 100 thì tốn <b>298</b> lệnh thay vì 19.`, `Using A then RR keeps the speed at 1. Here it takes ${S(slow, "instruction")}, which is also the best. But for target 100 it takes <b>298</b> instead of 19.`], { head: "A" + "RRA".repeat(T - 1), creep: true, goal: true });
    push(1, ["Thử mọi chuỗi lệnh?", "Try every string?"], [`Mỗi lệnh có 2 lựa chọn, nên có ${2 ** answer} chuỗi dài ${answer}. Đích 10 000 cần 45 lệnh, tức khoảng <b>35 nghìn tỉ</b> chuỗi.`, `Each instruction has 2 choices, so there are ${2 ** answer} strings of length ${answer}. Target 10,000 needs 45 instructions: about <b>35 trillion</b> strings.`], { tree: way[T].slice(0, 4) });

    push(2, ["k lệnh A liền nhau đi 2ᵏ − 1", "k A's in a row cover 2ᵏ − 1"], ["Từ tốc độ 1, đi thẳng một mạch chỉ dừng được ở <b>1, 3, 7, 15...</b> Mọi chuỗi lệnh là các đoạn thẳng như vậy, ngăn bởi R.", "From speed 1, a straight run can only end after <b>1, 3, 7, 15...</b> Any string is a list of such runs with R between them."], { runs: Array.from({ length: Math.max(2, N) }, (_, i) => i + 1), head: "" });
    push(2, ["Sau R là một bài nhỏ hơn", "After R, a smaller problem"], ["Quay đầu xong, tốc độ lại là 1. Xe như bắt đầu lại, chỉ khác khoảng cách. Gọi <b>dp[t]</b> là số lệnh ít nhất để đi đúng khoảng cách t.", "After a turn the speed is 1 again. It is like a fresh start with another distance. Let <b>dp[t]</b> be the fewest instructions to cover exactly distance t."], { head: "", known: 1, goal: true, lines: [0] });

    const say = (o, t) => o.kind === "over" ? [`Vượt quá: ${o.n} lệnh A tới ${o.full}, R quay đầu, còn phải đi ngược ${o.rest}. Giá: ${o.n} + 1 + dp[${o.rest}] = <b>${o.cost}</b>.`, `Overshoot: ${S(o.n, "A")} to ${o.full}, R to turn, then ${o.rest} back to cover. Cost: ${o.n} + 1 + dp[${o.rest}] = <b>${o.cost}</b>.`]
      : o.m ? [`Dừng sớm ở ${2 ** (o.n - 1) - 1}, R, lùi ${o.m} lệnh A (đoạn ${2 ** o.m - 1}), R, còn ${o.rest}. Giá: ${o.n - 1} + 1 + ${o.m} + 1 + dp[${o.rest}] = <b>${o.cost}</b>. Lùi để <b>lấy đà</b>.`, `Stop short at ${2 ** (o.n - 1) - 1}, R, back up with ${S(o.m, "A")} (distance ${2 ** o.m - 1}), R, ${o.rest} to go. Cost: ${o.n - 1} + 1 + ${o.m} + 1 + dp[${o.rest}] = <b>${o.cost}</b>. Backing up makes <b>room to speed up</b>.`]
        : [`Dừng sớm ở ${2 ** (o.n - 1) - 1}, rồi <b>RR</b>: quay hai lần tại chỗ chỉ để tốc độ về 1. Còn ${o.rest}. Giá: ${o.n - 1} + 1 + 0 + 1 + dp[${o.rest}] = <b>${o.cost}</b>.`, `Stop short at ${2 ** (o.n - 1) - 1}, then <b>RR</b>: two turns on the spot, just to reset the speed to 1. ${o.rest} to go. Cost: ${o.n - 1} + 1 + 0 + 1 + dp[${o.rest}] = <b>${o.cost}</b>.`];
    const label = (o) => o.kind === "over" ? ["vượt quá", "overshoot"] : [`dừng sớm, lùi ${o.m}`, `short, back ${o.m}`];
    const chip = (o, win) => ({ t: o.kind === "over" ? [`vượt: <strong>${o.cost}</strong>`, `over: <strong>${o.cost}</strong>`] : [`lùi ${o.m}: <strong>${o.cost}</strong>`, `back ${o.m}: <strong>${o.cost}</strong>`], c: win ? "red" : "g0" });
    const lines = (o) => o.kind === "exact" ? [1, 2, 3, 4] : o.kind === "over" ? [2, 5, 6] : [7, 8, 9, 10, 11], shape = (o, t) => ({ head: o.head, tail: way[o.rest], rest: o.rest, cur: t, goal: t, lines: lines(o) });
    const small = T <= 7 ? T - 1 : 3;
    for (let t = 1; t <= T; t++) {
      if (t > small && t < T) {
        push(2, [`Điền tiếp tới dp[${T - 1}]`, `Fill on up to dp[${T - 1}]`], [`Các ô t = ${t}${t < T - 1 ? ` tới ${T - 1}` : ""} làm y hệt: thử vượt quá, thử dừng sớm, lấy số nhỏ nhất. Ta đi nhanh tới ô cuối.`, `The cell${t < T - 1 ? "s" : ""} t = ${t}${t < T - 1 ? ` to ${T - 1}` : ""} work${t < T - 1 ? "" : "s"} the same way: try overshooting, try stopping short, keep the smallest. We jump to the last cell.`], { head: "", known: T, goal: T, lines: [1] });
        t = T;
      }
      const list = options(t), best = list.reduce((a, b) => b.cost < a.cost ? b : a), base = { known: t };
      if (best.kind === "exact") { push(2, [`dp[${t}] = ${best.cost}: trúng ngay`, `dp[${t}] = ${best.cost}: a direct hit`], [`${t} = ${up(best.n)} − 1, nên ${best.n} lệnh A đi một mạch là tới. Không có cách nào ngắn hơn.`, `${t} = ${up(best.n)} − 1, so ${S(best.n, "A")} in one run get${best.n === 1 ? "s" : ""} there. Nothing is shorter.`], { ...base, ...shape(best, t), known: t + 1 }); continue; }
      if (t < T) {
        const [vi, en] = say(best, t), others = list.filter((o) => o !== best).map((o) => o.cost);
        push(2, [`dp[${t}] = ${best.cost}: ${best.kind === "over" ? "vượt quá rồi quay lại" : "dừng sớm rồi đi tiếp"}`, `dp[${t}] = ${best.cost}: ${best.kind === "over" ? "overshoot, come back" : "stop short, go on"}`], [`${vi} Cách khác tốn ${others.join(", ")}.`, `${en} The other way${list.length > 2 ? "s cost" : " costs"} ${others.join(" and ")}.`], { ...shape(best, t), known: t + 1, lines: [1, 2, 3, 5, 6, 7, 8, 9, 10, 11] });
        continue;
      }
      list.forEach((o, i) => push(2, [`dp[${t}], cách ${i + 1}: ${label(o)[0]}`, `dp[${t}], way ${i + 1}: ${label(o)[1]}`], say(o, t), { ...base, ...shape(o, t), calc: list.slice(0, i + 1).map((p) => chip(p, false)) }));
      push(2, [`Chọn cách rẻ nhất: ${best.cost}`, `Keep the cheapest: ${best.cost}`], [`So ${list.length} cách: ${list.map((o) => o.cost).join(", ")}. Nhỏ nhất là <b>${best.cost}</b>. Chạy xa hơn ${best.kind === "over" ? best.full : 2 ** best.n - 1} ngay từ đầu thì không bao giờ có lợi.`, `Compare ${list.length} ways: ${list.map((o) => o.cost).join(", ")}. The smallest is <b>${best.cost}</b>. A first run beyond ${2 ** best.n - 1} never pays off.`], { ...shape(best, t), known: t + 1, calc: list.map((p) => chip(p, p === best)), lines: [11] });
    }
    const end = { head: way[T], known: T + 1, goal: T, end: true };
    push(3, [`Kết quả: ${S(answer, "lệnh").replace(/s$/, "")}`, `Result: ${S(answer, "instruction")}`], [`Chuỗi <b>${way[T]}</b> đưa xe tới đúng vị trí ${T}, và không chuỗi nào ngắn hơn ${answer} lệnh làm được.`, `The string <b>${way[T]}</b> brings the car to exactly ${T}, and no string shorter than ${answer} can do it.`], { ...end, lines: [12] });
    push(3, ["Chi phí", "Cost"], ["Mỗi khoảng cách t chỉ thử khoảng log t cách, mỗi cách tra bảng một lần. Thời gian <b>O(T log T)</b>, bộ nhớ <b>O(T)</b>, với T là đích.", "Each distance t tries about log t ways, with one table lookup each. That is <b>O(T log T)</b> time and <b>O(T)</b> memory, where T is the target."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm lúc <b>trạng thái trở về như ban đầu</b>. Ở đây R luôn đưa tốc độ về 1, nên phần còn lại là cùng bài toán với khoảng cách nhỏ hơn.", "Look for the moment the <b>state is reset</b>. Here R always brings the speed back to 1, so what remains is the same problem with a smaller distance."], end);
    return { answer, steps, T, hi: Math.max(3, 2 ** N - 1), lanes: Math.max(...steps.map((s) => s.creep ? 1 : s.runs ? s.runs.length : ((s.head || "") + (s.tail || "")).split("R").length)), longest: Math.max(...steps.filter((s) => !s.creep).map((s) => ((s.head || "") + (s.tail || "")).length)) };
  },

  draw(st, g, { T, hi, lanes, longest }) {
    const { W } = g, side = W > 640, span = Math.min(W, 880), pitch = (span - 64) / hi, X = (p) => (W - span) / 2 + 32 + p * pitch;
    const tw = Math.min(side ? 30 : 24, Math.max(20, W / longest)), per = Math.floor(W / tw), rows = 1, lh = Math.min(44, Math.max(31, (side ? 230 : 190) / lanes));
    const head = st.head || "", tail = st.tail || "", all = head + tail, cut = all.length > per ? per - 1 : all.length, ry = rows * 28 + 62, L0 = ry + 26, LY = (i) => L0 + (i + 1) * lh - 8, table = LY(lanes - 1) + 32;
    if (st.tree !== undefined) {
      // Every instruction doubles the number of strings: the first four levels of the tree.
      const gap = Math.min(W / 16, 46), left = (W - 16 * gap) / 2, d = Math.min(26, gap - 3), P = (lv, i) => [left + (i + .5) * gap * 2 ** (4 - lv), 24 + lv * 58];
      g.box("root", ...P(0, 0), 78, 30, { t: ["bắt đầu", "start"], size: 15, c: "ink" });
      for (let lv = 1; lv <= 4; lv++) for (let i = 0; i < 2 ** lv; i++) {
        const [x, y] = P(lv, i), [px, py] = P(lv - 1, i >> 1), code = i.toString(2).padStart(lv, "0").replace(/0/g, "A").replace(/1/g, "R"), on = st.tree.startsWith(code);
        g.line("e" + code, px, py + 15, x, y - d / 2, { c: on ? "red" : "line", w: on ? 4 : 2 });
        g.box("n" + code, x, y, d, d, { t: code.slice(-1), size: 14, c: on ? "red" : "soft", on, fill: on ? "tint" : "pane", r: 5 });
        if (lv === 4 && i % 2 === 0) g.line("m" + i, x, y + d / 2 + 5, x, y + d / 2 + 20, { c: "line", dash: true });
      }
      g.text("tl", W / 2, 24 + 4 * 58 + 54, ["Đỏ: 4 lệnh đầu của một chuỗi tốt nhất", "Red: the first 4 instructions of a best string"].map((x, i) => st.tree.length < 4 ? ["Đỏ: một chuỗi tốt nhất", "Red: a best string"][i] : x), { size: 14 });
      g.text("floor", 0, table + 24, "");
      return;
    }
    // The instruction string, one tile per instruction.
    let dir = 1, x = 0, v = 1, lane = 0;
    if (cut < all.length) g.text("cut", W / 2 + (cut / 2) * tw, 14, "...", { size: 16, c: "ink" });
    [...all].slice(0, cut).forEach((c, i) => {
      const back = dir < 0, sub = i >= head.length;
      if (c === "R") dir = -dir;
      const col = sub ? "g3" : c === "R" ? "red" : back ? "g1" : "g0";
      g.box("t" + i, W / 2 + (i - (cut === all.length ? all.length - 1 : per - 1) / 2) * tw, 14, tw - 3, 25, { t: c, size: 15, c: col, fill: c === "R" ? "solid" : "tint", bold: true, r: 5 });
    });
    if (all) g.text("cap", W / 2, rows * 28 + 14, st.tail !== undefined && tail ? [`${head.length} lệnh + dp[${st.rest}] (tím) = ${all.length}`, `${head.length} + dp[${st.rest}] (purple) = ${all.length}`] : [`${all.length} lệnh`, `${all.length} instruction${all.length === 1 ? "" : "s"}`], { size: 14 });
    // The road.
    g.line("road", X(0), ry, X(hi), ry, { c: "ink", w: 2 });
    for (let p = 0; p <= hi; p++) {
      const goal = st.goal && p === (st.goal === true ? T : st.goal);
      g.line("k" + p, X(p), ry - 4, X(p), ry + 4, { c: "ink", w: 2 });
      if (goal) { g.line("goal", X(p), ry + 28, X(p), st.creep ? LY(0) + 4 : LY(lanes - 1) + 10, { c: "g2", w: 2, dash: true }); g.text("gt", X(p), ry - 16, ["đích", "target"], { size: 14, c: "g2", bold: true }); }
      if (goal || (pitch > 19 || p % 5 === 0) && !(st.goal && Math.abs(p - (st.goal === true ? T : st.goal)) * pitch < 22)) g.text("p" + p, X(p), ry + 15, String(p), { size: goal ? 16 : 13, c: goal ? "g2" : "soft", bold: goal });
    }
    const hop = (key, a, b, y, c, n) => {
      const far = Math.abs(X(b) - X(a)), h = Math.min(lh * .3, 5 + far * .1), up = b > a ? 1 : -1;
      g.line(key, X(a) + up, y, X(b) - up, y, { c, w: 3, bend: up * h, arrow: far > 14 });
      const mid = (X(a) + X(b)) / 2, aim = X(st.goal === true ? T : st.goal || -9);
      if (n) g.text(key + "n", Math.abs(mid - aim) < 8 ? aim - 11 : mid, y - h - 10, String(n), { size: 13, c });
    };
    const car = (p, y, way) => g.box("car", X(p), y + (st.creep ? 14 : 0), 24, 17, { t: way > 0 ? "▶" : "◀", size: 12, c: "ink", fill: "solid", r: 6, layer: 2 });
    if (st.runs) {
      st.runs.forEach((k, i) => {
        for (let j = 0; j < k; j++) hop(`h${i},${j}`, 2 ** j - 1, 2 ** (j + 1) - 1, LY(i), "g0", 2 ** j);
        g.box("z" + i, X(2 ** k - 1) + 16, LY(i) - 2, 26, 22, { t: String(2 ** k - 1), size: 15, c: "g0", fill: "solid" });
      });
    } else if (st.creep) {
      for (let p = 0; p < T; p++) hop("h0," + p, p, p + 1, LY(0), "g0", 1);
      g.text("rr", W / 2, LY(0) + 40, ["Sau mỗi bước phải RR để tốc độ về 1", "RR after every hop resets the speed to 1"], { size: 14 });
      car(T, LY(0), 1);
    } else {
      dir = 1; let j = 0;
      [...all].forEach((c, i) => {
        const sub = i >= head.length, y = LY(lane);
        if (c === "A") { hop(`h${lane},${j++}`, x, x + dir * v, y, sub ? "g3" : dir > 0 ? "g0" : "g1", v); x += dir * v; v *= 2; return; }
        // A U-turn bulges outward, on the side the car was heading to.
        const col = sub ? "g3" : "red";
        g.line("u" + lane, X(x) + dir * 3, y, X(x) + dir * 3, LY(lane + 1), { c: col, w: 3, bend: dir * 9, arrow: true });
        g.box("ur" + lane, X(x) + dir * 23, (y + LY(lane + 1)) / 2, 17, 17, { t: "R", size: 13, c: col, fill: "solid", r: 4, layer: 2 });
        dir = -dir; v = 1; lane++; j = 0;
      });
      car(x, LY(lane), dir);
    }
    // The table of answers.
    const cw = Math.min(side ? 46 : 38, (W - 2) / (T + 1)), TX = (t) => W / 2 + (t - T / 2) * cw;
    if (st.part > 1 && st.known) {
      for (let t = 0; t <= T; t++) {
        const cur = st.cur === t || st.end && t === T, src = st.tail !== undefined && st.rest === t && !!st.rest;
        g.box("d" + t, TX(t), table, cw - 3, 28, { t: t < st.known ? String(st.dp[t]) : "", size: 16, c: cur ? "red" : src ? "g3" : "line", on: cur || src, fill: cur || src ? "tint" : "pane", bold: cur });
        g.text("dt" + t, TX(t), table + 24, String(t), { size: 13, c: cur ? "red" : src ? "g3" : "soft" });
      }
      g.text("dn", W / 2, table + 43, ["dp[t] theo khoảng cách t", "dp[t] for each distance t"], { size: 14 });
    }
    g.text("floor", 0, table + 43, "");
  },
};
