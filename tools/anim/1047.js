const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1047, Remove All Adjacent Duplicates In String. Each letter either cancels the top of the stack or lands on it. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a stack visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbaca"] },
    chain: { name: ["Triệt tiêu dây chuyền", "A chain reaction"], input: ["abccba"] },
    odd: { name: ["Ba chữ giống nhau", "Three in a row"], input: ["aaa"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 6 + f(4) }, () => "abc"[f(3)]).join("")]; },
  code: [
    "stack = []",
    "for c in s:",
    "    if stack and stack[-1] == c:",
    "        stack.pop()",
    "    else:",
    "        stack.append(c)",
    "return \"\".join(stack)",
  ],

  record([s]) {
    const n = s.length, steps = [], stack = [], dead = [], show = (t) => t ? `“${t}”` : "“”";
    // Reference answer: delete the first pair until none is left.
    let plain = s, m;
    while ((m = /(.)\1/.exec(plain))) plain = plain.slice(0, m.index) + plain.slice(m.index + 2);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stack: [...stack], dead: [...dead], ...extra });

    push(0, ["Hai chữ giống nhau đứng cạnh thì biến mất", "Equal neighbours vanish"], ["Xóa một cặp xong, hai chữ hai bên <b>sát lại nhau</b> và có thể tạo cặp mới. Làm tới khi hết cặp.", "After a pair goes, the letters around it <b>close up</b> and may form a new pair. Go on until none is left."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`${show(s)} còn lại <b>${show(plain)}</b>.`, `${show(s)} leaves <b>${show(plain)}</b>.`]);
    push(1, ["Dò tìm cặp rồi xóa, làm lại từ đầu?", "Find a pair, delete, start over?"], ["Mỗi lần xóa phải <b>dồn cả chuỗi</b>: tới <b>O(n²)</b>.", "Every deletion <b>shifts the whole string</b>: up to <b>O(n²)</b>."]);
    push(1, ["Chỉ cần nhớ chữ ngay trước", "Just remember the letter before"], ["Giữ những chữ còn sống trong <b>ngăn xếp</b>. Chữ mới giống chữ trên đỉnh thì <b>cả hai cùng mất</b>, và chữ bên dưới tự lộ ra.", "Keep the living letters on <b>a stack</b>. If the new one equals the top, <b>both go</b>, and the one below shows up by itself."]);

    push(2, ["Ngăn xếp trống", "The stack is empty"], ["Đọc từ trái sang phải.", "Read from left to right."], { i: -1, lines: [0] });
    [...s].forEach((c, i) => {
      const top = stack[stack.length - 1];
      if (top !== undefined && s[top] === c) { stack.pop(); dead.push(top, i); push(2, [`“${c}” gặp “${c}”: cùng mất`, `“${c}” meets “${c}”: both go`], stack.length ? [`Đỉnh bây giờ là “${s[stack[stack.length - 1]]}”.`, `The top is now “${s[stack[stack.length - 1]]}”.`] : ["Ngăn xếp lại trống.", "The stack is empty again."], { i, boom: [top, i], lines: [1, 2, 3] }); }
      else { stack.push(i); push(2, [`Đặt “${c}” lên đỉnh`, `Put “${c}” on top`], top === undefined ? ["Chưa có gì để so.", "There is nothing to compare with."] : [`Khác chữ “${s[top]}” bên cạnh.`, `It differs from “${s[top]}”.`], { i, lines: [1, 2, 4, 5] }); }
    });
    const answer = stack.map((i) => s[i]).join("");
    if (answer !== plain) throw new Error("recorded run differs from deleting pairs");

    push(3, ["Xong", "Done"], [`Trả về <b>${show(answer)}</b>.`, `Return <b>${show(answer)}</b>.`], { i: n, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ vào một lần, ra nhiều nhất một lần: thời gian và bộ nhớ đều <b>O(n)</b>.", "Each letter goes in once and out at most once: time and memory are both <b>O(n)</b>."], { i: n });
    push(3, ["Điều nên nhớ", "What to remember"], ["“Triệt tiêu với cái gần nhất” là dấu hiệu của <b>ngăn xếp</b>, giống bài 20 (dấu ngoặc). Bài 1209 xóa từng nhóm k chữ.", "“Cancel with the nearest one” points to <b>a stack</b>, as in 20 (brackets). 1209 removes groups of k."], { i: n });
    return { s, answer, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, p = Math.min(56, (W - 12) / Math.max(n, 5)), c = p - Math.min(8, p * .16), y = 12 + c / 2, y2 = y + c + 62, X = (i) => W / 2 + (i - (n - 1) / 2) * p, C = ["g0", "g1", "g2", "g3", "g4"], col = (ch) => C[[...new Set(s)].indexOf(ch) % 5], idx = st.i ?? -1;
    [...s].forEach((ch, i) => { const read = st.part > 1 && i <= idx, now = st.i === i; g.box("t" + i, X(i), y, c, c, { t: ch, size: c * .54, c: col(ch), fill: now ? "tint" : "pane", on: now, dim: read && !now && .3 }); });
    if (st.part > 1) {
      st.stack.forEach((i, k) => g.box("s" + i, X(k), y2, c, c, { t: s[i], size: c * .54, c: col(s[i]), fill: "tint", on: st.i === i, from: [X(i), y] }));
      if (st.boom) st.boom.forEach((i, k) => g.box("s" + i, X(st.stack.length + k), y2, c, c, { t: s[i], size: c * .54, c: "red", dash: true, from: [X(i), y] }));
      g.line("fl", X(0) - c / 2, y2 + c / 2 + 8, X(n - 1) + c / 2, y2 + c / 2 + 8, { c: "soft", w: 3 });
      g.text("lab", W / 2, y2 + c / 2 + 24, ["ngăn xếp (đỉnh bên phải)", "stack (top on the right)"], { size: 14, c: "soft" });
    }
    g.text("floor", 0, y2 + c / 2 + 38, "");
  },
};
