const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2481, Minimum Cuts to Divide a Circle. Equal slices need evenly spaced radii. A diameter draws two opposite radii at once, so an even count needs half as many cuts, an odd count needs one cut per slice, and one slice needs none. Viewers play, pause, step or scrub, switch language, change speed and try random slice counts from 1 to 12.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6] },
    ex1: { name: ["Số lẻ", "Odd count"], input: [5] },
    ex2: { name: ["Một miếng", "One slice"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 12)];
  },
  code: [
    "def numberOfCuts(n):",
    "    if n == 1:",
    "        return 0",
    "    return n // 2 if n % 2 == 0 else n",
  ],

  record([n]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const even = n % 2 === 0, answer = n === 1 ? 0 : even ? n / 2 : n;
    const left = new Set(Array.from({ length: n }, (_, i) => i)); let plain = 0; if (n > 1) while (left.size) { const a = Math.min(...left); left.delete(a); for (const b of left) if (2 * (b - a) === n) { left.delete(b); break; } plain++; } if (plain !== answer) throw new Error("recorded run differs from pairing the radii");
    const deg = Math.round(3600 / n) / 10, dv = String(deg).replace(".", ","), all = Array.from({ length: n }, (_, i) => i), few = n <= 12;
    push(0, n === 1 ? ["Chia hình tròn thành 1 miếng", "Divide a circle into 1 slice"] : [`Chia hình tròn thành ${n} miếng bằng nhau`, `Divide a circle into ${n} equal slices`], ["Mỗi nhát cắt thẳng là cả một <b>đường kính</b>, hoặc chỉ một <b>bán kính</b> từ tâm ra mép. Cần ít nhất mấy nhát?", "Each straight cut is a whole <b>diameter</b>, or just one <b>radius</b> from the centre to the edge. What is the fewest cuts?"], { cut: [] });
    push(0, n === 1 ? ["Không cần nhát nào", "No cut is needed"] : [`Ít nhất ${answer} nhát`, `The fewest is ${answer} cut${es(answer)}`], n === 1 ? ["Cả hình tròn đã là một miếng.", "The whole circle is already one slice."] : even ? [`${answer} đường kính là đủ ra ${n} miếng.`, `${answer} diameter${es(answer)} already give${answer === 1 ? "s" : ""} ${n} slices.`] : [`${n} miếng, mỗi miếng tốn một nhát.`, `${n} slices, and each costs one cut.`], { cut: n === 1 ? [] : all, fin: 1 });
    push(1, even ? [`Cắt từng bán kính: tốn ${n} nhát`, `Radius by radius: ${n} cuts`] : n === 1 ? ["Công thức “n lẻ thì n nhát” sai ở đây", "The rule “n cuts when n is odd” fails here"] : [`Lấy ${n} chia đôi? Không được`, `Halve ${n}? That fails`], even ? [`Mỗi miếng một nhát thì đúng hình, nhưng tốn <b>${n}</b> nhát, gấp đôi mức cần thiết.`, `One cut per slice gives the right picture but costs <b>${n}</b> cuts, twice as many as needed.`] : n === 1 ? ["Cắt <b>1</b> bán kính thì hình tròn vẫn chỉ là một miếng: nhát đó thừa.", "After <b>1</b> radius cut the circle is still one piece: the cut is wasted."] : [`${n} : 2 = ${String(n / 2).replace(".", ",")} nhát là vô lý. Kéo dài một bán kính qua tâm sẽ <b>chẻ đôi</b> miếng đối diện.`, `${n} / 2 = ${n / 2} cuts makes no sense. Stretching a radius through the centre <b>splits</b> the slice on the other side.`], { cut: even ? all : [0], bad: 1, ext: !even && n > 1 });
    push(1, ["Ý chính: ghép hai bán kính đối diện", "Key idea: pair up opposite radii"], n === 1 ? ["Từ 2 miếng trở lên mới cần cắt. Một miếng thì trả về <b>0</b> ngay.", "Cuts are needed only from 2 slices up. For one slice, return <b>0</b> at once."] : [`Cần ${n} bán kính, cách nhau ${dv}°. Một đường kính vẽ <b>hai</b> bán kính đối diện cùng lúc. ${even ? `${n} chẵn nên bán kính nào cũng có đôi.` : `${n} lẻ nên không bán kính nào có đôi.`}`, `We need ${n} radii, ${deg}° apart. A diameter draws <b>two</b> opposite radii at once. ${even ? `${n} is even, so every radius has a partner.` : `${n} is odd, so no radius has a partner.`}`], { cut: [], plan: n > 1 });
    if (n === 1) push(2, ["n = 1: trả về 0", "n = 1: return 0"], ["Xét trường hợp này trước, vì công thức cho số lẻ sẽ trả về 1.", "Check this case first, because the rule for odd counts would return 1."], { cut: [], lines: [1, 2] });
    else if (few) for (let i = 0; i < answer; i++) { const now = even ? [i, i + n / 2] : [i], done = even ? all.filter((k) => k % (n / 2) <= i) : all.slice(0, i + 1), lf = n - done.length; push(2, even ? [`Nhát ${i + 1}: một đường kính`, `Cut ${i + 1}: a diameter`] : [`Nhát ${i + 1}: một bán kính`, `Cut ${i + 1}: a radius`], even ? [`Xong thêm hai bán kính, ${lf ? `còn ${lf}` : "vậy là đủ"}.`, `Two more radii are done, ${lf ? `${lf} left` : "and that is all of them"}.`] : [`Chỉ xong thêm một bán kính, ${lf ? `còn ${lf}` : "vậy là đủ"}.`, `Only one more radius is done, ${lf ? `${lf} left` : "and that is all of them"}.`], { cut: done, now, plan: 1, k: i + 1, lines: [3] }); }
    else push(2, ["Cắt lần lượt", "Cut one by one"], [`${answer} nhát.`, `${answer} cuts.`], { cut: all, lines: [3] });
    end(n === 1 ? ["Một miếng: <b>0</b> nhát.", "One slice: <b>0</b> cuts."] : even ? [`${n} chẵn: ${n} : 2 = <b>${answer}</b> nhát.`, `${n} is even: ${n} / 2 = <b>${answer}</b> cut${es(answer)}.`] : [`${n} lẻ: <b>${answer}</b> nhát.`, `${n} is odd: <b>${answer}</b> cuts.`], ["Chỉ một phép xét chẵn lẻ: <b>O(1)</b>.", "Just one parity check: <b>O(1)</b>."], ["Nghĩ về <b>hình cuối cùng</b> rồi hỏi một thao tác vẽ được mấy phần của nó. Đừng quên thử n = 1.", "Picture the <b>final result</b>, then ask how much of it one move can draw. And always try n = 1."], { cut: n === 1 ? [] : all, fin: 1, lines: n === 1 ? [1, 2] : [3] });
    return { answer, steps, n };
  },

  draw(st, g, { n, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const R = 92, cx = W / 2, cy = y + R + 8, at = (i, q) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; };
    g.box("disc", cx, cy, 2 * R, 2 * R, { t: "", r: R, c: st.fin ? "g2" : "g0", fill: "tint", layer: 0 });
    for (let i = 0; i < n; i++) { const [a, b] = at(i, R), has = st.cut.includes(i), now = (st.now || []).includes(i); if (has || st.plan) g.line("r" + i, cx, cy, a, b, { c: now ? "g1" : has ? (st.bad ? "red" : st.fin ? "g2" : "g0") : "soft", w: now ? 5 : has ? 3.4 : 1.6, dash: !has, layer: 1 }); }
    if (st.ext) { const [a, b] = at(n / 2, R); g.line("ext", cx, cy, a, b, { c: "red", w: 3, dash: true, layer: 1 }); }
    if (st.fin) for (let i = 0; i < n; i++) { const [a, b] = n === 1 ? [cx, cy] : at(i + .5, R * .66); g.text("m" + i, a, b, String(i + 1), { size: 15, bold: true, c: "ink" }); }
    y = cy + R + 12;
    note("k", st.k ? [`đã cắt ${st.k} nhát`, `${st.k} cut${st.k === 1 ? "" : "s"} so far`] : st.bad && !st.ext ? [`${st.cut.length} nhát`, `${st.cut.length} cut${st.cut.length === 1 ? "" : "s"}`] : st.fin ? [`${n} miếng, ${answer} nhát`, `${n} slice${n === 1 ? "" : "s"}, ${answer} cut${answer === 1 ? "" : "s"}`] : [`cần ${n} miếng`, `${n} slice${n === 1 ? "" : "s"} wanted`], { size: 15, bold: true, c: st.bad ? "red" : st.fin ? "g2" : "ink" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
