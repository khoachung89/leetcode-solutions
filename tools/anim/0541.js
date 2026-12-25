const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 541, Reverse String II. The loop jumps two k at a time and reverses the first k letters of each jump. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a block reversal visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcdefg", 2] },
    tail: { name: ["Đoạn cuối ngắn", "A short tail"], input: ["abcdefghij", 4] },
    short: { name: ["Ngắn hơn k", "Shorter than k"], input: ["abc", 5] },
  },
  random() { return ["abcdefghijkl".slice(0, 3 + Math.floor(Math.random() * 9)), 1 + Math.floor(Math.random() * 4)]; },
  code: [
    "chars = list(s)",
    "for start in range(0, len(chars), 2 * k):",
    "    chars[start:start + k] = reversed(chars[start:start + k])",
    "return \"\".join(chars)",
  ],

  record([s, k]) {
    const n = s.length, plain = [...s].map((c, i) => { const b = Math.floor(i / k) * k, e = Math.min(b + k, n) - 1; return Math.floor(i / k) % 2 ? c : s[b + e - i]; }).join(""), steps = [];
    // at[p] is the original index of the letter now standing at place p.
    let at = [...s].map((_, i) => i);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, at: [...at], ...extra }), txt = () => at.map((i) => s[i]).join("");

    push(0, [`Đảo ${k} chữ, bỏ qua ${k} chữ, lặp lại`, `Reverse ${k}, skip ${k}, repeat`], [`Cứ mỗi <b>${2 * k}</b> chữ thì đảo ngược <b>${k}</b> chữ đầu. Đoạn cuối không đủ ${k} chữ thì đảo hết phần còn lại.`, `In every <b>${2 * k}</b> letters, reverse the first <b>${k}</b>. If fewer than ${k} are left at the end, reverse them all.`]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${s}</b> thành <b>${plain}</b>.`, `<b>${s}</b> becomes <b>${plain}</b>.`], { bands: true });
    push(1, ["Đếm từng chữ và xét từng trường hợp?", "Count letters and handle each case?"], ["“Còn đủ 2k”, “còn từ k tới 2k”, “còn ít hơn k”: ba nhánh, <b>dễ nhầm</b>.", "“2k left”, “between k and 2k left”, “fewer than k left”: three branches, <b>easy to mix up</b>."]);
    push(1, ["Để vòng lặp nhảy 2k một lần", "Let the loop jump 2k at a time"], ["Mỗi lần nhảy tới đúng <b>đầu một đoạn cần đảo</b>. Khi cắt quá cuối chuỗi, phần cắt <b>tự ngắn lại</b>, nên không cần xét riêng.", "Each jump lands on <b>the start of a part to reverse</b>. A slice past the end <b>simply gets shorter</b>, so no special case."], { bands: true });

    push(2, [`Bước nhảy ${2 * k}`, `Jumps of ${2 * k}`], [`Các điểm bắt đầu: ${Array.from({ length: Math.ceil(n / (2 * k)) }, (_, q) => q * 2 * k).join(", ")}.`, `Starts: ${Array.from({ length: Math.ceil(n / (2 * k)) }, (_, q) => q * 2 * k).join(", ")}.`], { bands: true, lines: [0, 1] });
    for (let b = 0; b < n; b += 2 * k) {
      const e = Math.min(b + k, n), before = at.slice(b, e).map((i) => s[i]).join("");
      at = [...at.slice(0, b), ...at.slice(b, e).reverse(), ...at.slice(e)];
      const after = at.slice(b, e).map((i) => s[i]).join(""), z = Math.min(e + k, n), skip = z > e ? s.slice(e, z) : "";
      push(2, before === after ? [`Vị trí ${b}: ${before} giữ nguyên`, `Place ${b}: ${before} stays`] : [`Vị trí ${b}: ${before} thành ${after}`, `Place ${b}: ${before} becomes ${after}`], [`${e - b < k ? `Chỉ còn ${e - b} chữ, đảo hết. ` : before === after ? "Đảo một chữ thì vẫn vậy. " : ""}${skip ? `Bỏ qua <b>${skip}</b>.` : "Hết chuỗi."}`, `${e - b < k ? `Only ${e - b} left, reverse them all. ` : before === after ? "One letter reversed is itself. " : ""}${skip ? `Skip <b>${skip}</b>.` : "End of the string."}`], { bands: true, b, e, lines: [1, 2] });
    }
    const answer = txt();
    if (answer !== plain) throw new Error("recorded run differs from mapping each place");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { bands: true, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ chuyển chỗ nhiều nhất một lần: thời gian <b>O(n)</b>. Mảng ký tự: bộ nhớ <b>O(n)</b>.", "Each letter moves at most once: <b>O(n)</b> time. The list of letters: <b>O(n)</b> memory."], { bands: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Mẫu lặp lại theo chu kỳ? Cho <b>bước nhảy của vòng lặp bằng chu kỳ</b>, đừng đếm tay.", "A pattern with a period? Make <b>the loop step equal the period</b> instead of counting by hand."], { bands: true });
    return { s, k, answer, steps };
  },

  draw(st, g, { s, k }) {
    const { W } = g, n = s.length, p = Math.min(62, (W - 10) / Math.max(n, 4)), c = p - Math.min(6, p * .14), y = 62, X = (i) => W / 2 + (i - (n - 1) / 2) * p;
    st.at.forEach((i, q) => { const rev = Math.floor(q / k) % 2 === 0, now = q >= st.b && q < st.e; g.box("c" + i, X(q), y, c, c, { t: s[i], size: c * .52, c: st.bands ? rev ? "g1" : "g0" : "soft", fill: st.bands && rev ? "tint" : "pane", on: now }); });
    // Bands under the row: orange parts are reversed, blue parts are skipped.
    if (st.bands) for (let b = 0, q = 0; b < n; b += k, q++) {
      const e = Math.min(b + k, n) - 1, rev = q % 2 === 0, wide = (e - b + 1) * p;
      g.line("l" + q, X(b) - c / 2, y + c / 2 + 14, X(e) + c / 2, y + c / 2 + 14, { c: rev ? "g1" : "g0", w: 4 });
      if (wide > 50) g.text("t" + q, (X(b) + X(e)) / 2, y + c / 2 + 32, rev ? ["đảo", "flip"] : ["bỏ qua", "skip"], { size: Math.min(16, wide / 3.6), c: rev ? "g1" : "g0" });
    }
    // Arcs show which letters changed places.
    if (st.b !== undefined) for (let i = st.b, j = st.e - 1; i < j; i++, j--) g.line("a" + i, X(i), y - c / 2 - 5, X(j), y - c / 2 - 5, { bend: Math.min(24, 8 + (j - i) * 6), c: "g1" });
    g.text("floor", 0, y + c / 2 + 48, "");
  },
};
