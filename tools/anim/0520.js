const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 520, Detect Capital. Counting the capital letters is enough to tell the three allowed patterns apart. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a string rule checking visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["FlaG"] },
    first: { name: ["Chỉ hoa chữ đầu", "First letter only"], input: ["Google"] },
    all: { name: ["Toàn chữ hoa", "All capitals"], input: ["USA"] },
  },
  random() { const n = 2 + Math.floor(Math.random() * 7), w = Array.from({ length: n }, () => "abcdefghijklmnopqrstuvwxyz"[Math.floor(Math.random() * 26)]).join(""), r = Math.random(); return [r < .22 ? w : r < .44 ? w.toUpperCase() : r < .66 ? w[0].toUpperCase() + w.slice(1) : [...w].map((c) => Math.random() < .4 ? c.toUpperCase() : c).join("")]; },
  code: [
    "caps = sum(1 for ch in word if ch.isupper())",
    "return (caps == len(word)",
    "        or caps == 0",
    "        or (caps == 1 and word[0].isupper()))",
  ],

  record([word]) {
    const n = word.length, up = [...word].map((c) => c >= "A" && c <= "Z"), plain = /^([A-Z]+|[a-z]+|[A-Z][a-z]*)$/.test(word), steps = [];
    let caps = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, caps, ...extra }), sum = () => [{ c: "g1", t: [`chữ hoa <strong>${caps}</strong>`, `capitals <strong>${caps}</strong>`] }];

    push(0, [`${word}: viết hoa đúng cách?`, `${word}: proper capitals?`], ["Chỉ có ba cách đúng: <b>TOÀN HOA</b>, <b>toàn thường</b>, hoặc <b>Chỉ hoa chữ đầu</b>.", "Only three ways are right: <b>ALL CAPITALS</b>, <b>all lower case</b>, or <b>Only the first letter</b>."]);
    push(0, plain ? ["Ở đây là đúng", "Here it is right"] : ["Ở đây là sai", "Here it is wrong"], plain ? ["Từ này khớp một trong ba cách.", "The word fits one of the three ways."] : ["Từ này không khớp cách nào.", "The word fits none of them."], { goal: true });
    push(1, ["Đi từng chữ, nhớ đang theo luật nào?", "Track which rule we are in?"], ["Phải xét chữ đầu, chữ thứ hai, rồi các chữ sau: <b>nhiều nhánh</b>, dễ sót.", "First letter, second letter, then the rest: <b>many branches</b>, easy to miss one."]);
    push(1, ["Đếm chữ hoa là đủ", "Counting capitals is enough"], ["Ba cách đúng ứng với số chữ hoa bằng <b>n</b>, bằng <b>0</b>, hoặc bằng <b>1 và nằm ở đầu</b>.", "The three ways mean the count is <b>n</b>, <b>0</b>, or <b>1, standing at the front</b>."]);

    caps = up.filter(Boolean).length;
    push(2, [`Có ${caps} chữ hoa`, `${caps} capital${caps === 1 ? "" : "s"}`], [`Trong tổng số <b>${n}</b> chữ.`, `Out of <b>${n}</b> letter${n === 1 ? "" : "s"}.`], { mark: true, calc: sum(), lines: [0] });
    const rules = [caps === n, caps === 0, caps === 1 && up[0]], say = [[`${caps} ${caps === n ? "=" : "≠"} ${n}`, `${caps} ${caps === n ? "=" : "≠"} ${n}`], [`${caps} ${caps ? "≠" : "="} 0`, `${caps} ${caps ? "≠" : "="} 0`], caps !== 1 ? [`${caps} ≠ 1`, `${caps} ≠ 1`] : up[0] ? ["Đúng 1 chữ hoa, ở đầu", "Exactly 1 capital, at the front"] : ["Đúng 1 chữ hoa, nhưng không ở đầu", "Exactly 1 capital, but not at the front"]], names = [["Toàn chữ hoa?", "All capitals?"], ["Toàn chữ thường?", "All lower case?"], ["Chỉ hoa chữ đầu?", "Only the first letter?"]];
    let answer = false, seen = 0;
    for (let k = 0; k < 3 && !answer; k++) {
      answer = rules[k];
      seen = k + 1;
      push(2, names[k], answer ? [`${say[k][0]}: <b>đúng</b>. Không cần xét tiếp.`, `${say[k][1]}: <b>yes</b>. No need to go on.`] : [`${say[k][0]}: <b>không</b>.`, `${say[k][1]}: <b>no</b>.`], { mark: true, seen, now: k, calc: sum(), lines: [k + 1] });
    }
    if (answer !== plain) throw new Error("recorded run differs from the pattern");

    const end = { mark: true, seen, goal: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [1, 2, 3] });
    push(3, ["Chi phí", "Cost"], ["Đếm một lượt: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One counting pass: <b>O(n)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trước khi viết nhiều nhánh, hãy hỏi: <b>một con số</b> nào đó có tóm gọn được mọi trường hợp không?", "Before writing many branches, ask: is there <b>one number</b> that sums up all the cases?"], end);
    return { word, up, rules, answer, steps };
  },

  draw(st, g, { word, up, rules, answer }) {
    const { W } = g, n = word.length, p = Math.min(58, (W - 10) / Math.max(n, 4)), c = p - Math.min(5, p * .12), y = 40;
    [...word].forEach((ch, k) => g.box("c" + k, W / 2 + (k - (n - 1) / 2) * p, y, c, c, { t: ch, size: c * .52, c: st.goal && !st.mark ? answer ? "g2" : "red" : up[k] ? "g1" : "g0", fill: st.mark && up[k] ? "tint" : "pane", on: st.now === 2 && k === 0 && st.caps === 1 }));
    // The three rules, checked from the top until one holds.
    const w = Math.min(420, W - 12), y0 = 116, rh = 48, names = [["TOÀN HOA: đếm = n", "ALL CAPS: count = n"], ["toàn thường: đếm = 0", "all lower: count = 0"], ["Hoa chữ đầu: đếm = 1, ở đầu", "First only: count = 1, in front"]];
    names.forEach((t, k) => { const known = st.seen > k, ok = known && rules[k]; g.box("r" + k, W / 2, y0 + k * rh, w, rh - 10, { t: [0, 1].map((l) => t[l] + (known ? ok ? "  ✓" : "  ✗" : "")), size: W < 500 ? 16 : 18, c: known ? ok ? "g2" : "red" : "line", fill: ok ? "tint" : "pane", edge: st.now === k ? "ink" : undefined, dim: !known && st.seen > 0 && .5 }); });
    g.text("floor", 0, y0 + 2 * rh + 32, "");
  },
};
