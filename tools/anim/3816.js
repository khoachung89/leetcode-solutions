const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3816, Lexicographically Smallest String After Deleting Duplicate Characters. Keep the letters in a stack; a smaller newcomer throws out bigger letters on top as long as another copy survives, and at the end spare letters are trimmed from the tail. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a monotonic stack visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cabacbcb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaccb"] },
    trim: { name: ["Chỉ cắt đuôi", "Only trimming the tail"], input: ["baa"] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 4);
    return [Array.from({ length: n }, () => "abcd"[Math.floor(Math.random() * 4)]).join("")];
  },
  code: [
    ["later = số lần mỗi chữ còn ở phía sau", "later = copies of each letter still ahead"],
    ["for c in s:", "for c in s:"],
    "    later[c] -= 1",
    ["    while đỉnh t > c và t còn bản khác:", "    while top t > c and t has another copy:"],
    ["        bỏ t khỏi ngăn xếp", "        pop t from the stack"],
    ["    đẩy c vào ngăn xếp", "    push c onto the stack"],
    ["while chữ cuối còn bản khác trong ngăn xếp:", "while the last letter has another copy in it:"],
    ["    bỏ chữ cuối", "    drop the last letter"],
    ["return ngăn xếp ghép thành chuỗi", "return the stack as a string"],
  ],

  record([s]) {
    const n = s.length, steps = [], pic = n <= 10, later = {}, inn = {}, stack = []; for (const c of s) later[c] = (later[c] || 0) + 1, inn[c] = 0; const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, q = (x) => (x.length > 24 ? x.slice(0, 22) + "…" : x), letters = Object.keys(later).sort(), snap = (x = {}) => ({ stack: pic ? [...stack] : [], later: { ...later }, inn: { ...inn }, ...x }), log = [], add = (...a) => { if (log.length < 60) log.push(a); };
    for (let i = 0; i < n; i++) { const c = s[i]; later[c]--; let t; while (stack.length && s[t = stack.at(-1)] > c && inn[s[t]] - 1 + later[s[t]] >= 1) { stack.pop(); inn[s[t]]--; const x = s[t], where = later[x] ? inn[x] ? [`còn ở dưới và ở phía sau`, `both below and ahead`] : [`còn ${later[x]} chữ ở phía sau`, `${later[x]} more ahead`] : [`còn ở dưới trong ngăn xếp`, `one lower in the stack`]; add([`${c} < ${x}: bỏ ${x}`, `${c} < ${x}: drop ${x}`], [`Đưa <b>${c}</b> lên sớm hơn thì chuỗi nhỏ hơn. Bỏ ${x} được vì ${where[0]}.`, `Moving <b>${c}</b> earlier makes the string smaller. ${x} can go: ${where[1]}.`], snap({ i, out: t, lines: [3, 4] })); } const top = stack.length ? s[stack.at(-1)] : null; stack.push(i); inn[c]++; add([`Đẩy ${c} vào`, `Push ${c}`], top === null ? [`Ngăn xếp trống, đặt <b>${c}</b> vào.`, `The stack is empty, so <b>${c}</b> goes in.`] : top > c ? [`${top} lớn hơn ${c} nhưng là <b>bản cuối cùng</b>, không được bỏ. Đặt ${c} lên trên.`, `${top} is bigger than ${c} but it is the <b>last copy</b>, so it must stay. Put ${c} on top.`] : top === c ? [`Trùng với đỉnh cũng cứ <b>giữ lại</b>: thêm một ${c} có thể đẩy chữ lớn hơn ra xa.`, `Equal to the top, and still <b>kept</b>: an extra ${c} can push a bigger letter further back.`] : [`Đỉnh ${top} nhỏ hơn ${c}, không có gì để bỏ. Đặt ${c} lên trên.`, `The top ${top} is smaller than ${c}, so nothing to drop. Put ${c} on top.`], snap({ i, isNew: i, lines: [1, 2, 5] })); }
    const before = stack.map((i) => s[i]).join(""); let trims = 0; while (inn[s[stack.at(-1)]] > 1) { const t = stack.pop(); inn[s[t]]--; trims++; add([`Cắt chữ ${s[t]} ở cuối`, `Trim the ${s[t]} at the end`], [`Chuỗi <b>ngắn hơn</b> mà giống phần đầu thì nhỏ hơn. ${s[t]} vẫn còn bản khác phía trước nên cắt được.`, `A <b>shorter</b> string with the same beginning is smaller. Another ${s[t]} remains earlier, so this one can go.`], snap({ i: n, out: t, trim: true, lines: [6, 7] })); }
    const answer = stack.map((i) => s[i]).join(""), kept = [...stack]; if (n <= 9) { let best = null; const need = new Set(s).size; for (let m = 1; m < 1 << n; m++) { let x = ""; for (let i = 0; i < n; i++) if (m >> i & 1) x += s[i]; if (new Set(x).size === need && (best === null || x < best)) best = x; } if (best !== answer) throw new Error("the stack differs from trying every deletion"); }
    const lz = []; { const L = {}; [...s].forEach((c, i) => { L[c] = i; }); [...s].forEach((c, i) => { if (lz.some((x) => s[x] === c)) return; while (lz.length && s[lz.at(-1)] > c && L[s[lz.at(-1)]] > i) lz.pop(); lz.push(i); }); } const lazy = lz.map((i) => s[i]).join(""), bad = lazy !== answer;

    push(0, ["Xóa bớt chữ bị trùng", "Delete duplicate letters"], [`Mỗi lần được xóa một chữ đang có <b>ít nhất hai bản</b>. Nói cách khác: xóa gì cũng được, miễn mỗi loại chữ <b>còn lại ít nhất một</b>.`, `Each move deletes one letter that has <b>at least two copies</b>. In other words: delete freely, as long as <b>at least one</b> of each letter stays.`]);
    push(0, ["Chuỗi đứng đầu từ điển", "First in the dictionary"], [`Muốn chuỗi nhỏ nhất theo thứ tự từ điển. Từ ${q(s)} được <b>${q(answer)}</b>.`, `We want the first string in dictionary order. From ${q(s)} we get <b>${q(answer)}</b>.`], { mark: kept });
    push(1, ["Mỗi chữ giữ đúng một bản?", "Keep exactly one of each?"], bad ? [`Dọn sạch mọi bản trùng thì tốt nhất là <b>${q(lazy)}</b>, nhưng <b>${q(answer)}</b> đứng trước nó. Giữ thêm chữ nhỏ đẩy chữ lớn ra xa.`, `With no duplicates left the best is <b>${q(lazy)}</b>, but <b>${q(answer)}</b> comes before it. Extra small letters push bigger ones back.`] : [`Dọn sạch mọi bản trùng thì được ${q(lazy)}. Ở đây tình cờ đúng, nhưng giữ thêm một chữ nhỏ đôi khi tốt hơn: aacb đứng trước acb.`, `With no duplicates left we get ${q(lazy)}. Here that happens to be right, but keeping an extra small letter can be better: aacb comes before acb.`], { mark: lz, bad });
    push(1, ["Thử mọi cách xóa?", "Try every deletion?"], ["Mỗi chữ giữ hoặc xóa: n chữ có tới 2ⁿ cách. Với <b>100.000</b> chữ thì không thể.", "Each letter stays or goes, up to 2ⁿ ways for n letters. With <b>100,000</b> letters that is hopeless."]);
    push(2, ["Chữ nhỏ muốn đứng trước", "Small letters want to be early"], ["Đọc từ trái sang, xếp chữ vào một <b>ngăn xếp</b>. Chữ mới <b>nhỏ hơn</b> chữ trên đỉnh thì bỏ đỉnh đi, miễn là loại chữ đó <b>còn bản khác</b> ở dưới hoặc ở phía sau.", "Read left to right and put letters on a <b>stack</b>. If the newcomer is <b>smaller</b> than the top, drop the top, provided <b>another copy</b> of it is lower down or still ahead."], { stack: [], lines: [0] });
    for (const [t, x, e] of log) push(2, t, x, e);
    push(3, [`Đáp án: ${q(answer)}`, `Answer: ${q(answer)}`], trims ? [`Đọc xong được ${q(before)}, cắt ${trims} chữ thừa ở đuôi còn <b>${q(answer)}</b>.`, `After reading we had ${q(before)}; trimming ${trims} spare letter${trims > 1 ? "s" : ""} leaves <b>${q(answer)}</b>.`] : [`Đọc xong được <b>${q(answer)}</b>. Chữ cuối là bản duy nhất nên không cắt nữa.`, `After reading we have <b>${q(answer)}</b>. The last letter is the only copy, so nothing is trimmed.`], { mark: kept, stack: kept, final: true, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ vào ngăn xếp một lần và ra nhiều nhất một lần: <b>O(n)</b> thời gian và bộ nhớ.", "Every letter enters the stack once and leaves at most once: <b>O(n)</b> time and memory."], { mark: kept, stack: kept, final: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần chuỗi nhỏ nhất thì dùng <b>ngăn xếp</b>: chữ nhỏ đến sau đẩy chữ lớn ra khi còn được phép. Đừng quên <b>cắt đuôi</b>, vì ngắn hơn là nhỏ hơn.", "For the smallest string, use a <b>stack</b>: a later small letter pushes out bigger ones while that is allowed. And remember to <b>trim the tail</b>, since shorter means smaller."], { mark: kept, stack: kept, final: true });
    return { s, n, pic, letters, answer, steps };
  },

  draw(st, g, { s, n, pic, letters }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`chuỗi dài ${n} chữ`, `a string of ${n} letters`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const a = Math.min(52, (W - 6) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * a, sz = Math.min(38, a - 5), hue = (c) => ["g0", "g1", "g3", "g4"][letters.indexOf(c) % 4], small = { size: side ? 14 : 12.5, c: "soft" };
    g.text("t1", W / 2, 10, st.mark && !st.final ? st.bad ? ["mỗi chữ đúng một bản", "exactly one of each letter"] : ["những chữ được giữ", "the letters that stay"] : ["chuỗi đầu vào", "the input string"], { ...small, c: st.bad ? "red" : "soft" });
    [...s].forEach((c, i) => { const on = st.i === i, gone = st.mark ? !st.mark.includes(i) : st.i !== undefined && i < st.i; g.box("n" + i, X(i), 44, sz, sz, { t: c, size: 19, bold: true, r: 8, c: st.mark && !gone ? st.bad ? "red" : "g2" : hue(c), fill: on || st.mark && !gone ? "tint" : "pane", on, dim: gone && .3 }); });
    if (!st.stack) { g.text("cap", W / 2, 92, ["mỗi loại chữ phải còn ít nhất một", "at least one of each letter must stay"], small); g.text("floor", 0, 122 + 116, ""); return; }
    g.line("base", X(0) - a / 2, 146, X(n - 1) + a / 2, 146, { c: "soft", w: 2 }); g.text("t2", W / 2, 88, st.final ? ["kết quả", "the result"] : ["ngăn xếp, đỉnh ở bên phải", "the stack, its top on the right"], { ...small, c: st.final ? "g2" : "soft" });
    st.stack.forEach((i, z) => g.box("k" + i, X(z), 122, sz, sz, { t: s[i], size: 19, bold: true, r: 8, c: st.final ? "g2" : hue(s[i]), fill: st.final || st.isNew === i ? "solid" : "tint", pop: st.isNew === i })); if (st.out !== undefined) { const z = st.stack.length; g.box("k" + st.out, X(z), 122, sz, sz, { t: s[st.out], size: 19, bold: true, r: 8, c: "red", fill: "pane", dash: true }); g.text("x", X(z), 160, ["bỏ", "out"], { size: 13, bold: true, c: "red" }); }
    if (st.later) { const w = Math.min(130, (W - 4) / letters.length); g.text("t3", W / 2, 184, ["mỗi loại: trong ngăn xếp + còn phía sau", "each letter: in the stack + still ahead"], small); letters.forEach((c, z) => { const x = W / 2 + (z - (letters.length - 1) / 2) * w, left = st.inn[c] + st.later[c] + (st.out !== undefined && s[st.i] === c), lock = left === 1; g.box("c" + c, x, 212, w - 6, 30, { t: `${c}: ${st.inn[c]} + ${st.later[c]}`, size: Math.min(15, w / 5.2), bold: true, r: 8, c: lock ? "red" : hue(c), fill: lock ? "pane" : "tint", dash: lock }); }); g.text("t4", W / 2, 238, ["viền đỏ: bản cuối cùng, không được bỏ", "red outline: the last copy, must stay"], { ...small, size: side ? 13 : 12 }); }
    g.text("floor", 0, 246, "");
  },
};
