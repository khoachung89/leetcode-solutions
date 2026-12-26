const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 179, Largest Number. To decide which of two numbers goes first, join them both ways and compare. Sorting with that rule gives the largest number. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 30, 34, 5, 9]] },
    ex1: { name: ["Số ngắn là đầu của số dài", "One starts with the other"], input: [[12, 121, 1]] },
    ex2: { name: ["Toàn số 0", "All zeros"], input: [[0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => (r(0, 2) ? r(1, 99) : r(0, 9)))];
  },
  code: [
    "parts = [str(x) for x in nums]",
    "def compare(a, b):    # a first when a+b > b+a",
    "    return -1 if a + b > b + a else 1",
    "parts.sort(key=cmp_to_key(compare))",
    "return \"0\" if parts[0] == \"0\" else \"\".join(parts)",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = A.map(String), toy = n <= 6 && P.every((s) => s.length <= 4), S = []; let L = [];
    P.forEach((s, id) => { let k = L.length; while (k && s + P[L[k - 1]] > P[L[k - 1]] + s) k--; L.splice(k, 0, id); S.push({ L: [...L], k, id }); });
    const joined = L.map((i) => P[i]).join(""), answer = P[L[0]] === "0" ? "0" : joined, desc = [...A].sort((a, b) => b - a).join(""), z = desc[0] === "0" ? "0" : desc;
    // Independent check: every order, for short lists.
    if (n <= 6) { let best = ""; const go = (s, left) => { if (!left.length) { if (s > best) best = s; return; } left.forEach((x, i) => go(s + x, left.filter((_, j) => j !== i))); }; go("", P); if (best !== joined) throw new Error("differs from every order"); }
    const cut = (s) => (s.length > 24 ? s.slice(0, 22) + "…" : s), id0 = P.map((_, i) => i);
    push(0, ["Ghép thành số lớn nhất", "Join them into the largest number"], ["Xếp các số cạnh nhau theo thứ tự tùy ý, <b>không được cắt</b> số nào.", "Put the numbers side by side in any order, <b>without cutting</b> any of them."], { L: id0 });
    push(0, [`Lớn nhất: ${cut(answer)}`, `The largest: ${cut(answer)}`], joined !== answer ? [`Ghép lại được ${cut(joined)}, viết gọn là <b>0</b>.`, `They join to ${cut(joined)}, which is just <b>0</b>.`] : [`Thứ tự là ${L.slice(0, 8).map((i) => P[i]).join(", ")}${n > 8 ? ", …" : ""}.`, `The order is ${L.slice(0, 8).map((i) => P[i]).join(", ")}${n > 8 ? ", …" : ""}.`], { L, ok: true });
    push(1, ["Xếp từ lớn xuống nhỏ?", "Sort from large to small?"], z !== answer ? [`Ra <b>${cut(z)}</b>, nhỏ hơn. Số lớn chưa chắc nên đứng trước: chữ số đầu mới quyết định.`, `It gives <b>${cut(z)}</b>, which is smaller. A larger number need not go first: leading digits decide.`] : ["Ở đây tình cờ đúng. Với 10 và 2 thì hỏng: 102 nhỏ hơn <b>210</b>.", "It happens to work here. With 10 and 2 it fails: 102 is below <b>210</b>."], { L: [...id0].sort((a, b) => A[b] - A[a]), bad: z !== answer });
    push(1, ["Ghép thử hai chiều rồi so", "Join both ways and compare"], ["Với hai số a và b, so <b>ab</b> với <b>ba</b>. Hai chuỗi dài bằng nhau nên so được ngay. Chiều nào lớn hơn thì theo chiều đó.", "For two numbers a and b, compare <b>ab</b> with <b>ba</b>. They have the same length, so it is a fair comparison. Take the larger way."], { L: id0 });
    if (toy) S.forEach((q, t) => {
      const s = P[q.id], a = q.k ? P[q.L[q.k - 1]] : null, b = q.k + 1 < q.L.length ? P[q.L[q.k + 1]] : null, cmp = [];
      if (a !== null) cmp.push([a, s, true]); if (b !== null) cmp.push([s, b, false]);
      const line = ([u, v]) => (u + v === v + u ? `${u}${v} = ${v}${u}` : `${u}${v} &gt; ${v}${u}`);
      push(2, !t ? [`Đặt ${s} trước`, `Put ${s} down`] : a === null ? [`${s} lên đầu`, `${s} goes first`] : b === null ? [`${s} xuống cuối`, `${s} goes last`] : [`${s} đứng giữa ${a} và ${b}`, `${s} goes between ${a} and ${b}`], !t ? ["Mới có một số nên chưa phải so.", "With one number there is nothing to compare."] : [cmp.map((c) => (c[0] + c[1] === c[1] + c[0] ? `Ghép ${c[0]} và ${c[1]} chiều nào cũng như nhau.` : `Đặt <b>${c[0]}</b> trước ${c[1]} thì lớn hơn.`)).join(" "), cmp.map((c) => (c[0] + c[1] === c[1] + c[0] ? `${c[0]} and ${c[1]} join the same either way.` : `<b>${c[0]}</b> before ${c[1]} is larger.`)).join(" ")], { L: q.L, now: q.id, cmp, rest: true, lines: t ? [1, 2, 3] : [0] });
    });
    else push(2, ["Sắp xếp theo quy tắc đó", "Sort by that rule"], [`${num(n)} số.`, `${numE(n)} number${es(n)}.`], { L, lines: [1, 2, 3] });
    end([`<b>${cut(answer)}</b>.`, `<b>${cut(answer)}</b>.`], ["Sắp xếp n số, mỗi lần so mất L chữ số: <b>O(n log n · L)</b>.", "Sorting n numbers, L digits per comparison: <b>O(n log n · L)</b>."], ["Không biết sắp theo gì? Hỏi <b>hai món kề nhau, đổi chỗ có lợi không</b>. Quy tắc cho một cặp thành quy tắc sắp xếp.", "Not sure what to sort by? Ask whether <b>swapping two neighbours helps</b>. The rule for a pair becomes the sorting rule."], { L, ok: true, lines: [4] });
    return { answer, steps, P, n, toy };
  },

  draw(st, g, { P, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(nhiều số quá, không vẽ)", "(too many numbers to draw)"]); else {
      y += 4;
      const w = P.map((s) => 18 + s.length * 11), gap = 6, place = (L, yy, f) => { let x = W / 2 - (L.reduce((a, i) => a + w[i] + gap, -gap)) / 2; L.forEach((i) => { g.box("p" + i, x + w[i] / 2, yy, w[i], 36, { t: P[i], size: 18, bold: true, r: 7, ...look(f(i)) }); x += w[i] + gap; }); };
      if (st.rest) { const R = P.map((_, i) => i).filter((i) => !st.L.includes(i)); g.text("rl", W / 2, y + 8, R.length ? ["còn chờ", "still waiting"] : ["đã xếp hết", "all placed"], { size: 13 }); place(R, y + 36, () => "line"); g.text("ll", W / 2, y + 74, ["đã xếp", "placed"], { size: 13 }); place(st.L, y + 102, (i) => (i === st.now ? "g1#" : "g0")); }
      else place(st.L, y + 40, () => (st.ok ? "g2" : st.bad ? "red" : "g0"));
      if (!st.rest) { if (st.bad) g.text("jn", W / 2, y + 82, st.L.map((i) => P[i]).join(""), { size: 20, bold: true, c: "red" }); }
      y += 136;
      (st.cmp || []).forEach(([a, b], j) => { const u = a + b, v = b + a, q = Math.min(120, (W - 50) / 2), yy = y + 12 + j * 38; g.box("u" + j, W / 2 - q / 2 - 16, yy, q, 30, { t: u, size: 16, bold: true, r: 6, ...look("g2") }); g.text("gt" + j, W / 2, yy, u === v ? "=" : ">", { size: 18, bold: true }); g.box("v" + j, W / 2 + q / 2 + 16, yy, q, 30, { t: v, size: 16, bold: true, r: 6, ...look(u === v ? "g2" : "red") }); });
      y += st.done ? 0 : 76;
    }
    if (st.done) ans(answer.length > 24 ? answer.slice(0, 22) + "…" : answer);
    g.text("floor", 0, y, "");
  },
};
