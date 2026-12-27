const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2124, Check if All A's Appears Before All B's. If any a stands after some b, the string must switch from b to a somewhere in between, so it is enough to look for the neighbouring pair ba. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 9 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aaabbbabb"] },
    ex1: { name: ["Đúng thứ tự", "In order"], input: ["aaabbb"] },
    ex2: { name: ["Chỉ có b", "Only b"], input: ["bbb"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9), k = r(0, n), t = arr(n, (i) => (i < k ? "a" : "b")); if (r(0, 1)) t[r(0, n - 1)] = "ab"[r(0, 1)]; return [t.join("")];
  },
  code: [
    "for i in range(1, len(s)):",
    "    if s[i - 1] == \"b\" and s[i] == \"a\":",
    "        return False",
    "return True",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = []; let hit = -1;
    for (let i = 1; i < n && hit < 0; i++) { if (s[i - 1] === "b" && s[i] === "a") hit = i; S.push({ i, p: s[i - 1] + s[i], bad: hit > 0 }); }
    const answer = hit < 0, fb = s.indexOf("b"), la = s.lastIndexOf("a");
    if (answer !== (fb < 0 || la < fb)) throw new Error("recorded run differs from first b / last a");
    const lure = !answer && s[0] === "a" && s[n - 1] === "b";
    push(0, ["Mọi a có đứng trước mọi b không?", "Is every a before every b?"], ["Chuỗi chỉ gồm a và b. Chỉ có <b>một loại chữ</b> thì cũng tính là đúng.", "The string holds only a and b. If it has only <b>one kind of letter</b>, that counts as true."], { i: -1 });
    push(0, answer ? ["Đúng thứ tự: true", "In order: true"] : ["Có a đứng sau b: false", "An a stands after a b: false"], answer ? ["Không có chữ a nào đứng sau chữ b.", "No a comes after a b."] : [`Chữ a ở vị trí ${la} đứng sau chữ b ở vị trí ${fb}.`, `The a at index ${la} comes after the b at index ${fb}.`], { i: -1, arc: !answer, ok: answer });
    push(1, lure ? ["Chỉ nhìn hai đầu thì bị lừa", "The two ends are misleading"] : ["So mỗi a với mọi b trước nó?", "Check each a against every earlier b?"], lure ? ["Bắt đầu bằng a, kết thúc bằng b, trông như đúng. Còn so mỗi a với mọi b đứng trước thì tốn <b>O(n²)</b>.", "It starts with a and ends with b, so it looks fine. Checking each a against every earlier b costs <b>O(n²)</b>."] : ["Mỗi chữ a lại nhìn hết phần phía trước: <b>O(n²)</b>, dù phần đó đã xem rồi.", "Each a looks through everything before it again: <b>O(n²)</b>, although that part was already seen."], { i: -1, ends: lure });
    push(1, ["Sai ở đâu đó thì có “ba” kề nhau", "Any mistake leaves a “ba” side by side"], ["Đi từ một chữ b tới một chữ a phía sau, chuỗi phải <b>đổi từ b sang a</b> ở đâu đó. Vậy chỉ cần tìm cặp kề nhau <b>ba</b>.", "Walking from a b to a later a, the string must <b>switch from b to a</b> somewhere. So just look for the neighbouring pair <b>ba</b>."], { i: -1, arc: !answer });
    push(2, n > 1 ? ["Xem từng cặp kề nhau", "Look at each neighbouring pair"] : ["Chỉ có một chữ, không có cặp nào", "One letter, so there is no pair"], n > 1 ? [`${n} chữ thì có ${n - 1} cặp. Chỉ cặp <b>ba</b> là lỗi.`, `${n} letters make ${n - 1} pair${es(n - 1)}. Only the pair <b>ba</b> is a mistake.`] : ["Vòng lặp không chạy lần nào.", "The loop never runs."], { i: -1, lines: [0] });
    S.forEach((q) => push(2, [`${q.p[0]} rồi ${q.p[1]}: ${q.bad ? "sai thứ tự" : "được"}`, `${q.p[0]} then ${q.p[1]}: ${q.bad ? "out of order" : "fine"}`], q.bad ? ["Đây là chỗ đổi từ b sang a: trả về <b>false</b>, không cần xem tiếp.", "Here b switches to a: return <b>false</b>, no need to go on."] : q.p === "ab" ? ["Đổi từ a sang b là bước đổi <b>được phép</b>.", "Switching from a to b is the <b>allowed</b> switch."] : ["Hai chữ giống nhau, thứ tự không đổi.", "The same letter twice, nothing changes."], { i: q.i, bad: q.bad, p: q.p, lines: q.bad ? [0, 1, 2] : [0, 1] }));
    end(answer ? ["Không có cặp “ba” nào: <b>true</b>.", "There is no pair “ba”: <b>true</b>."] : [`Cặp “ba” ở vị trí ${hit - 1} và ${hit}: <b>false</b>.`, `The pair “ba” sits at index ${hit - 1} and ${hit}: <b>false</b>.`], ["Mỗi cặp xem một lần: <b>O(n)</b>, bộ nhớ O(1).", "Each pair is seen once: <b>O(n)</b>, with O(1) memory."], ["Điều kiện về thứ tự trên <b>cả chuỗi</b> thường kiểm tra được chỉ bằng <b>hai phần tử kề nhau</b>.", "A condition on the order of a <b>whole string</b> can often be checked on <b>two neighbours</b> at a time."], { i: answer ? -1 : hit, bad: !answer, ok: answer, lines: [answer ? 3 : 2] });
    return { answer, steps, s, n, fb, la };
  },

  draw(st, g, { s, n, fb, la, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 44;
    const R = cells("a", [...s], (v, i) => (st.ok ? "g2" : st.bad && (i === st.i || i === st.i - 1) ? "red#" : st.i > 0 && (i === st.i || i === st.i - 1) ? "g1#" : st.arc && (i === fb || i === la) ? "red" : st.ends && (i === 0 || i === n - 1) ? "g1#" : v === "a" ? "g0" : "g3"), { max: 46, h: 40, size: 20 });
    if (st.arc) g.line("arc", R.X(fb), R.y - 23, R.X(la), R.y - 23, { bend: 24, arrow: true, c: "red", w: 2.4 });
    if (st.i > 0 && !st.done) {
      y += 8;
      const c = st.bad ? "red" : "g2";
      g.box("pr", W / 2, y + 22, 74, 40, { t: st.p, size: 21, bold: true, c, fill: "tint", ink: "ink", r: 8 });
      y += 48;
      note("v", st.bad ? ["“ba”: dừng lại", "“ba”: stop"] : ["không phải “ba”", "not “ba”"], { size: 14, bold: true, c });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
