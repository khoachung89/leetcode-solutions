const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 392, Is Subsequence. One pointer walks the long string and another moves on only when its letter is found. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a two pointers visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abc", "ahbgdc"] },
    no: { name: ["Thiếu một chữ", "A letter is missing"], input: ["axc", "ahbgdc"] },
    order: { name: ["Đủ chữ nhưng sai thứ tự", "Right letters, wrong order"], input: ["cab", "abc"] },
  },
  random() {
    const t = Array.from({ length: 5 + Math.floor(Math.random() * 5) }, () => "abcde"[Math.floor(Math.random() * 5)]), s = t.filter(() => Math.random() < .45);
    if (Math.random() < .4) s.push("abcde"[Math.floor(Math.random() * 5)]);
    return [(s.length ? s : ["a"]).join(""), t.join("")];
  },
  code: [
    "i = 0",
    "for ch in t:",
    "    if i < len(s) and s[i] == ch:",
    "        i += 1",
    "return i == len(s)",
  ],

  record([s, t]) {
    const steps = [], links = [], plain = new RegExp("^" + [...t].map((c) => c + "?").join("") + "$").test(s), word = (w) => w || "∅", push = (part, title, text, extra = {}) => steps.push({ part, title, text, links: links.map((l) => [...l]), ...extra });

    push(0, [`${word(s)} có nằm trong ${word(t)}?`, `Is ${word(s)} inside ${word(t)}?`], ["Có thể xóa bớt chữ của t để còn lại đúng s không? <b>Thứ tự phải giữ nguyên</b>, nhưng không cần đứng liền nhau.", "Can letters of t be deleted so that exactly s remains? <b>The order must stay</b>, but the letters need not be adjacent."]);
    push(0, plain ? ["Ở đây là có", "Here it is"] : ["Ở đây là không", "Here it is not"], plain ? [s ? "Mọi chữ của s đều tìm được chỗ, <b>từ trái sang phải</b>." : "Chuỗi rỗng nằm trong <b>mọi chuỗi</b>: xóa hết là xong.", s ? "Every letter of s finds a place, <b>from left to right</b>." : "The empty string is inside <b>every string</b>: just delete everything."] : ["Có chữ của s <b>không tìm được chỗ</b> đúng thứ tự.", "Some letter of s <b>finds no place</b> in the right order."]);
    push(1, ["Thử mọi cách xóa?", "Try every way of deleting?"], [`Mỗi chữ của t giữ hoặc xóa: 2<sup>${t.length}</sup> = <b>${2 ** t.length}</b> cách.`, `Each letter of t is kept or deleted: 2<sup>${t.length}</sup> = <b>${2 ** t.length}</b> way${t.length ? "s" : ""}.`]);
    push(1, ["Gặp là lấy ngay", "Take it as soon as it shows up"], ["Lấy chữ khớp <b>sớm nhất</b> luôn tốt nhất: phần còn lại của t dài hơn, nên <b>không bao giờ thiệt</b>.", "Taking the <b>earliest</b> match is always best: more of t is left, so <b>nothing is ever lost</b>."]);

    let i = 0;
    push(2, ["Bắt đầu từ chữ đầu của s", "Start with the first letter of s"], s ? [`Đang cần: <b>${s[0]}</b>.`, `Looking for: <b>${s[0]}</b>.`] : ["s rỗng, <b>không cần tìm gì</b>.", "s is empty; <b>nothing to look for</b>."], { i, lines: [0] });
    for (let j = 0; j < t.length; j++) {
      const hit = i < s.length && s[i] === t[j], full = i >= s.length;
      if (full) {
        push(2, ["Đã đủ, phần còn lại không quan trọng", "Complete; the rest does not matter"], ["Mọi chữ của s đã có chỗ. Các chữ sau của t bị <b>bỏ qua</b>.", "Every letter of s has its place. The later letters of t are <b>ignored</b>."], { i, j: t.length - 1, rest: j, lines: [1, 2] });
        break;
      }
      if (hit) { links.push([i, j]); i++; }
      push(2, hit ? [`${t[j]}: đúng chữ đang cần`, `${t[j]}: the one we need`] : [`${t[j]}: không phải ${s[i]}`, `${t[j]}: not ${s[i]}`], hit ? i < s.length ? [`Ghép lại. Giờ cần <b>${s[i]}</b>.`, `Match it. Now looking for <b>${s[i]}</b>.`] : ["Ghép lại. s đã <b>đủ hết</b>.", "Match it. s is <b>complete</b>."] : ["Bỏ qua, xem chữ tiếp theo của t.", "Skip it; look at the next letter of t."], { i, j, hit, lines: hit ? [1, 2, 3] : [1, 2] });
    }
    const answer = i === s.length;
    if (answer !== plain) throw new Error("recorded run differs from the pattern match");

    const end = { i, end: true };
    push(3, ["Xong", "Done"], answer ? [`Đã ghép đủ ${s.length} chữ. Trả về <b>true</b>.`, `All ${s.length} letters matched. Return <b>true</b>.`] : [`Hết t mà vẫn còn thiếu <b>${s[i]}</b>. Trả về <b>false</b>.`, `t is over and <b>${s[i]}</b> is still missing. Return <b>false</b>.`], { ...end, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Đi qua t một lần: thời gian <b>O(|t|)</b>. Một con trỏ: bộ nhớ <b>O(1)</b>.", "One pass over t: <b>O(|t|)</b> time. One pointer: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Tham lam</b> đúng khi chọn sớm không làm mất lựa chọn nào. Nếu hỏi rất nhiều s trên cùng một t, hãy lưu vị trí từng chữ rồi tìm nhị phân.", "<b>Greedy</b> works when choosing early costs no options. For many s against the same t, store the positions of each letter and binary search."], end);
    return { s, t, answer, steps };
  },

  draw(st, g, { s, t }) {
    const { W } = g, n = Math.max(s.length, t.length, 4), pitch = Math.min(66, (W - 8) / n), c = Math.min(50, pitch - 5), row = (len) => (k) => W / 2 + (k - (len - 1) / 2) * pitch, S = row(s.length), T = row(t.length), y0 = 46 + c / 2, y1 = y0 + c + 64;
    if (!s) g.text("es", W / 2, y0, ["s rỗng", "s is empty"], { size: 16 });
    if (!t) g.text("et", W / 2, y1, ["t rỗng", "t is empty"], { size: 16 });
    const inS = st.links.map(([a]) => a), inT = st.links.map(([, b]) => b);
    [...s].forEach((ch, k) => { const ok = inS.includes(k), need = st.i === k, lost = st.end && need; g.box("s" + k, S(k), y0, c, c, { t: ch, size: c * .5, c: lost ? "red" : ok ? "g2" : need ? "g0" : "line", fill: ok || need ? "tint" : "pane", on: need || st.hit && k === inS.length - 1 }); });
    [...t].forEach((ch, k) => { const ok = inT.includes(k), now = st.j === k && st.rest === undefined, past = st.j !== undefined && k < st.j || st.end || st.rest !== undefined; g.box("t" + k, T(k), y1, c, c, { t: ch, size: c * .5, c: ok ? "g2" : now ? "red" : "line", fill: ok || now ? "tint" : "pane", on: now, pop: now, dim: past && !ok && .4 }); });
    st.links.forEach(([a, b]) => g.line("m" + a, S(a), y0 + c / 2 + 4, T(b), y1 - c / 2 - 6, { arrow: true, c: "g2", w: 3 }));
    if (st.i !== undefined && st.i < s.length) g.tag("i", S(st.i), y0 - c / 2 - 7, y0 - c / 2 - 34, st.end ? ["thiếu", "missing"] : ["cần", "need"], st.end ? "red" : "g0");
    if (st.j !== undefined && st.rest === undefined) g.tag("j", T(st.j), y1 + c / 2 + 7, y1 + c / 2 + 38, "t", "g1");
    g.text("floor", 0, y1 + c / 2 + 50, "");
  },
};
