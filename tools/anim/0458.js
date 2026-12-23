const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 458, Poor Pigs. Buckets stand in a grid, each pig drinks one line of it per round, and the round in which a pig dies gives one digit of the poisoned bucket. Viewers play, pause, step or scrub, switch language, change speed and try random cases. It reads like a puzzle visualizer.",
  samples: {
    main: { name: ["20 thùng, 4 vòng", "20 buckets, 4 rounds"], input: [20, 15, 60] },
    one: { name: ["8 thùng, 1 vòng", "8 buckets, 1 round"], input: [8, 15, 15] },
    many: { name: ["1000 thùng", "1000 buckets"], input: [1000, 15, 60] },
  },
  random() {
    const die = [5, 10, 15, 20][Math.floor(Math.random() * 4)], T = 1 + Math.floor(Math.random() * 4), most = [16, 27, 16, 25][T - 1];
    return [2 + Math.floor(Math.random() * (most - 1)), die, die * T + Math.floor(Math.random() * die)];
  },
  code: [
    ["# một con lợn: chết ở vòng 1..T, hoặc sống", "# one pig: dies in round 1..T, or survives"],
    "states = minutesToTest // minutesToDie + 1",
    "pigs = 0",
    ["capacity = 1            # số thùng phân biệt được", "capacity = 1            # buckets we can tell apart"],
    "while capacity < buckets:",
    "    capacity *= states",
    "    pigs += 1",
    "return pigs",
  ],

  record([buckets, die, test]) {
    const steps = [], T = Math.floor(test / die), s = T + 1, N = (x, k) => x.toLocaleString(k ? "en-US" : "vi-VN"), bad = Math.min(buckets - 1, Math.floor(buckets * .62)), name = (k) => String.fromCharCode(65 + k);
    let p = 0; { let c = 1; while (c < buckets) { c *= s; p++; } }
    const digits = (x) => Array.from({ length: p }, (_, k) => Math.floor(x / s ** (p - 1 - k)) % s), code = digits(bad);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const pl = (n, w) => `${N(n, 1)} ${w}${n === 1 ? "" : "s"}`;

    push(0, [`${N(buckets, 0)} thùng, một thùng có độc`, `${pl(buckets, "bucket")}, one poisoned`], [buckets > 1 ? "Mọi thùng trông y như nhau. Lợn uống bao nhiêu thùng cùng lúc cũng được. Uống trúng thùng độc thì chết khi hết vòng." : "Chỉ có một thùng, mà chắc chắn có một thùng độc, nên ta đã biết ngay thùng nào.", buckets > 1 ? "All buckets look alike. A pig may drink from any number of them at once. If it drank poison, it dies at the end of the round." : "There is only one bucket and exactly one is poisoned, so we know it already."], { mode: "plain" });
    push(0, [`Có đủ giờ cho ${T} vòng thử`, `Time for ${pl(T, "round")}`], [`Mỗi vòng mất ${die} phút, tổng cộng có ${test} phút: thử được <b>${T}</b> vòng. Cần <b>ít nhất</b> bao nhiêu con lợn để luôn tìm ra thùng độc?`, `A round takes ${die} minutes and we have ${test}: that allows <b>${T}</b>. What is the <b>fewest</b> pigs that always find the poison?`], { mode: "plain", clock: true });
    push(1, ["Mỗi thùng một con lợn?", "One pig per bucket?"], [`Cho mỗi con uống một thùng riêng thì cần <b>${N(buckets - 1, 0)}</b> con: con nào chết là biết${buckets > 1 ? ", không con nào chết thì là thùng còn lại" : ""}. Quá phí.`, `Giving each pig its own bucket needs <b>${N(buckets - 1, 1)}</b>: the one that dies tells us${buckets > 1 ? ", and if none dies it is the last bucket" : ""}. Very wasteful.`], { mode: "plain", solo: true });
    const two = Math.ceil(Math.log2(buckets) - 1e-9);
    push(1, ["Chỉ xem sống hay chết?", "Only alive or dead?"], T > 1 ? [`Cho uống theo nhóm, mỗi con cho hai kết cục: sống hoặc chết. Cần <b>${two}</b> con, nhưng tất cả xong ngay trong vòng 1. <b>${T - 1} vòng còn lại bị bỏ phí</b>.`, `Let pigs drink in groups and note alive or dead: two outcomes each. That needs <b>${two}</b>, but it is all over in round 1. <b>${T - 1 === 1 ? "The other round is" : `The other ${T - 1} rounds are`} wasted</b>.`] : [`Cho uống theo nhóm, mỗi con cho hai kết cục: sống hoặc chết. Cần <b>${two}</b> con. Ở đây chỉ có 1 vòng nên không thể hơn, nhưng nếu có nhiều vòng thì cách này <b>bỏ phí thời gian</b>.`, `Let pigs drink in groups and note alive or dead: two outcomes each. That needs <b>${two}</b>. With only 1 round nothing beats it, but with more rounds it would <b>waste time</b>.`], { mode: "plain", clock: true, idle: true });

    push(2, [`Một con lợn cho ${s} kết cục`, `One pig has ${s} outcomes`], [`Ý chính: <b>chết ở vòng nào</b> cũng là thông tin. ${T > 1 ? `Chết ở vòng 1 đến ${T}` : "Chết ở vòng 1"}, hoặc sống tới cuối: ${T} + 1 = <b>${s}</b> kết cục.`, `Key idea: <b>which round</b> it dies in is information too. ${T > 1 ? `Dying in round 1 to ${T}` : "Dying in round 1"}, or living to the end: ${T} + 1 = <b>${s}</b> outcomes.`], { mode: "fates", lines: [0, 1] });
    let cap = 1;
    const chips = (k) => [{ c: "g3", t: [`lợn: <strong>${k}</strong>`, `pigs: <strong>${k}</strong>`] }, { c: "g2", t: [`phân biệt được: <strong>${N(cap, 0)}</strong>`, `can tell apart: <strong>${N(cap, 1)}</strong>`] }, { c: "g0", t: [`cần: <strong>${N(buckets, 0)}</strong>`, `needed: <strong>${N(buckets, 1)}</strong>`] }];
    push(2, ["Chưa có con lợn nào", "No pigs yet"], [`Không có lợn thì chỉ có một kết cục, chỉ đủ cho <b>1</b> thùng. ${buckets > 1 ? "Chưa đủ." : "Vậy là đủ rồi."}`, `Without pigs there is a single outcome, good for <b>1</b> bucket. ${buckets > 1 ? "Not enough." : "That is already enough."}`], { mode: "cap", cap, k: 0, lines: [2, 3, 4], calc: chips(0) });
    for (let k = 1; k <= p; k++) {
      const old = cap; cap *= s;
      push(2, [`${k} con lợn: ${N(cap, 0)} thùng`, `${pl(k, "pig")}: ${N(cap, 1)} buckets`], [`Mỗi kết cục cũ nay đi cùng ${s} kết cục của con mới: ${N(old, 0)} × ${s} = <b>${N(cap, 0)}</b>. ${cap < buckets ? `Vẫn ít hơn ${N(buckets, 0)}.` : `Đã đủ cho ${N(buckets, 0)} thùng.`}`, `Each earlier outcome now pairs with ${s} outcomes of the new pig: ${N(old, 1)} × ${s} = <b>${N(cap, 1)}</b>. ${cap < buckets ? `Still below ${N(buckets, 1)}.` : `Enough for ${N(buckets, 1)}.`}`], { mode: "cap", cap, k, lines: [4, 5, 6], calc: chips(k) });
    }
    if (p) {
      const why = p === 1 ? ["Mỗi thùng có một chữ số. Lợn A uống thùng mang số r ở vòng r. Thùng mang số 0 không ai uống.", "Each bucket has one digit. Pig A drinks bucket r in round r. Nobody drinks bucket 0."] : [`Số thùng viết trong hệ ${s} có ${p} chữ số, mỗi con lợn giữ một chữ số. Ở vòng r, con lợn uống mọi thùng có <b>chữ số của nó bằng r</b>. Chữ số 0 thì không uống.`, `In base ${s} a bucket number has ${p} digits, one per pig. In round r a pig drinks every bucket <b>whose digit for that pig is r</b>. Digit 0 is never drunk.`];
      push(2, ["Vì sao chừng đó lợn là đủ?", "Why are that many enough?"], why, { mode: "sim", r: 0, dead: Array(p).fill(0), left: null });
      const dead = Array(p).fill(0), show = { mode: "sim", bad };
      push(2, [`Thử xem: thùng ${bad} có độc`, `Try it: bucket ${bad} is poisoned`], [`Ta giấu các con lợn điều này. Mã của thùng ${bad} là <b>${code.join(" ")}</b>. Xem các con lợn có tìm ra không.`, `The pigs do not know it. The code of bucket ${bad} is <b>${code.join(" ")}</b>. Let us see whether they find it.`], { ...show, r: 0, dead: [...dead], left: null });
      let skipped = 0;
      for (let r = 1; r <= T; r++) {
        const alive = dead.map((d, k) => d ? -1 : k).filter((k) => k >= 0), die2 = alive.filter((k) => code[k] === r);
        if (!alive.length) break;
        if (T > 6 && !die2.length && r > 1) { skipped++; continue; }
        const who = alive.map(name), W = (k) => k ? who.length > 1 ? `Pigs ${who.join(", ")} drink` : `Pig ${who[0]} drinks` : `Lợn ${who.join(", ")}`;
        push(2, [`Vòng ${r}: uống các thùng có số ${r}`, `Round ${r}: drink where the digit is ${r}`], [`${skipped ? `${skipped} vòng không có gì xảy ra. ` : ""}${W(0)} uống các thùng có chữ số của mình bằng <b>${r}</b>.`, `${skipped ? `Nothing happened for ${pl(skipped, "round")}. ` : ""}${W(1)} from the buckets whose digit for that pig is <b>${r}</b>.`], { ...show, r, dead: [...dead], drink: true });
        skipped = 0;
        die2.forEach((k) => dead[k] = r);
        const D = die2.map(name);
        push(2, D.length ? [`Hết vòng ${r}: lợn ${D.join(", ")} chết`, `End of round ${r}: ${D.length > 1 ? "pigs" : "pig"} ${D.join(", ")} died`] : [`Hết vòng ${r}: không con nào chết`, `End of round ${r}: nobody died`], D.length ? [`Vậy chữ số của ${D.join(", ")} là <b>${r}</b>. Mọi thùng không hợp với điều này bị loại.`, `So the digit of ${D.join(" and ")} is <b>${r}</b>. Every bucket that disagrees is ruled out.`] : ["Những thùng vừa uống đều an toàn, loại hết.", "Everything just drunk is safe, so rule it all out."], { ...show, r, dead: [...dead], fresh: die2 });
      }
      const lives = dead.map((d, k) => d ? null : name(k)).filter(Boolean), got = dead.reduce((a, d) => a * s + d, 0);
      if (got !== bad) throw new Error("the pigs found the wrong bucket");
      push(2, [`Tìm ra: thùng ${bad}`, `Found: bucket ${bad}`], [`${lives.length ? `Lợn ${lives.join(", ")} còn sống nên chữ số là 0. ` : ""}Ghép các chữ số <b>${dead.join(" ")}</b> trong hệ ${s} được đúng thùng ${bad}.`, `${lives.length ? `${lives.length > 1 ? "Pigs" : "Pig"} ${lives.join(", ")} lived, so digit 0. ` : ""}The digits <b>${dead.join(" ")}</b> in base ${s} spell exactly bucket ${bad}.`], { ...show, r: T, dead: [...dead], done: true });
    }
    const end = { mode: "cap", cap, k: p, end: true };
    push(3, [`Kết quả: ${p} con lợn`, `Result: ${pl(p, "pig")}`], p ? [`${p} con cho ${N(cap, 0)} kết cục, đủ cho ${N(buckets, 0)} thùng. ${p - 1} con chỉ cho ${N(cap / s, 0)}, nên hai thùng nào đó sẽ có <b>cùng kết cục</b>: không đủ.`, `${pl(p, "pig")} give${p === 1 ? "s" : ""} ${N(cap, 1)} outcomes, enough for ${N(buckets, 1)} buckets. With ${p - 1} there ${cap / s === 1 ? "is only 1" : `are only ${N(cap / s, 1)}`}, so two buckets would <b>look the same</b>.`] : ["Chỉ có một thùng thì không cần con lợn nào.", "With a single bucket no pig is needed."], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi vòng lặp nhân với số kết cục: <b>O(log buckets)</b> phép nhân, bộ nhớ O(1). Nhân số nguyên thì không sợ sai số như khi dùng hàm log.", "Each loop turn multiplies by the number of outcomes: <b>O(log buckets)</b> steps, O(1) memory. Whole numbers avoid the rounding errors of a log function."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng hỏi “cho uống thế nào” trước. Hãy hỏi <b>một phép thử cho bao nhiêu kết cục</b>: số kết cục nhân với nhau, và phải ít nhất bằng số khả năng.", "Do not start with “who drinks what”. Ask <b>how many outcomes one test has</b>: outcomes multiply, and must be at least the number of possibilities."], end);
    return { buckets, die, T, s, p, bad, code, digits: Array.from({ length: Math.min(buckets, 40) }, (_, i) => digits(i)), answer: p, steps };
  },

  draw(st, g, { buckets, die, T, s, p, code, digits }) {
    const { W } = g, a = Math.floor(p / 2), rows = s ** a, cols = s ** (p - a), grid = rows <= 6 && cols <= 9, name = (k) => String.fromCharCode(65 + k), sim = st.mode === "sim";
    // Rounds along the top.
    const many = T > 8, tn = many ? 1 : T, tw = Math.min(many ? 200 : 110, (W - 8) / tn);
    for (let r = 1; r <= tn; r++) {
      const now = sim && st.r === r && !st.done, past = sim && st.r > r || st.done, idle = st.idle && r > 1;
      g.box("t" + r, W / 2 + (r - (tn + 1) / 2) * tw, 17, tw - 6, 28, { t: many ? [`${T} vòng, mỗi vòng ${die}′`, `${T} rounds of ${die}′`] : tw > 90 ? [`vòng ${r}: ${die}′`, `round ${r}: ${die}′`] : [`vòng ${r}`, `round ${r}`], size: 14, c: now || st.clock && !idle ? "red" : "line", on: now, fill: now || past ? "tint" : "pane", dim: idle, dash: idle });
    }
    const y1 = 66;
    if (st.mode === "cap") {
      // One card per number of pigs: how many buckets it can tell apart.
      const n = p + 1, w = Math.min(130, (W - 4) / n);
      for (let k = 0; k <= st.k; k++) {
        const v = s ** k, ok = v >= buckets, x = W / 2 + (k - (n - 1) / 2) * w;
        g.box("c" + k, x, y1 + 4, w - 6, 46, { c: ok ? "g2" : k === st.k ? "red" : "line", on: k === st.k, fill: ok || k === st.k ? "tint" : "pane" });
        g.text("ck" + k, x, y1 - 7, w > 80 ? [`${k} con lợn`, `${k} pig${k === 1 ? "" : "s"}`] : [`${k} lợn`, `${k} pig${k === 1 ? "" : "s"}`], { size: 14 });
        g.text("cv" + k, x, y1 + 13, `${v}${ok && w > 70 ? " ✓" : ""}`, { size: 17, bold: true, c: "ink" });
      }
    } else if (st.mode === "fates") {
      const all = [...Array(T).keys()].map((r) => r + 1).concat(0), some = all.length > 7 ? [1, 2, 3, null, T, 0] : all, w = Math.min(130, (W - 4) / some.length);
      some.forEach((r, i) => {
        const x = W / 2 + (i - (some.length - 1) / 2) * w;
        if (r === null) return g.text("dots", x, y1, "…", { size: 20 });
        g.box("f" + r, x, y1 + 4, w - 6, 46, { c: r ? "red" : "g2", fill: "tint", on: true });
        g.text("fa" + r, x, y1 - 7, r ? w > 90 ? [`chết ở vòng ${r}`, `dies in round ${r}`] : [`chết v.${r}`, `dies r.${r}`] : ["sống", "lives"], { size: 14, c: "ink" });
        g.text("fb" + r, x, y1 + 13, [`số ${r}`, `digit ${r}`], { size: 14, bold: true, c: r ? "red" : "g2" });
      });
    } else if (sim) {
      const w = Math.min(130, (W - 4) / p);
      for (let k = 0; k < p; k++) {
        const x = W / 2 + (k - (p - 1) / 2) * w, d = st.dead[k], known = d || st.done, c = "g" + k % 5;
        g.box("pig" + k, x, y1 + 4, w - 6, 46, { c: st.fresh?.includes(k) ? "red" : c, fill: d ? "pane" : "tint", on: st.fresh?.includes(k) || st.drink && !d, dash: !!d });
        g.text("pn" + k, x, y1 - 7, w > 80 ? [`lợn ${name(k)}`, `pig ${name(k)}`] : name(k), { size: 15, bold: true, c });
        g.text("ps" + k, x, y1 + 13, d ? w > 95 ? [`chết: số ${d}`, `died: digit ${d}`] : [`chết ${d}`, `died ${d}`] : known ? w > 95 ? ["sống: số 0", "alive: digit 0"] : ["sống: 0", "alive: 0"] : ["sống", "alive"], { size: 14, c: d ? "red" : "ink", bold: !!d });
      }
    } else {
      const w = 170;
      g.box("ask", W / 2, y1 + 4, Math.min(W - 10, 300), 40, { t: st.solo ? [`${buckets - 1} con lợn, mỗi con một thùng`, `${buckets - 1} pig${buckets === 2 ? "" : "s"}, one bucket each`] : ["thùng nào có độc?", "which one is poisoned?"], size: 15, c: "red", fill: "tint" });
    }
    if (!grid) {
      // Too many buckets for a grid: show the size, and the digits of the poisoned one.
      const y = 170;
      g.box("lots", W / 2, y, Math.min(W - 40, 420), 90, { layer: 0, c: "g0", fill: "tint" });
      g.text("lt", W / 2, y - 18, [`${buckets} thùng`, `${buckets} buckets`], { size: 22, bold: true, c: "ink" });
      g.text("lu", W / 2, y + 16, st.bad !== undefined ? [`thùng độc: ${st.bad}, mã ${code.join(" ")}`, `poisoned: ${st.bad}, code ${code.join(" ")}`] : ["quá nhiều để vẽ từng thùng", "too many to draw one by one"], { size: 15, c: st.bad !== undefined ? "red" : "soft", bold: st.bad !== undefined });
      g.text("floor", 0, y + 50, "");
      return;
    }
    const lab = p > 1 ? Math.max(24, a * 14 + 12) : 0, cw = Math.min(72, (W - lab - 4) / cols), ch = 44, x0 = (W - cw * cols - lab) / 2 + lab, y0 = 134, tail = (v, len) => Array.from({ length: len }, (_, k) => Math.floor(v / s ** (len - 1 - k)) % s).join(" ");
    const coded = sim, fits = (d) => st.dead.every((v, k) => v ? d[k] === v : st.done ? d[k] === 0 : d[k] === 0 || d[k] > (st.drink ? st.r - 1 : st.r));
    if (coded) {
      for (let c = 0; c < cols; c++) g.text("hc" + c, x0 + (c + .5) * cw, y0 - 10, tail(c, p - a), { size: 14, bold: true, c: p - a === 1 ? "g" + a % 5 : "ink" });
      if (a) for (let r = 0; r < rows; r++) g.text("hr" + r, x0 - lab / 2 - 1, y0 + 22 + r * ch, tail(r, a), { size: 14, bold: true, c: a === 1 ? "g0" : "ink" });
    }
    for (let i = 0; i < rows * cols; i++) {
      const x = x0 + (i % cols + .5) * cw, y = y0 + 22 + Math.floor(i / cols) * ch, real = i < buckets;
      if (!real) { if (sim || st.mode === "cap") g.box("b" + i, x, y, cw - 4, ch - 4, { t: "", dash: true, fill: "none", dim: true }); continue; }
      const d = digits[i], who = st.drink ? d.map((v, k) => v === st.r && !st.dead[k] ? k : -1).filter((k) => k >= 0) : [], poison = st.bad === i, out = sim && !fits(d), told = st.mode === "cap" && i < st.cap;
      g.box("b" + i, x, y, cw - 4, ch - 4, { c: poison ? "red" : who.length ? "g" + who[0] % 5 : told ? "g2" : "line", fill: who.length || told || poison ? "tint" : "pane", on: poison || who.length > 0, dim: out ? .22 : st.mode === "cap" && !told ? .45 : false, pop: st.done && poison });
      g.text("bn" + i, x, who.length ? y - 8 : y, String(i), { size: 15, c: poison ? "red" : "ink", bold: poison, dim: out ? .3 : false });
      if (who.length) g.text("bw" + i, x, y + 10, who.map(name).join(""), { size: 13, bold: true, c: "g" + who[0] % 5 });
    }
    const yb = y0 + rows * ch + 16;
    g.text("cap", W / 2, yb, coded ? p === 1 ? ["số phía trên: chữ số của lợn A", "number above: the digit of pig A"] : [`mã thùng = số bên trái, rồi số phía trên`, "bucket code = number on the left, then above"] : ["mỗi ô là một thùng", "each square is a bucket"], { size: 14 });
    g.text("floor", 0, yb, "");
  },
};
