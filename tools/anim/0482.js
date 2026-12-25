const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 482, License Key Formatting. Dashes are dropped, letters are raised to upper case, and groups of k are cut so that only the first may be short. Viewers play, pause, step or scrub, switch language, change speed and try random keys. It reads like a string regrouping visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["2-5g-3-J", 2] },
    even: { name: ["Chia vừa hết", "An exact split"], input: ["5F3Z-2e-9-w", 4] },
    blank: { name: ["Chỉ có gạch nối", "Only dashes"], input: ["---", 3] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 7) }, () => Math.random() < .25 ? "-" : "aBc2De7x"[Math.floor(Math.random() * 8)]).join(""), 1 + Math.floor(Math.random() * 4)]; },
  code: [
    "chars = s.replace(\"-\", \"\").upper()",
    "first = len(chars) % k or k",
    "groups = [chars[:first]] if chars else []",
    "for i in range(first, len(chars), k):",
    "    groups.append(chars[i:i + k])",
    "return \"-\".join(groups)",
  ],

  record([s, k]) {
    // Reference answer: walk from the right end and put a dash after every k characters.
    let plain = "", held = 0;
    for (let i = s.length - 1; i >= 0; i--) { if (s[i] === "-") continue; if (held && held % k === 0) plain = "-" + plain; plain = s[i].toUpperCase() + plain; held++; }
    const at = [...s].map((c, i) => i).filter((i) => s[i] !== "-"), chars = at.map((i) => s[i].toUpperCase()).join(""), n = chars.length, steps = [], cuts = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cuts: cuts.map((c) => [...c]), ...extra }), first = n % k || k;

    push(0, [`Chia lại mã thành nhóm ${k} ký tự`, `Regroup the key into ${k}s`], [`Mỗi nhóm đúng <b>${k}</b> ký tự, riêng <b>nhóm đầu</b> được ngắn hơn. Chữ thường đổi thành chữ hoa.`, `Every group has exactly <b>${k}</b> character${k === 1 ? "" : "s"}; only the <b>first</b> may be shorter. Letters become upper case.`]);
    push(0, ["Kết quả mong muốn", "What we want"], plain ? [`<b>${plain}</b>`, `<b>${plain}</b>`] : ["Không còn ký tự nào, nên là <b>chuỗi rỗng</b>.", "No characters are left, so <b>the empty string</b>."], { stage: "goal" });
    push(1, ["Cắt từ bên trái?", "Cut from the left?"], ["Khi đó nhóm bị ngắn sẽ là <b>nhóm cuối</b>. Đề muốn ngược lại." + (n && n % k === 0 ? " (Ở đây chia hết nên không thấy.)" : ""), "Then the short group would be <b>the last one</b>. The task wants the opposite." + (n && n % k === 0 ? " (Here it divides evenly, so nothing shows.)" : "")], { stage: n ? "left" : undefined });
    push(1, ["Phần dư chính là nhóm đầu", "The remainder is the first group"], n ? [`${n} ký tự chia nhóm ${k}: dư <b>${n % k}</b>.${n % k ? "" : " Dư 0 nghĩa là nhóm đầu cũng đầy đủ."} Tính trước nhóm đầu, phần còn lại <b>luôn vừa khít</b>.`, `${n} character${n === 1 ? "" : "s"} in groups of ${k}: remainder <b>${n % k}</b>.${n % k ? "" : " Remainder 0 means the first group is full too."} Fix the first group, and the rest <b>always fits</b>.`] : ["Lấy độ dài chia k, phần dư là độ dài nhóm đầu.", "Divide the length by k; the remainder is the size of the first group."]);

    push(2, ["Bỏ gạch nối, đổi thành chữ hoa", "Drop the dashes, raise to upper case"], [n ? `Còn <b>${n}</b> ký tự: ${chars}.` : "Không còn ký tự nào.", n ? `<b>${n}</b> character${n === 1 ? " is" : "s are"} left: ${chars}.` : "No characters are left."], { stage: "clean", lines: [0] });
    for (let i = 0; i < n; i += i ? k : first) {
      const e = i ? i + k : first;
      cuts.push([i, Math.min(e, n)]);
      push(2, i ? [`Nhóm tiếp theo: ${chars.slice(i, e)}`, `Next group: ${chars.slice(i, e)}`] : [`Nhóm đầu: ${chars.slice(0, e)}`, `First group: ${chars.slice(0, e)}`], i ? [`Lấy đúng ${k} ký tự.`, `Take exactly ${k}.`] : first < Math.min(k, n) || n % k ? [`Chỉ <b>${Math.min(first, n)}</b> ký tự, là phần dư.`, `Only <b>${Math.min(first, n)}</b>, the remainder.`] : [`Dư 0, nên lấy đủ <b>${k}</b> ký tự, không phải 0.`, `Remainder 0, so take a full <b>${k}</b>, not 0.`], { stage: "clean", cur: cuts.length - 1, lines: i ? [3, 4] : [1, 2] });
    }
    const answer = cuts.map(([a, b]) => chars.slice(a, b)).join("-");
    if (answer !== plain) throw new Error("recorded run differs from walking from the right");

    push(3, ["Xong", "Done"], answer ? [`Nối bằng gạch nối: <b>${answer}</b>.`, `Join with dashes: <b>${answer}</b>.`] : ["Trả về <b>chuỗi rỗng</b>.", "Return <b>the empty string</b>."], { stage: "goal", lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ký tự xử lý vài lần: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "Each character is handled a few times: <b>O(n)</b> time, <b>O(n)</b> memory."], { stage: "goal" });
    push(3, ["Điều nên nhớ", "What to remember"], ["Phần lẻ phải nằm ở <b>đầu</b>? Dùng <b>n mod k</b>, hoặc đi từ phải sang trái.", "Must the odd part be at the <b>front</b>? Use <b>n mod k</b>, or walk from right to left."], { stage: "goal" });
    return { s, k, at, chars, first, answer, steps };
  },

  draw(st, g, { s, k, at, chars, first }) {
    const { W } = g, n = chars.length, tones = ["g0", "g1", "g2", "g3", "g4"], stage = st.stage;
    // Each kept character has one key, so it glides from its old place to its new one.
    const start = (j, by, off) => by ? Math.floor((j + off) / k) : 0, off = (k - first % k) % k;
    const cutsGoal = stage === "goal", left = stage === "left", group = (j) => cutsGoal ? start(j, true, off) : left ? start(j, true, 0) : st.cuts.findIndex(([a, b]) => a <= j && j < b);
    const len = !stage ? s.length : n + (cutsGoal || left ? Math.max(0, Math.ceil(n / k) - 1) : 0), room = Math.max(s.length, n + Math.max(0, Math.ceil(n / k) - 1), 5), p = Math.min(56, (W - 10) / room), c = p - Math.min(6, p * .14), y = 46, X = (i) => W / 2 + (i - (len - 1) / 2) * p, size = Math.min(23, c * .56);
    [...(stage ? chars : s)].forEach((ch, i) => {
      if (!stage && ch === "-") return;
      const j = stage ? i : at.indexOf(i), gr = stage ? group(j) : -1, pos = stage ? i + (cutsGoal || left ? gr : 0) : i, cur = st.cur !== undefined && gr === st.cur;
      const bad = left && n % k && gr === Math.floor(n / k);
      g.box("c" + j, X(pos), y, c, Math.max(c, 30), { t: ch, size, c: bad ? "red" : gr >= 0 ? tones[gr % 5] : "soft", fill: gr >= 0 ? "tint" : "pane", on: cur });
    });
    if (!stage) [...s].forEach((ch, i) => { if (ch === "-") g.text("d" + i, X(i), y, "–", { size: 22, c: "red", bold: true }); });
    else if (!n) g.text("none", W / 2, y, ["(chuỗi rỗng)", "(empty string)"], { size: 18, c: "soft" });
    if (cutsGoal || left) for (let q = 1, j = cutsGoal ? first : k; j < n; j += k, q++) g.text("g" + q, X(j + q - 1), y, "–", { size: 22, bold: true, c: "ink" });
    const note = left && n % k ? ["nhóm ngắn nằm sai chỗ", "the short group is in the wrong place"] : stage === "clean" && st.cur === undefined && n ? [`${n} ký tự, nhóm ${k}`, `${n} characters, groups of ${k}`] : "";
    g.text("cap", W / 2, y + 48, note, { size: 16, c: left ? "red" : "soft" });
    g.text("floor", 0, y + 62, "");
  },
};
