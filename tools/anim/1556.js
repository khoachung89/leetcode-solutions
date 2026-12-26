const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1556, Thousand Separator. Groups of three are anchored at the right end, so cut from the right. Only the leftmost group may be shorter. Viewers play, pause, step or scrub, switch language, change speed and try random numbers with 3 to 10 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1234567] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1234] },
    ex1: { name: ["Không cần dấu chấm", "No dot needed"], input: [987] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(10 ** r(2, 8), 2147483647) % 10 ** r(3, 10)];
  },
  code: [
    "s, parts, end = str(n), [], len(str(n))",
    "while end > 3:",
    "    parts.append(s[end - 3:end])",
    "    end -= 3",
    "parts.append(s[:end])",
    "return \".\".join(reversed(parts))",
  ],

  record([v]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = String(v), n = s.length, cut = []; let e = n; while (e > 3) { e -= 3; cut.push(e); } const answer = [s.slice(0, e), ...[...cut].reverse().map((c) => s.slice(c, c + 3))].join(".");
    if (s.replace(/\B(?=(\d{3})+$)/g, ".") !== answer) throw new Error("differs from the pattern"); const left = s.match(/.{1,3}/g).join("."), bad = left !== answer, lc = []; for (let i = 3; i < n; i += 3) lc.push(i);
    push(0, ["Chấm giữa các nhóm ba chữ số", "Put a dot between groups of three"], [`Viết ${s} sao cho dễ đọc: nhóm ba chữ số, tính <b>từ phải sang</b>.`, `Make ${s} easy to read: groups of three digits, counted <b>from the right</b>.`]);
    push(0, [`Kết quả: ${answer}`, `The result: ${answer}`], cut.length ? [`Cần ${num(cut.length)} dấu chấm.`, `It takes ${numE(cut.length)} dot${es(cut.length)}.`] : ["Không quá ba chữ số nên không cần chấm.", "Three digits or fewer need no dot."], { cut, fin: true });
    push(1, ["Cứ ba chữ số từ bên trái thì chấm?", "A dot after every three from the left?"], bad ? [`Ra <b>${left}</b>, đọc sai hẳn. Nhóm ngắn phải nằm <b>bên trái</b>, không phải bên phải.`, `That gives <b>${left}</b>, which is misleading. The short group belongs on the <b>left</b>, not the right.`] : [`Ở đây không sao vì số chữ số ${n % 3 ? "không quá ba" : "chia hết cho 3"}. Với 1234 thì ra <b>123.4</b>, sai.`, `It does no harm here because there are ${n % 3 ? "at most three digits" : "a multiple of 3 digits"}. For 1234 it gives <b>123.4</b>, wrong.`], bad ? { cut: lc, bad: true } : {});
    push(1, ["Các nhóm bám vào đầu bên phải", "The groups are anchored on the right"], ["Cắt ba chữ số cuối, rồi lại ba chữ số cuối của phần còn lại. Còn <b>không quá ba</b> thì đó là nhóm đầu.", "Cut off the last three digits, then the last three of what remains. When <b>three or fewer</b> are left, that is the first group."]);
    push(2, [`Có ${num(n)} chữ số`, `There ${n === 1 ? "is" : "are"} ${numE(n)} digit${es(n)}`], n > 3 ? ["Nhiều hơn 3 nên phải cắt.", "More than 3, so we must cut."] : ["Không quá 3 nên không phải cắt.", "Not more than 3, so nothing to cut."], { cut: [], end: n, lines: [0] });
    cut.forEach((c, i) => push(2, [`Cắt nhóm ${s.slice(c, c + 3)}`, `Cut off ${s.slice(c, c + 3)}`], c > 3 ? [`Còn ${num(c)} chữ số, vẫn hơn 3: cắt tiếp.`, `${numE(c)} digits remain, still more than 3: cut again.`] : [`Còn ${num(c)} chữ số: dừng cắt.`, `${numE(c)} digit${es(c)} remain${c === 1 ? "s" : ""}: stop cutting.`], { cut: cut.slice(0, i + 1), end: c, now: c, lines: [1, 2, 3] }));
    push(2, [`Nhóm đầu là ${s.slice(0, e)}`, `The first group is ${s.slice(0, e)}`], ["Nhóm duy nhất được phép ngắn hơn ba.", "The only group that may be shorter than three."], { cut, end: 0, now: 0, lines: [4] });
    push(2, ["Nối các nhóm bằng dấu chấm", "Join the groups with dots"], ["Các nhóm được cắt từ phải sang, nên phải <b>đảo lại</b> trước khi nối.", "They were cut from the right, so <b>reverse</b> them before joining."], { cut, fin: true, lines: [5] });
    end([`<b>${answer}</b>.`, `<b>${answer}</b>.`], ["Mỗi chữ số chép một lần: <b>O(số chữ số)</b>.", "Each digit is copied once: <b>O(number of digits)</b>."], ["Chia nhóm thì hỏi trước: các nhóm <b>bám vào đầu nào</b>? Bài 482 cũng cắt từ bên phải.", "When splitting into groups, first ask <b>which end they are anchored to</b>. Problem 482 also cuts from the right."], { cut, fin: true });
    return { answer, steps, s, n, e };
  },

  draw(st, g, { s, n, e, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const C = st.cut || [], c = Math.min(42, (W - 12) / (n + Math.floor((n - 1) / 3) * .45)), gap = c * .45, pos = (i) => i * c + C.filter((k) => k <= i).length * gap, tot = n * c + C.length * gap, X = (i) => W / 2 - tot / 2 + pos(i) + c / 2, col = ["g2", "g3", "g4", "g0"];
    y += 10;
    [...s].forEach((d, i) => { const grp = C.filter((k) => k > i).length, start = C.includes(i) || i === 0, inNow = st.now !== undefined && i >= st.now && i < (st.now ? st.now + 3 : e), free = st.end !== undefined && i < st.end; g.box("d" + i, X(i), y + 21, c - 4, 42, { t: d, size: Math.min(20, c * .5), bold: true, r: 6, ...look(st.bad ? "red" : inNow ? "g1#" : free || !C.length ? "g0" : col[grp % 4]) }); });
    C.forEach((k) => g.text("p" + k, X(k) - c / 2 - gap / 2, y + 34, ".", { size: 26, bold: true, c: st.bad ? "red" : "ink" }));
    y += 54;
    note("k", st.end > 3 ? [`còn ${st.end} chữ số chưa chia`, `${st.end} digits not grouped yet`] : [" ", " "], { size: 13.5 });
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
