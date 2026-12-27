const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2839, Check if Strings Can be Made Equal With Operations I. A swap at distance 2 only exchanges positions 0 and 2 or positions 1 and 3, so each of these two pairs must hold the same two letters in both strings. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of four-letter strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcd", "dacb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcd", "cdab"] },
    ex1: { name: ["Chỉ cần đổi một cặp", "One swap is enough"], input: ["abcd", "cbad"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const mix = (s) => { const a = [...s]; for (let i = 3; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a.join(""); }, s = mix(r(0, 2) ? "abcd" : "aabc"); if (r(0, 1)) return [s, mix(s)]; const t = [...s]; if (r(0, 1)) [t[0], t[2]] = [t[2], t[0]]; if (r(0, 1)) [t[1], t[3]] = [t[3], t[1]]; return [s, t.join("")];
  },
  code: [
    "def same(a, b, c, d):",
    "    return (a, b) == (c, d) or (a, b) == (d, c)",
    "even = same(s1[0], s1[2], s2[0], s2[2])",
    "odd = same(s1[1], s1[3], s2[1], s2[3])",
    "return even and odd",
  ],

  record([s, t]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const seen = new Set([s]), Q = [s]; for (const u of Q) for (const i of [0, 1]) { const a = [...u]; [a[i], a[i + 2]] = [a[i + 2], a[i]]; const v = a.join(""); if (!seen.has(v)) { seen.add(v); Q.push(v); } } const brute = seen.has(t), bag = [...s].sort().join("") === [...t].sort().join("");
    const P0 = [0, 1, 2, 3];
    push(0, ["Chỉ được đổi hai chữ cách nhau 2 chỗ", "Only letters two places apart may swap"], [`Đổi bao nhiêu lần cũng được. Có biến <b>${s}</b> thành <b>${t}</b> được không?`, `Swap as many times as you like. Can <b>${s}</b> become <b>${t}</b>?`], { p: P0 });
    push(0, brute ? ["Đáp án: được", "The answer: yes"] : ["Đáp án: không được", "The answer: no"], brute ? (s === t ? ["Hai chuỗi đã giống nhau sẵn.", "The two strings are already equal."] : ["Chỉ dùng các phép đổi hợp lệ là tới được.", "Legal swaps alone can get there."]) : [`Từ ${s} chỉ tạo ra được ${[...seen].join(", ")}.`, `From ${s} we can only reach ${[...seen].join(", ")}.`], { p: P0, v: brute });
    push(1, ["Hai chuỗi có cùng các chữ là được?", "Same letters, so it must work?"], bag && !brute ? [`Hai chuỗi có đúng những chữ như nhau, vậy mà <b>không được</b>. Có chữ phải sang một chỗ mà nó <b>không bao giờ tới được</b>.`, "Both strings hold exactly the same letters, and yet it <b>fails</b>. Some letter must get to a place it <b>can never reach</b>."] : bag ? ["Ở đây đúng, nhưng chưa đủ: từ abcd không thể thành dacb dù cùng bốn chữ. <b>Vị trí</b> cũng quan trọng.", "True here, but not enough: abcd can never become dacb, though the letters match. <b>Position</b> matters too."] : ["Ở đây chữ đã khác nhau nên chắc chắn không được. Nhưng cùng chữ <b>vẫn chưa đủ</b>: abcd không thể thành dacb.", "Here even the letters differ, so it surely fails. But equal letters are <b>still not enough</b>: abcd can never become dacb."], { p: P0 });
    push(1, ["Chữ ở chỗ chẵn mãi ở chỗ chẵn", "An even place stays even"], ["Bước nhảy 2 không đổi tính chẵn lẻ của vị trí. Bốn chỗ tách thành <b>hai cặp riêng</b>: 0 với 2, và 1 với 3.", "A jump of 2 never changes the parity of a position. The four places split into <b>two separate pairs</b>: 0 with 2, and 1 with 3."], { p: P0, arc: [1, 1] });
    push(2, ["Chia thành hai cặp", "Split into two pairs"], ["Mỗi cặp chỉ có hai kiểu: <b>để nguyên</b> hoặc <b>đổi chỗ</b>. Xét từng cặp.", "Each pair has only two forms: <b>as it is</b> or <b>swapped</b>. Check the pairs one at a time."], { p: P0, arc: [1, 1], lines: [0, 1] });
    let answer = true, p = [...P0]; const ok = [null, null]; for (const i of [0, 1]) { if (!answer) break; const a = s[i], b = s[i + 2], c = t[i], d = t[i + 2], same = a === c && b === d, sw = a === d && b === c; const nm = [`Chỗ ${i} và ${i + 2}`, `Places ${i} and ${i + 2}`]; push(2, [`${nm[0]}: trên là ${a}, ${b}; dưới là ${c}, ${d}`, `${nm[1]}: ${a}, ${b} above; ${c}, ${d} below`], ["Hai chữ này có giống nhau không, tính cả khi đổi chỗ?", "Are these the same two letters, in either order?"], { p: [...p], arc: [i === 0, i === 1], pair: i, ok: [...ok], lines: [2 + i] });
    ok[i] = same || sw; if (!same && sw) { p = [...p]; p[i] = i + 2; p[i + 2] = i; } if (!ok[i]) answer = false;
    push(2, same ? [`${nm[0]}: khớp sẵn`, `${nm[1]}: already equal`] : sw ? [`${nm[0]}: đổi chỗ là khớp`, `${nm[1]}: one swap fixes it`] : [`${nm[0]}: không thể khớp`, `${nm[1]}: impossible`], same ? ["Không cần đổi gì.", "Nothing to swap."] : sw ? [`Đổi ${a} với ${b}.`, `Swap ${a} and ${b}.`] : [`Để nguyên được ${a}, ${b}; đổi chỗ được ${b}, ${a}. Cả hai đều khác ${c}, ${d}. Trả về <b>False</b>.`, `As it is: ${a}, ${b}; swapped: ${b}, ${a}. Neither equals ${c}, ${d}. Return <b>False</b>.`], { p: [...p], arc: [i === 0, i === 1], pair: i, ok: [...ok], lines: ok[i] ? [2 + i] : [2 + i, 4] }); }
    if (answer !== brute) throw new Error("recorded run differs from trying every swap");
    end(answer ? ["Được: <b>True</b>. Cả hai cặp đều khớp.", "Possible: <b>True</b>. Both pairs match."] : ["Không được: <b>False</b>.", "Impossible: <b>False</b>."], ["Vài phép so sánh: <b>O(1)</b>.", "A handful of comparisons: <b>O(1)</b>."], ["Được phép đổi chỗ? Hỏi <b>chỗ nào tới được chỗ nào</b>, rồi so từng nhóm. Bài 2840 làm y vậy với chuỗi dài.", "Allowed to swap? Ask <b>which places can reach which</b>, then compare group by group. Problem 2840 does the same with long strings."], { p, ok, lines: [4] });
    return { answer, steps, s, t };
  },

  draw(st, g, { s, t, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(64, (W - 90) / 4), b = c - 10, X = (i) => W / 2 + 22 + (i - 1.5) * c, y1 = 50 + b / 2, y2 = y1 + b + 48, col = (i) => (i % 2 && (st.arc || st.ok) ? "g3" : "g0"), ok = st.ok || [], A = st.arc || [];
    g.text("l1", X(0) - b / 2 - 10, y1, "s1", { size: 16, bold: true, a: "end", c: "ink" }); g.text("l2", X(0) - b / 2 - 10, y2, "s2", { size: 16, bold: true, a: "end", c: "ink" });
    for (const i of [0, 1]) if (A[i]) g.line("arc" + i, X(i), y1 - b / 2 - 4, X(i + 2), y1 - b / 2 - 4, { bend: i ? 26 : 26, c: col(i), w: 2.6, dash: true });
    [...s].forEach((ch, i) => { const at = st.p.indexOf(i), g0 = i % 2, dim = st.pair !== undefined && st.pair !== g0, s0 = st.v !== undefined ? (st.v ? "g2" : "red") : ok[g0] === true ? "g2" : ok[g0] === false ? "red" : ""; g.box("a" + i, X(at), y1, b, b, { t: ch, size: 22, bold: true, r: 9, ...look((s0 || col(i)) + (st.pair === g0 ? "#" : "")), dim: dim && !s0 }); });
    [...t].forEach((ch, i) => { const g0 = i % 2, s0 = st.v !== undefined ? (st.v ? "g2" : "red") : ok[g0] === true ? "g2" : ok[g0] === false ? "red" : ""; g.box("b" + i, X(i), y2, b, b, { t: ch, size: 22, bold: true, r: 9, ...look((s0 || col(i)) + (st.pair === g0 ? "#" : "")), dim: st.pair !== undefined && st.pair !== g0 && !s0 }); g.text("ix" + i, X(i), (y1 + y2) / 2, String(i), { size: 15, bold: true, c: col(i) }); });
    y = y2 + b / 2 + 12;
    if (st.done) ans(answer ? "True" : "False");
    g.text("floor", 0, y, "");
  },
};
