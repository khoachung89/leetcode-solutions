const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1012, Numbers With Repeated Digits. Numbers whose digits all differ are counted slot by slot below n + 1 and taken away from n. Viewers play, pause, step or scrub, switch language, change speed and try random limits. It reads like a digit counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3252] },
    stop: { name: ["Dừng sớm", "Stops early"], input: [5575] },
    hundred: { name: ["n = 100", "n = 100"], input: [100] },
  },
  random() { const L = 2 + Math.floor(Math.random() * 3); return [10 ** (L - 1) + Math.floor(Math.random() * 9 * 10 ** (L - 1))]; },
  code: [
    "digits = [int(c) for c in str(n + 1)]",
    "for k in range(1, len(digits)):",
    ["    unique += 9 * perm(9, k - 1)   # số ngắn hơn", "    unique += 9 * perm(9, k - 1)   # shorter"],
    "for i, d in enumerate(digits):",
    "    for x in range(1 if i == 0 else 0, d):",
    "        if x not in seen:",
    "            unique += perm(9 - i, length - i - 1)",
    "    if d in seen: break",
    "    seen.add(d)",
    "return n - unique",
  ],

  record([n]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, perm = (m, k) => { let r = 1; for (let i = 0; i < k; i++) r *= m - i; return r; }, rep = (x) => new Set(String(x)).size < String(x).length;
    const D = [...String(n + 1)].map(Number), L = D.length, down = (x) => { while (x > 0 && !rep(x)) x--; return x; }, twice = [...new Set([11, down(Math.floor(n / 2)), down(n)])].filter((x) => x && x <= n).sort((x, y) => x - y), plain = [987654321, 40312, 3102, 205, 12].find((x) => x <= n) || n, rows = [...twice, plain];
    push(0, ["Số có chữ số lặp", "A repeated digit"], twice.length ? [`Trong các số từ 1 tới ${n}, số ${twice.at(-1)} có một chữ số <b>xuất hiện hơn một lần</b>.`, `Among 1 to ${n}, the number ${twice.at(-1)} has a digit that <b>appears more than once</b>.`] : [`Các số từ 1 tới ${n} chưa số nào có chữ số <b>xuất hiện hơn một lần</b>.`, `None of 1 to ${n} has a digit that <b>appears more than once</b>.`], { rows });
    push(0, ["Đếm chúng", "Count them"], [`Có bao nhiêu số từ 1 tới <b>${n}</b> có <b>ít nhất một chữ số lặp</b>?`, `How many numbers from 1 to <b>${n}</b> have <b>at least one repeated digit</b>?`], { rows });
    push(1, ["Đếm thẳng các số bị lặp?", "Count the repeats directly?"], ["Lặp hai lần, ba lần, hay hai cặp khác nhau: quá nhiều trường hợp <b>chồng lên nhau</b>. Duyệt từng số thì n tới <b>một tỷ</b>.", "A pair, a triple, two different pairs: too many cases that <b>overlap</b>. And checking each number is slow with n up to <b>a billion</b>."], { rows });
    push(2, ["Đếm phần ngược lại", "Count the opposite"], [`Đếm số có <b>mọi chữ số khác nhau</b> rồi lấy ${n} trừ đi. Dùng mốc n + 1 = ${n + 1} để chỉ xét các số <b>nhỏ hơn hẳn</b>.`, `Count numbers whose <b>digits all differ</b>, then subtract from ${n}. Using n + 1 = ${n + 1} we only need numbers <b>strictly below</b> it.`], { total: 0, lines: [0] });
    let total = 0; const seen = new Set();
    for (let k = 1; k < L; k++) {
      const slots = Array.from({ length: k }, (_, i) => ({ ways: i ? 10 - i : 9 })), add = 9 * perm(9, k - 1); total += add;
      if (L <= 5) push(2, [`Số có ${k} chữ số`, `Numbers with ${s(k, "digit", "digits")}`], k === 1 ? ["Ngắn hơn mốc nên chắc chắn nhỏ hơn. Chữ số đầu <b>không được là 0</b>: có 9 cách.", "Shorter than the limit, so certainly smaller. The first digit <b>cannot be 0</b>: 9 ways."] : [`Đầu tiên có 9 cách (khác 0). Vị trí sau <b>bớt dần</b> vì không được dùng lại: ${slots.slice(1).map((x) => x.ways).join(", ")}.`, `The first has 9 ways (not 0). Later slots <b>shrink</b> as nothing may be reused: ${slots.slice(1).map((x) => x.ways).join(", ")}.`], { slots, short: true, total, cand: k === 1 ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : [], calc: k === 1 ? [{ t: ["9 cách", "9 ways"], c: "g1" }] : [{ t: `${slots.map((x) => x.ways).join(" × ")} = ${add}`, c: "g1" }], lines: [1, 2] });
      else if (k === L - 1) push(2, [`Mọi số có dưới ${L} chữ số`, `All numbers under ${L} digits`], [`Ngắn hơn mốc nên đều tính. Mỗi độ dài: 9 cách cho chữ số đầu, rồi <b>9, 8, 7, …</b> Tổng là ${total}.`, `Shorter ones all count. For each length: 9 ways for the first digit, then <b>9, 8, 7, …</b> They add up to ${total}.`], { slots, short: true, total, cand: [], lines: [1, 2] });
    }
    for (let i = 0; i < L; i++) {
      const d = D[i], cand = []; for (let x = i ? 0 : 1; x < d; x++) if (!seen.has(x)) cand.push(x);
      const free = L - i - 1, one = perm(9 - i, free), add = cand.length * one, dead = seen.has(d); total += add;
      const slots = D.map((v, t) => t < i ? { fix: v } : t === i ? { ways: cand.length, now: true } : { ways: Math.max(0, 9 - i - (t - i - 1)) }), pre = D.slice(0, i).join("");
      const skipped = [...seen].filter((x) => x < d).sort(), what = cand.length ? [`${i ? `Giữ ${pre}, vị trí này` : "Chữ số đầu"} chọn số <b>nhỏ hơn ${d}</b>${skipped.length ? ` và chưa dùng` : ""}: ${cand.join(", ")}. ${free ? "Phía sau điền <b>tự do</b>." : "Không còn vị trí nào sau."}`, `${i ? `Keep ${pre}; this slot` : "The first digit"} takes something <b>below ${d}</b>${skipped.length ? " and unused" : ""}: ${cand.join(", ")}. ${free ? "The rest is filled <b>freely</b>." : "No slots follow."}`] : [`${i ? `Giữ ${pre}, vị trí này` : "Chữ số đầu"} <b>không có số nào nhỏ hơn ${d}</b> dùng được.`, `${i ? `Keep ${pre}; this slot` : "The first digit"} has <b>nothing usable below ${d}</b>.`];
      const last = i === L - 1, tail = dead ? last ? ["", ""] : [` Số ${d} <b>đã dùng rồi</b> nên không giữ tiếp được: dừng.`, ` But ${d} is <b>already used</b>, so we cannot keep it: stop.`] : ["", ""];
      push(2, [`Cùng độ dài, xét vị trí ${i + 1}`, `Same length, slot ${i + 1}`], [what[0] + tail[0], what[1] + tail[1]], { slots, at: i, total, cand, used: [...seen], dead: dead && !last, calc: !cand.length ? [] : !free ? [{ t: [`${add} cách`, s(add, "way", "ways")], c: "g1" }] : [{ t: `${[cand.length, ...slots.slice(i + 1).map((x) => x.ways)].join(" × ")} = ${add}`, c: "g1" }], lines: dead ? [4, 5, 6, 7] : [3, 4, 5, 6, 8] });
      if (dead) break; seen.add(d);
    }
    const answer = n - total; if (n <= 20000) { let b = 0; for (let x = 1; x <= n; x++) if (rep(x)) b++; if (b !== answer) throw new Error("counting one by one says " + b); }
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Có ${total} số không lặp chữ số, nên còn lại ${n} − ${total} = <b>${answer}</b> số có lặp.`, `${s(total, "number has", "numbers have")} no repeat, which leaves ${n} − ${total} = <b>${answer}</b> with one.`], { split: [total, answer], lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Chỉ xét từng chữ số của n, mỗi vị trí thử tối đa 10 số: thời gian <b>O(log n)</b>, bộ nhớ <b>O(1)</b>.", "Only the digits of n matter, with at most 10 tries each: <b>O(log n)</b> time and <b>O(1)</b> memory."], { split: [total, answer] });
    push(3, ["Điều nên nhớ", "What to remember"], ["“Ít nhất một” thường khó đếm thẳng, hãy <b>đếm phần không có rồi trừ</b>. Với giới hạn trên, giữ dần phần đầu và cho <b>một vị trí nhỏ hơn</b>.", "“At least one” is hard to count directly, so <b>count the ones without and subtract</b>. For an upper limit, keep a prefix and let <b>one slot go lower</b>."], { split: [total, answer] });
    return { answer, steps, n, D };
  },

  draw(st, g, { n, D }) {
    const { W } = g, side = W > 640, L = D.length, cx = W / 2;
    g.text("floor", 0, 272, "");
    if (st.rows) {
      st.rows.forEach((v, r) => { const t = String(v), y = 40 + r * 52, w = Math.min(38, 250 / t.length), x0 = cx - 40 - t.length * w / 2, isRep = new Set(t).size < t.length; [...t].forEach((c, i) => { const hot = t.split(c).length > 2; g.box(`r${r}-${i}`, x0 + (i + .5) * w, y, w - 4, 36, { t: c, size: 18, bold: true, c: hot ? "g1" : "ink", fill: hot ? "tint" : "pane" }); }); g.text("tag" + r, x0 + t.length * w + 14, y, isRep ? ["có lặp", "repeats"] : ["không lặp", "no repeat"], { size: 15, a: "start", c: isRep ? "g1" : undefined, bold: isRep }); });
      return;
    }
    if (st.split) {
      const [u, r] = st.split, w = Math.min(560, W - 24), min = 86, a = r ? Math.min(w - min, Math.max(min, w * u / n)) : w, x = cx - w / 2;
      g.text("all", cx, 48, [`${n} số từ 1 tới ${n}`, `${n} numbers from 1 to ${n}`], { size: 16 });
      g.box("u", x + a / 2, 104, a - 4, 58, { t: u, size: 20, bold: true, c: "g0", fill: "tint" }); g.text("ut", x + a / 2, 152, ["không lặp", "no repeat"], { size: 15, c: "g0" });
      if (r) { g.box("r", x + a + (w - a) / 2, 104, w - a - 4, 58, { t: r, size: 20, bold: true, c: "g2", fill: "tint", on: true }); g.text("rt", x + a + (w - a) / 2, 152, ["có lặp", "repeats"], { size: 15, c: "g2", bold: true }); }
      return;
    }
    const w = Math.min(54, (W - 16) / L), X = (i) => cx + (i - (L - 1) / 2) * w, sl = st.slots, off = sl ? L - sl.length : 0;
    g.text("lim", cx, 12, ["Mốc n + 1", "Limit n + 1"], { size: 15 });
    D.forEach((d, i) => g.box("d" + i, X(i), 44, w - 6, 40, { t: d, size: 20, bold: true, c: st.at === i ? st.dead ? "red" : "g1" : st.at > i ? "g0" : "ink", fill: st.at >= i ? "tint" : "pane", on: st.at === i, dim: st.short }));
    if (sl) {
      g.text("way", cx, 81, ["Số cách chọn cho mỗi vị trí", "Ways to fill each slot"], { size: 15 });
      sl.forEach((q, i) => g.box("s" + (i + off), X(i + off), 119, w - 6, 40, { t: q.fix !== undefined ? q.fix : q.ways, size: 19, bold: true, c: q.fix !== undefined ? "g0" : q.now || st.short && !i ? "g1" : "g3", fill: q.fix !== undefined ? "solid" : "tint", on: q.now }));
      const u = Math.min(40, (W - 12) / 10); g.text("dig", cx, 160, ["Các chữ số", "The digits"], { size: 15 });
      for (let x = 0; x < 10; x++) { const c = st.cand.includes(x), used = st.used?.includes(x); g.box("g" + x, cx + (x - 4.5) * u, 194, u - 6, 32, { t: x, size: 16, bold: c || used, c: c ? "g1" : used ? "g0" : "line", fill: c ? "tint" : used ? "solid" : "pane" }); }
    }
    g.text("tot", cx, 246, [`Không lặp: ${st.total}`, `No repeat: ${st.total}`], { size: 18, bold: true, c: "g0" });
  },
};
