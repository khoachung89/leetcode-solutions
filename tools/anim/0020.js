const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 20, Valid Parentheses. Opening brackets pile up on a stack and each closing bracket must match the one on top. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a stack algorithm visualizer.",
  limit: 16,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["{[()]}()"] },
    cross: { name: ["Đan chéo", "Crossed"], input: ["([)]"] },
    open: { name: ["Còn ngoặc chưa đóng", "Left open"], input: ["(()"] },
    early: { name: ["Đóng khi chưa mở", "Closed too soon"], input: ["[])("] },
  },
  random() {
    const open = [], out = [], pick = (s) => s[Math.floor(Math.random() * s.length)], size = 4 + Math.floor(Math.random() * 3) * 2;
    while (out.length < size) {
      if (open.length && (open.length >= Math.min(4, size - out.length) || Math.random() < .45)) out.push({ "(": ")", "[": "]", "{": "}" }[open.pop()]);
      else { open.push(pick("([{")); out.push(open[open.length - 1]); }
    }
    if (Math.random() < .5) out[Math.floor(Math.random() * size)] = pick("()[]{}");
    return [out.join("")];
  },
  code: [
    "pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}",
    "stack = []",
    "for ch in s:",
    "    if ch in pairs:",
    "        if not stack or stack.pop() != pairs[ch]:",
    "            return False",
    "    else:",
    "        stack.append(ch)",
    "return not stack",
  ],

  record([s]) {
    const chars = [...s], n = chars.length, mate = { ")": "(", "]": "[", "}": "{" }, closer = { "(": ")", "[": "]", "{": "}" }, steps = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, chars, ...extra });
    // Reference answer: keep deleting neighbours that match.
    let rest = s;
    while (/\(\)|\[\]|\{\}/.test(rest)) rest = rest.replace(/\(\)|\[\]|\{\}/g, "");

    push(0, ["Các dấu ngoặc có khớp nhau không?", "Do the brackets match?"], [`Chuỗi có ${n} dấu ngoặc. Mỗi ngoặc mở phải được đóng bằng ngoặc <b>cùng loại</b> và <b>đúng thứ tự</b>.`, `The string has ${n} bracket${n === 1 ? "" : "s"}. Each opening one must be closed by the <b>same type</b>, in the <b>right order</b>.`]);
    push(0, rest ? ["Chuỗi này không hợp lệ", "This string is not valid"] : ["Chuỗi này hợp lệ", "This string is valid"], rest ? ["Có ít nhất một dấu ngoặc không tìm được bạn. Ta sẽ xem <b>máy phát hiện ra bằng cách nào</b>.", "At least one bracket has no partner. Let us see <b>how a program finds out</b>."] : ["Dấu nào cũng có bạn. Ta sẽ xem <b>máy kiểm tra bằng cách nào</b>.", "Every bracket has a partner. Let us see <b>how a program checks it</b>."]);

    const trap = { chars: [..."([)]"], trap: true };
    push(1, ["Chỉ đếm thôi có đủ không?", "Is counting enough?"], ["Thử với <b>([)]</b>: một ngoặc tròn mở, một đóng; một ngoặc vuông mở, một đóng. Đếm thì đủ cả.", "Take <b>([)]</b>: one round bracket opens and one closes, one square opens and one closes. The counts agree."], trap);
    push(1, ["Đủ số lượng nhưng vẫn sai", "The counts agree, yet it is wrong"], ["Hai cặp <b>cắt chéo nhau</b>. Ngoặc vuông mở bên trong ngoặc tròn thì phải đóng trước ngoặc tròn. Đếm không thấy được thứ tự.", "The two pairs <b>cross</b>. A square bracket opened inside a round one must close first. Counting cannot see order."], { ...trap, arcs: [[0, 2], [1, 3]] });
    push(1, ["Mở sau thì đóng trước", "Last opened, first closed"], ["Khi gặp một ngoặc đóng, chỉ có <b>ngoặc mở gần nhất chưa đóng</b> mới được ghép với nó. Vậy ta cần nhớ các ngoặc mở theo kiểu chồng đĩa.", "A closing bracket may only match the <b>latest one still open</b>. So we keep the open ones like a pile of plates."], { ...trap, look: [1, 2] });

    const stack = [], done = [];
    let bad = -1;
    const now = () => ({ stack: [...stack], done: done.map((p) => [...p]) });
    push(2, ["Bắt đầu với chồng rỗng", "Start with an empty stack"], ["Gặp ngoặc mở: <b>đặt lên chồng</b>. Gặp ngoặc đóng: <b>lấy cái trên cùng ra</b> xem có khớp không.", "On an opening bracket, <b>put it on the stack</b>. On a closing one, <b>take the top off</b> and see if it matches."], { ...now(), lines: [0, 1] });
    for (let i = 0; i < n; i++) {
      const ch = chars[i];
      if (closer[ch]) {
        stack.push(i);
        push(2, [`${ch} là ngoặc mở`, `${ch} opens`], [`Đặt lên chồng. Từ giờ nó chờ một dấu <b>${closer[ch]}</b>.`, `Put it on the stack. From now on it waits for a <b>${closer[ch]}</b>.`], { ...now(), i, lines: [2, 6, 7] });
        continue;
      }
      const top = stack[stack.length - 1], calc = [{ c: "g1", t: [`${ch} cần <strong>${mate[ch]}</strong>`, `${ch} needs <strong>${mate[ch]}</strong>`] }, { c: "g0", t: [`trên cùng: <strong>${top === undefined ? "trống" : chars[top]}</strong>`, `on top: <strong>${top === undefined ? "nothing" : chars[top]}</strong>`] }];
      if (top === undefined || chars[top] !== mate[ch]) {
        bad = i;
        push(2, top === undefined ? [`${ch} đóng khi chồng trống`, `${ch} closes, but the stack is empty`] : [`${ch} không khớp với ${chars[top]}`, `${ch} does not match ${chars[top]}`], top === undefined ? ["Không còn ngoặc mở nào để ghép. <b>Sai, dừng ngay.</b>", "No open bracket is left to pair with. <b>Wrong, stop here.</b>"] : [`Phải đóng ${chars[top]} trước đã. <b>Sai, dừng ngay</b>, không cần xem phần còn lại.`, `${chars[top]} has to close first. <b>Wrong, stop here</b>, whatever follows.`], { ...now(), i, wrong: true, calc, lines: [2, 3, 4, 5] });
        break;
      }
      push(2, [`${ch} khớp với ${chars[top]} trên cùng`, `${ch} matches the ${chars[top]} on top`], ["Đúng loại. <b>Lấy nó ra khỏi chồng.</b>", "Same type. <b>Take it off the stack.</b>"], { ...now(), i, match: true, calc, lines: [2, 3, 4] });
      stack.pop();
      done.push([top, i]);
    }
    const answer = bad < 0 && !stack.length;
    if (bad < 0) push(2, ["Hết chuỗi, nhìn lại chồng", "End of the string: look at the stack"], stack.length ? [`Chồng còn <b>${stack.length}</b> ngoặc mở chưa được đóng, nên chuỗi <b>sai</b>.`, `<b>${stack.length}</b> open bracket${stack.length === 1 ? " is" : "s are"} still waiting, so the string is <b>not valid</b>.`] : ["Chồng trống: mọi ngoặc mở đều đã được đóng. Chuỗi <b>đúng</b>.", "The stack is empty: every opening bracket was closed. The string is <b>valid</b>."], { ...now(), end: true, lines: [8] });
    if (answer !== !rest) throw new Error("recorded run differs from deleting matching neighbours");

    const last = { ...now(), i: bad < 0 ? undefined : bad, wrong: bad >= 0, end: bad < 0 };
    push(3, ["Xong", "Done"], [`Đáp án là <b>${answer ? "true" : "false"}</b>.`, `The answer is <b>${answer ? "true" : "false"}</b>.`], last);
    push(3, ["Chi phí", "Cost"], ["Mỗi dấu ngoặc lên chồng nhiều nhất một lần và ra nhiều nhất một lần: thời gian <b>O(n)</b>. Chồng có thể chứa tới n dấu: bộ nhớ <b>O(n)</b>.", "Each bracket goes on the stack at most once and comes off at most once: <b>O(n)</b> time. The stack may hold n of them: <b>O(n)</b> memory."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hễ thấy cấu trúc <b>lồng nhau</b>, cái mở sau phải đóng trước, hãy nghĩ tới <b>ngăn xếp</b> (stack).", "Whenever things are <b>nested</b>, so the last opened must close first, think of a <b>stack</b>."], last);
    return { answer, steps, deep: Math.max(1, ...steps.map((x) => x.stack?.length || 0)) };
  },

  draw(st, g, { deep }) {
    const { W } = g, { chars } = st, n = chars.length, pitch = Math.min(70, (W - 4) / n), c = Math.min(54, pitch - 5), y = 96, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, name = st.trap ? "t" : "c";
    const paired = new Set((st.done || []).flat()), top = st.stack?.[st.stack.length - 1];
    chars.forEach((ch, k) => {
      const hot = k === st.i, ok = paired.has(k) || st.match && (hot || k === top), wait = st.stack?.includes(k), look = st.look?.includes(k);
      const col = hot && st.wrong || st.end && wait ? "red" : ok ? "g2" : hot || look ? "red" : wait ? "g0" : "line";
      g.box(name + k, X(k), y, c, c, { t: ch, size: c * .54, c: col, fill: col === "line" ? "pane" : "tint", on: hot || look || st.end && wait, pop: hot });
    });
    const arc = (key, a, b, col, w) => g.line(key, X(a), y - c / 2 - 5, X(b), y - c / 2 - 5, { bend: Math.min(34, 6 + (b - a) * 5), c: col, w });
    (st.arcs || []).forEach(([a, b], k) => arc("x" + a, a, b, k ? "g1" : "red", 3));
    (st.done || []).forEach(([a, b]) => arc("d" + a, a, b, "g2", 2));
    if (st.match) arc("d" + top, top, st.i, "g2", 3);

    const h = 40, w = 66, base = y + c / 2 + 46 + deep * h, mid = W / 2;
    if (st.stack) {
      g.line("wl", mid - w / 2 - 8, base - deep * h - 14, mid - w / 2 - 8, base + 2, { w: 3 });
      g.line("wr", mid + w / 2 + 8, base - deep * h - 14, mid + w / 2 + 8, base + 2, { w: 3 });
      g.line("wb", mid - w / 2 - 8, base + 2, mid + w / 2 + 8, base + 2, { w: 3 });
      g.text("name", mid, base + 20, ["chồng ngoặc đang mở", "stack of open brackets"], { size: 15 });
      st.stack.forEach((i, k) => {
        const last = k === st.stack.length - 1, col = last && st.match ? "g2" : last && st.wrong || st.end ? "red" : "g0";
        g.box("s" + i, mid, base - h / 2 - k * h, w, h - 6, { t: chars[i], size: 22, c: col, fill: "tint", on: last, from: [X(i), y] });
      });
      const ty = base - h / 2 - Math.max(0, st.stack.length - 1) * h;
      if (st.stack.length) g.text("top", mid + w / 2 + 18, ty, ["← trên cùng", "← top"], { a: "start", size: 15, c: st.match ? "g2" : st.wrong || st.end ? "red" : "g0", bold: true });
      else g.text("none", mid, ty, ["trống", "empty"], { size: 15 });
    }
    g.text("floor", 0, base + 24, "");
  },
};
