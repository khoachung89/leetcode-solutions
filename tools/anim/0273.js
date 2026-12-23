const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 273, Integer to English Words. The digits are cut into groups of three from the right, each group is spelled in hundreds, tens and units, and its words slide in front of the sentence. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a number spelling visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1017000342] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1234567] },
    max: { name: ["Số lớn nhất", "The largest input"], input: [2147483647] },
  },
  random() {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), part = () => [0, R(1, 9), R(10, 19), R(20, 99), R(100, 999), R(100, 999)][R(0, 5)];
    let v = R(1, 999);
    for (let i = R(1, 2); i; i--) v = v * 1000 + part();
    return [v];
  },
  code: [
    'if num == 0: return "Zero"',
    "words, scale = [], 0",
    "while num > 0:",
    "    group = num % 1000",
    "    if group:",
    "        part = below_1000(group) + [SCALES[scale]]",
    "        words = part + words",
    "    num //= 1000; scale += 1",
    "def below_1000(n):",
    '    if n >= 100: say BELOW_20[n // 100], "Hundred"',
    "    n %= 100",
    "    if n >= 20: say TENS[n // 10]; n %= 10",
    ["    if n: say BELOW_20[n]    # 1..19 có tên riêng", "    if n: say BELOW_20[n]    # 1..19 have own names"],
  ],

  ONES: ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"],
  TENS: ["", "Ten", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"],
  SCALES: ["", "Thousand", "Million", "Billion"],
  // Groups of three digits from the left, each with its place: 0 for the lowest group.
  groups_: (v) => { const p = v.toLocaleString("en-US").split(","); return p.map((s, i) => ({ s, v: Number(s), at: p.length - 1 - i })); },

  record([num]) {
    const { ONES, TENS, SCALES } = this, steps = [], F = (x) => [x.toLocaleString("vi-VN"), x.toLocaleString("en-US")], groups = this.groups_(num), N = F(num);
    let said = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, groups, said: said.map((x) => ({ ...x })), done: [], ...extra });
    const spell = (v) => { const out = []; if (v >= 100) out.push(ONES[Math.floor(v / 100)], "Hundred"); v %= 100; if (v >= 20) { out.push(TENS[Math.floor(v / 10)]); v %= 10; } if (v) out.push(ONES[v]); return out; };
    const whole = num ? groups.flatMap((g) => g.v ? [...spell(g.v), SCALES[g.at]].filter(Boolean).map((w, i) => ({ key: g.at + "-" + i, w, g: g.at })) : []) : [{ key: "0-0", w: "Zero", g: 0 }], answer = whole.map((x) => x.w).join(" ");
    const all = { said: whole, done: groups.map((g) => g.at) };

    push(0, ["Đọc số thành chữ tiếng Anh", "Spell a number in English"], [`Viết số <b>${N[0]}</b> bằng chữ tiếng Anh. Mỗi từ viết hoa chữ đầu, cách nhau <b>đúng một dấu cách</b>.`, `Write <b>${N[1]}</b> in English words. Each word starts with a capital, with <b>exactly one space</b> between words.`]);
    push(0, ["Kết quả cần có", "What we want to get"], ["Mỗi màu là một nhóm ba chữ số cùng các từ của nó. Không có từ “and”, không có dấu cách thừa.", "Each colour is one group of three digits with its words. There is no “and” and no extra space."], all);

    // The careless reading: digit by digit, and a scale word after every group, even an empty one.
    const careless = (v) => { const gs = this.groups_(v), out = []; for (const g of gs) { const h = Math.floor(g.v / 100), t = Math.floor(g.v / 10) % 10, u = g.v % 10, teen = t === 1 && u > 0; if (h) out.push({ w: ONES[h], g: g.at }, { w: "Hundred", g: g.at }); if (t) out.push({ w: TENS[t], g: g.at, bad: teen && "teen" }); if (u) out.push({ w: ONES[u], g: g.at, bad: teen && "teen" }); if (g.at) out.push({ w: SCALES[g.at], g: g.at, bad: !g.v && "zero" }); } return out.map((x, i) => ({ ...x, key: "c" + i })); };
    let demo = num, rough = careless(num);
    if (!rough.some((x) => x.bad)) { demo = 1000013; rough = careless(demo); }
    const own = demo === num, dg = { groups: this.groups_(demo), toy: !own }, teen = rough.filter((x) => x.bad === "teen"), zero = rough.filter((x) => x.bad === "zero"), D = F(demo);
    push(1, ["Cách dễ nghĩ: đọc từng chữ số", "The obvious way: digit by digit"], [`${own ? "" : `Thử với ${D[0]}. `}Đọc từng chữ số kèm tên hàng thì ra câu bên dưới. Nghe gần đúng, nhưng những từ có viền đỏ là <b>sai</b>.`, `${own ? "" : `Try ${D[1]}. `}Reading each digit with its place name gives the words below. It sounds close, but the words with a red edge are <b>wrong</b>.`], { ...dg, said: rough });
    push(1, teen.length && zero.length ? ["Hai chỗ hay sai", "Two places where it breaks"] : ["Chỗ hay sai", "Where it breaks"], [[teen.length ? `10 tới 19 có <b>tên riêng</b>: ${ONES[10 + ONES.indexOf(teen[1].w)]}, không phải “Ten ${teen[1].w}”.` : "", zero.length ? `Nhóm toàn số 0 thì <b>không đọc gì</b>, cả chữ “${zero[0].w}” cũng bỏ.` : ""].filter(Boolean).join(" "), [teen.length ? `10 to 19 have <b>their own names</b>: ${ONES[10 + ONES.indexOf(teen[1].w)]}, not “Ten ${teen[1].w}”.` : "", zero.length ? `A group of zeros says <b>nothing at all</b>, not even “${zero[0].w}”.` : ""].filter(Boolean).join(" ")], { ...dg, said: rough });

    push(2, ["Cắt thành nhóm ba chữ số", "Cut into groups of three digits"], num ? ["Tiếng Anh đọc nhóm nào cũng <b>như một số dưới 1000</b>, rồi thêm tên nhóm: Thousand, Million, Billion. Vậy chỉ cần viết một hàm nhỏ cho số dưới 1000.", "English reads every group <b>like a number below 1000</b>, then adds the group's name: Thousand, Million, Billion. So we only need one small routine for numbers below 1000."] : ["Bình thường ta cắt số thành nhóm ba chữ số. Nhưng số 0 không có nhóm nào khác 0, nên phải xử lý riêng.", "Normally we cut the number into groups of three. But 0 has no group with anything to say, so it needs its own rule."], { names: true, lines: num ? [1, 2, 3] : [0] });
    if (!num) { said = whole; push(2, ["Số 0 là trường hợp riêng", "Zero is a special case"], ["Chỉ có số 0 mới đọc là “Zero”. Trong các số khác, chữ số 0 <b>không bao giờ được đọc</b>.", "Only the number 0 itself says “Zero”. Inside any other number, a digit 0 is <b>never spoken</b>."], { lines: [0], names: true }); }
    const done = [];
    let left = num;
    for (const g of num ? [...groups].reverse() : []) {
      const now = Math.floor(left / 1000), base = { now: g.at, done: [...done], names: true }, name = SCALES[g.at], cut = [`${F(left)[0]} chia 1000: dư <b>${g.v}</b>${now ? `, còn lại ${F(now)[0]}` : ""}.`, `${F(left)[1]} divided by 1000 leaves <b>${g.v}</b>${now ? `, with ${F(now)[1]} still to go` : ""}.`];
      left = now;
      if (!g.v) {
        done.push(g.at);
        push(2, [`Nhóm ${name || "cuối"} là 000: bỏ qua`, `The ${name || "last"} group is 000: skip it`], [`${cut[0]} Nhóm này bằng 0 nên không thêm từ nào${name ? `, cả chữ “${name}” cũng không` : ""}.`, `${cut[1]} This group is 0, so it adds no words${name ? `, not even “${name}”` : ""}.`], { ...base, done: [...done], skip: true, lines: [2, 3, 4, 7] });
        continue;
      }
      const words = [], h = Math.floor(g.v / 100), r = g.v % 100, t = Math.floor(r / 10), u = r % 10, add = (...w) => w.forEach((x) => words.push({ key: g.at + "-" + words.length, w: x, g: g.at }));
      push(2, name ? [`Nhóm ${name}: ${g.v}`, `The ${name} group: ${g.v}`] : [`Nhóm cuối: ${g.v}`, `The last group: ${g.v}`], [`${cut[0]} Tách nhóm này thành trăm, chục và đơn vị.`, `${cut[1]} Split this group into hundreds, tens and units.`], { ...base, slots: "", words: [], lines: [2, 3, 4] });
      if (h) { add(ONES[h], "Hundred"); push(2, [`Hàng trăm: ${ONES[h]} Hundred`, `Hundreds: ${ONES[h]} Hundred`], [`Chữ số hàng trăm là ${h}, đọc tên nó rồi thêm “Hundred”. ${r ? `Còn lại ${r}.` : "Phần sau là 00, không đọc nữa."}`, `The hundreds digit is ${h}: say its name, then “Hundred”. ${r ? `That leaves ${r}.` : "The rest is 00, so say nothing more."}`], { ...base, slots: "h", words: [...words], lines: [8, 9, 10] }); }
      if (r >= 20) { add(TENS[t]); if (u) add(ONES[u]); push(2, [`${r}: ${TENS[t]}${u ? " " + ONES[u] : ""}`, `${r}: ${TENS[t]}${u ? " " + ONES[u] : ""}`], u ? [`${r} từ 20 trở lên nên ghép hai từ: hàng chục <b>${TENS[t]}</b>, hàng đơn vị <b>${ONES[u]}</b>.`, `${r} is 20 or more, so join two words: <b>${TENS[t]}</b> for the tens and <b>${ONES[u]}</b> for the units.`] : [`Hàng chục đọc là <b>${TENS[t]}</b>. Hàng đơn vị là 0 nên không đọc.`, `The tens say <b>${TENS[t]}</b>. The units are 0, so they say nothing.`], { ...base, slots: u ? "tu" : "t", words: [...words], lines: u ? [11, 12] : [11] }); }
      else if (r) { add(ONES[r]); push(2, [`${r}: ${ONES[r]}`, `${r}: ${ONES[r]}`], r >= 10 ? [`${r} nằm trong khoảng 10 tới 19, có <b>tên riêng</b>: ${ONES[r]}. Đọc cả hai chữ số bằng một từ.`, `${r} is between 10 and 19, which have <b>their own names</b>: ${ONES[r]}. One word covers both digits.`] : [`Chỉ còn hàng đơn vị: <b>${ONES[r]}</b>. Các chữ số 0 phía trước không đọc.`, `Only the units are left: <b>${ONES[r]}</b>. Zeros before it are not spoken.`].map((x) => t === 0 && g.s.length < 3 && !h ? x.replace(/ Các chữ số 0.*| Zeros before.*/, "") : x), { ...base, slots: r >= 10 ? "tu" : "u", words: [...words], lines: [12] }); }
      if (name) add(name);
      const first = !said.length;
      said = [...words, ...said];
      done.push(g.at);
      push(2, name ? [`Thêm “${name}”`, `Add “${name}”`] : ["Nhóm cuối không có tên", "The last group has no name"], [name ? `Gắn tên nhóm vào sau, rồi đặt cả cụm ${first ? "vào câu" : "<b>trước</b> phần đã có, vì ta đi từ phải sang trái"}.` : "Không thêm tên nhóm nào. Đặt các từ này vào câu.", name ? `Put the group's name after its words, then place them ${first ? "in the sentence" : "<b>in front</b> of what we have, as we go from right to left"}.` : "No group name is needed. Place these words in the sentence."], { ...base, done: [...done], fresh: g.at, said: said.map((x) => ({ ...x })), lines: [5, 6, 7] });
    }
    if (said.map((x) => x.w).join(" ") !== answer) throw new Error("the run and the direct spelling disagree");
    push(3, ["Xong", "Done"], [`${N[0]} đọc là: <b>${answer}</b>.`, `${N[1]} reads: <b>${answer}</b>.`], { ...all, lines: num ? [2] : [0] });
    push(3, ["Chi phí", "Cost"], ["Tối đa 4 nhóm, mỗi nhóm nhiều nhất 4 từ và tên nhóm. Thời gian và bộ nhớ đều là <b>O(1)</b>, hay O(log n) nếu số dài tùy ý.", "At most 4 groups, each with at most 4 words and its name. Time and memory are <b>O(1)</b>, or O(log n) for numbers of any length."], all);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm <b>phần lặp lại</b> (đọc số dưới 1000), viết một hàm cho nó. Gom từ vào danh sách rồi mới nối, để không bị thừa dấu cách.", "Find <b>the part that repeats</b> (a number below 1000) and write one routine for it. Collect words in a list and join at the end, so no stray spaces appear."], all);
    return { answer, steps, big: Math.max(...steps.map((s) => s.said.length)) };
  },

  draw(st, g) {
    const { W } = g, side = W >= 700, tone = ["g0", "g1", "g3", "g4"], SC = PROBLEM.SCALES, gs = st.groups, count = gs.reduce((a, x) => a + x.s.length, 0);
    const c = Math.min(side ? 50 : 36, (W - 4) / (count + (gs.length - 1) * .55)), gap = c * .55, wide = count * c + (gs.length - 1) * gap, y = 26;
    let x = (W - wide) / 2;
    gs.forEach((q, qi) => {
      const now = st.now === q.at, done = st.done.includes(q.at), col = tone[q.at], x1 = x;
      [...q.s].forEach((d, i) => { g.box(`d${q.at}-${q.s.length - i}`, x + c / 2, y, c - 4, 38, { t: d, size: Math.min(24, c * .66), bold: true, c: col, fill: now ? "tint" : done && q.v ? "tint" : "pane", on: now, dim: done && !q.v || st.skip && now ? .4 : 0 }); x += c; });
      if (qi < gs.length - 1) g.text("comma" + q.at, x + gap / 2 - 1, y + 10, ",", { size: 20, c: "ink" });
      if (st.names || st.said.length) { const small = c * q.s.length < 62; g.text("nm" + q.at, Math.max(28, (x1 + x) / 2), y + 33, SC[q.at] || ["(không tên)", "(no name)"], { size: small ? 13 : 15, c: col, bold: true }); }
      if (now) g.line("under", x1 + 2, y + 48, x - 2, y + 48, { c: "red", w: 4 });
      x += gap;
    });
    // Word tiles, wrapped and centred; a tile keeps its key when it moves from the work area into the sentence.
    const size = 16, len = (w) => w.length * 8.8 + 16;
    const tiles = (list, top, max) => {
      const rows = [[]];
      let used = 0;
      for (const w of list) { const l = len(w.w) + 6; if (used + l > max && rows.at(-1).length) { rows.push([]); used = 0; } rows.at(-1).push(w); used += l; }
      rows.forEach((r, ri) => {
        let tx = W / 2 - r.reduce((a, w) => a + len(w.w) + 6, 0) / 2;
        for (const w of r) { const l = len(w.w); g.box("w" + w.key, tx + 3 + l / 2, top + ri * 36, l, 30, { t: w.w, size, c: w.bad ? "red" : tone[w.g], fill: w.bad ? "none" : "tint", on: !!w.bad || st.fresh === w.g, dash: !!w.bad }); tx += l + 6; }
      });
      return rows.length;
    };
    const max = Math.min(W, 760), ys = 112;
    if (st.part === 2) {
      // The group being spelled: hundreds, tens, units.
      const work = st.slots !== undefined, q = gs.find((v) => v.at === st.now), pitch = Math.min(110, W / 3.3), digits = q ? q.s.padStart(3, " ") : "", X = (i) => W / 2 + (i - 1) * pitch;
      if (work) {
        [["trăm", "hundreds"], ["chục", "tens"], ["đơn vị", "units"]].forEach((w, i) => {
          const on = st.slots.includes("htu"[i]), blank = digits[i] === " ";
          g.text("sn" + i, X(i), ys - 14, w, { size: 14, c: on ? "red" : "soft", bold: on });
          g.box("sl" + i, X(i), ys + 16, 44, 36, { t: blank ? "" : digits[i], size: 22, bold: true, c: on ? "red" : tone[st.now], fill: on ? "tint" : "none", on, dash: blank || !on, dim: blank && .4 });
        });
        if (st.words.length) tiles(st.words, ys + 62, W); else g.text("wait", W / 2, ys + 62, ["chưa đọc từ nào của nhóm này", "nothing spoken for this group yet"], { size: 14 });
      } else if (st.skip) g.text("skip", W / 2, ys + 16, ["nhóm 000: không đọc gì", "group 000: say nothing"], { size: 16, bold: true, c: "red" });
      if (st.said.length) { g.text("cap", W / 2, ys + 100, ["câu ghép tới lúc này", "the sentence so far"], { size: 14 }); tiles(st.said, ys + 128, max); }
    } else if (st.said.length) {
      if (st.toy) g.text("toy", W / 2, ys - 12, ["ví dụ nhỏ", "a small example"], { size: 14 });
      tiles(st.said, ys + 16, max);
    }
  },
};
