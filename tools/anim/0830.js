const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 830, Positions of Large Groups. A group ends where the letter changes or the string stops, and groups of three or more are kept. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a run length visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbxxxxzzy"] },
    many: { name: ["Nhiều nhóm lớn", "Several large groups"], input: ["abcdddeeeeaabbbcd"] },
    none: { name: ["Không có nhóm nào", "No large group"], input: ["abc"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); let s = "", last = ""; while (s.length < 9 || s.length < 14 && f(3)) { let c; do c = "abcxyz"[f(6)]; while (c === last); s += c.repeat(1 + f(5)); last = c; } return [s.slice(0, 16)]; },
  code: [
    "result, start = [], 0",
    "for i in range(1, len(s) + 1):",
    "    if i == len(s) or s[i] != s[start]:",
    "        if i - start >= 3:",
    "            result.append([start, i - 1])",
    "        start = i",
    "return result",
  ],

  record([s]) {
    const n = s.length, plain = [...s.matchAll(/(.)\1{2,}/g)].map((m) => [m.index, m.index + m[0].length - 1]), steps = [], found = [], show = (a) => a.length ? `[${a.map((p) => `[${p.join(", ")}]`).join(", ")}]` : "[]";
    let seen = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen, found: found.map((p) => [...p]), ...extra }), calc = () => [{ c: "g2", t: [`kết quả <strong>${show(found)}</strong>`, `result <strong>${show(found)}</strong>`] }];

    push(0, ["Tìm các nhóm có từ 3 chữ trở lên", "Find groups of three or more"], ["Nhóm là các chữ <b>giống nhau đứng liền nhau</b>. Ghi lại <b>vị trí đầu và cuối</b> của mỗi nhóm lớn.", "A group is a run of <b>equal letters side by side</b>. Record the <b>first and last place</b> of each large one."]);
    push(0, plain.length ? [`Ở đây có ${plain.length} nhóm lớn`, `Here there ${plain.length === 1 ? "is" : "are"} ${plain.length}`] : ["Ở đây không có nhóm nào", "Here there is none"], [`<b>${show(plain)}</b>`, `<b>${show(plain)}</b>`], { found: plain });
    push(1, ["Từ mỗi vị trí đếm tới?", "Count ahead from every place?"], ["Một nhóm dài sẽ bị <b>đếm đi đếm lại</b>, và còn phải bỏ những đoạn nằm trong nhóm đã tìm thấy.", "A long group would be <b>counted again and again</b>, and pieces inside a found group must be thrown out."]);
    push(1, ["Chỉ cần nhớ chỗ bắt đầu", "Just remember where it starts"], ["Nhóm <b>kết thúc khi chữ đổi</b>, hoặc khi <b>hết chuỗi</b>. Lúc đó lấy vị trí hiện tại trừ chỗ bắt đầu là ra độ dài.", "A group <b>ends when the letter changes</b>, or when <b>the string stops</b>. Then the current place minus the start is its length."]);

    push(2, ["Nhóm đầu bắt đầu ở 0", "The first group starts at 0"], ["Đi từ vị trí 1.", "Walk from place 1."], { start: 0, calc: calc(), lines: [0] });
    let start = 0;
    for (let i = 1; i <= n; i++) {
      if (i < n && s[i] === s[start]) continue;
      const len = i - start, big = len >= 3;
      if (big) found.push([start, i - 1]);
      seen = i;
      push(2, i === n ? [`Hết chuỗi: nhóm ${s[start]} dài ${len}`, `End of string: ${s[start]} runs ${len}`] : [`Gặp ${s[i]} ở vị trí ${i}: nhóm ${s[start]} dài ${len}`, `${s[i]} at place ${i}: ${s[start]} runs ${len}`], big ? [`${i} − ${start} = ${len} ≥ 3. Ghi lại <b>[${start}, ${i - 1}]</b>.`, `${i} − ${start} = ${len} ≥ 3. Record <b>[${start}, ${i - 1}]</b>.`] : [`${i} − ${start} = ${len}, quá ngắn.`, `${i} − ${start} = ${len}, too short.`], { start, end: i, big, calc: calc(), lines: big ? [1, 2, 3, 4, 5] : [1, 2, 3, 5] });
      start = i;
    }
    if (JSON.stringify(found) !== JSON.stringify(plain)) throw new Error("recorded run differs from the regular expression");

    push(3, ["Xong", "Done"], [`Trả về <b>${show(found)}</b>.`, `Return <b>${show(found)}</b>.`], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>. Ngoài kết quả ra, bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time. Beyond the result, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Lỗi hay gặp là <b>quên nhóm cuối cùng</b>. Cho i chạy tới <b>tận n</b> thì nhóm cuối cũng được chốt như mọi nhóm khác.", "The usual mistake is <b>forgetting the last group</b>. Letting i run <b>all the way to n</b> closes it like any other."]);
    return { s, answer: found, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, p = Math.min(56, (W - 14) / Math.max(n + 1, 5)), c = p - Math.min(6, p * .14), y = 60, X = (i) => W / 2 + (i - n / 2) * p, low = y + c / 2 + 12, tones = ["g0", "g1", "g3", "g4"];
    let run = -1;
    [...s].forEach((ch, i) => { if (ch !== s[i - 1]) run++; const inF = st.found.some(([a, b]) => i >= a && i <= b), now = st.end !== undefined && i >= st.start && i < st.end, dead = i < st.seen && !inF && !now; g.box("c" + i, X(i), y, c, c, { t: ch, size: c * .52, c: inF ? "g2" : tones[run % 4], fill: inF || now ? "tint" : "pane", on: now, dim: (dead || st.end !== undefined && !now && !inF) && .4 }); g.text("i" + i, X(i), low, String(i), { size: Math.min(14, p * .42), c: inF ? "g2" : "soft" }); });
    if (st.start !== undefined) g.tag("start", Math.max(22, X(st.start)), y - c / 2 - 6, 14, ["đầu", "start"], "g0");
    if (st.end !== undefined) { if (st.end === n) g.box("end", X(n), y, c, c, { t: "", c: "line", fill: "none", dash: true }); if ((st.end - st.start) * p >= 44) g.tag("i", X(st.end), y - c / 2 - 6, 14, "i", "g1"); else g.line("im", X(st.end), 22, X(st.end), y - c / 2 - 5, { arrow: true, c: "g1", w: 3 }); }
    st.found.forEach(([a, b]) => { g.line("u" + a, X(a) - c / 2, low + 16, X(b) + c / 2, low + 16, { c: "g2", w: 5 }); g.text("t" + a, (X(a) + X(b)) / 2, low + 34, `${a}, ${b}`, { size: Math.min(17, p * .75), bold: true, c: "g2" }); });
    g.text("floor", 0, low + 48, "");
  },
};
