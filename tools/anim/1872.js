const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1872, Stone Game VIII. Merged stones always sum to a prefix of the original row, so the game becomes choosing prefixes from left to right and is solved from the end. Viewers play, pause, step or scrub, switch language, change speed and try random stones. It reads like a game theory visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, -3, 9, -14, 6, -4]] },
    lc: { name: ["Năm viên", "Five stones"], input: [[-1, 2, -3, 4, -5]] },
    two: { name: ["Buộc phải lấy", "No choice"], input: [[-10, -12]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [Array.from({ length: 5 + R(3) }, () => R(19) - 9)]; },
  code: [
    ["dồn[i] = tổng từ viên đầu tới viên i", "pre[i] = sum of stones from the first to i"],
    ["hơn = dồn[cuối]", "best = pre[last]"],
    ["for i từ kế cuối về viên thứ hai:", "for i from the one before last back to the second:"],
    ["    hơn = max(hơn, dồn[i] − hơn)", "    best = max(best, pre[i] − best)"],
    ["return hơn", "return best"],
  ],

  record([A]) {
    const n = A.length, P = []; A.forEach((v, i) => P.push(v + (i ? P[i - 1] : 0))); const B = Array(n).fill(null); B[n - 1] = P[n - 1]; for (let i = n - 2; i; i--) B[i] = Math.max(B[i + 1], P[i] - B[i + 1]); const ans = B[1]; if (n <= 12) { const go = (L) => { if (L.length < 2) return 0; let b = -Infinity, s = L[0]; for (let k = 1; k < L.length; k++) { s += L[k]; b = Math.max(b, s - go([s, ...L.slice(k + 1)])); } return b; }; if (go(A) !== ans) throw new Error("playing the game out disagrees"); }
    const m = (v) => (v < 0 ? `−${-v}` : String(v)), pa = (v) => (v < 0 ? `(${m(v)})` : m(v)), small = n <= 8 && A.every((v) => Math.abs(v) < 100), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { on: true } : {}, vn = (i) => i + 1;
    push(0, ["Gộp đá từ bên trái", "Merge stones from the left"], ["Alice đi trước, lần lượt với Bob. Mỗi lượt lấy <b>từ hai viên trở lên ở đầu trái</b>, được điểm bằng tổng của chúng, rồi đặt lại <b>một viên bằng tổng đó</b>. Hết khi còn một viên. Alice hơn được Bob mấy điểm?", "Alice moves first, then Bob in turn. A move takes <b>two or more stones from the left end</b>, scores their sum, and puts back <b>one stone of that value</b>. It ends with one stone. By how much can Alice beat Bob?"], S);
    push(1, ["Thử mọi ván?", "Play out every game?"], ["Mỗi viên có thể là chỗ dừng hoặc không: <b>2 mũ n</b> ván, với n tới 100\u00a0000.", "Each stone may or may not end a move: <b>2 to the power n</b> games, with n up to 100,000."], S);
    push(2, ["Viên gộp không làm mất gì", "Merging loses nothing"], ["Viên mới đúng bằng tổng các viên cũ. Vậy lấy tới viên thứ i thì điểm luôn là <b>tổng từ đầu tới i</b>, bất kể trước đó gộp ra sao.", "The new stone equals the old ones combined. So taking up to stone i always scores <b>the sum from the start to i</b>, however earlier merges went."], { ...S, p: true, lines: [0] });
    if (small) { push(2, [`Lấy tới viên cuối`, `Take up to the last stone`], [`Lấy hết thì được <b>${m(P[n - 1])}</b> và ván kết thúc.`, `Taking everything scores <b>${m(P[n - 1])}</b> and ends the game.`], { on: true, p: true, i: n - 1, from: n - 1, lines: [1] }); for (let i = n - 2; i; i--) { const a = P[i] - B[i + 1], up = a > B[i + 1]; push(2, [`Được dừng từ viên ${vn(i)}`, `May stop from stone ${vn(i)} on`], [`Dừng ngay ở viên ${vn(i)}: được ${m(P[i])}, nhưng đối thủ sẽ hơn mình ${m(B[i + 1])}, còn <b>${m(a)}</b>. Đi xa hơn: <b>${m(B[i + 1])}</b>. ${up ? "Dừng ngay tốt hơn." : a === B[i + 1] ? "Hai cách ngang nhau." : "Đi xa hơn tốt hơn."}`, `Stop at stone ${vn(i)}: score ${m(P[i])}, then the rival gains ${m(B[i + 1])}, leaving <b>${m(a)}</b>. Go further: <b>${m(B[i + 1])}</b>. ${up ? "Stopping is better." : a === B[i + 1] ? "It is a tie." : "Going further is better."}`], { on: true, p: true, i, from: i, up, calc: [{ t: `max(${m(B[i + 1])}, ${m(P[i])} − ${pa(B[i + 1])}) = ${m(B[i])}`, c: up ? "g2" : "g0" }], lines: [2, 3] }); } }
    else push(2, ["Tính từ cuối về", "Solve from the end"], ["Ở mỗi chỗ i có hai lựa chọn: <b>dừng ngay</b>, được dồn[i] trừ phần hơn của đối thủ, hoặc <b>đi xa hơn</b>.", "At each i there are two choices: <b>stop here</b>, scoring pre[i] minus the rival's best lead, or <b>go further</b>."], { lines: [1, 2, 3] });
    const F = small ? { on: true, p: true, from: 1, end: true } : {}; push(3, [`Kết quả: ${m(ans)}`, `Result: ${m(ans)}`], [ans < 0 ? `Alice đành thua <b>${m(-ans)}</b> điểm.` : ans ? `Alice hơn Bob <b>${ans}</b> điểm.` : "Hai người <b>hòa</b>.", ans < 0 ? `Alice loses by <b>${-ans}</b> at best.` : ans ? `Alice beats Bob by <b>${ans}</b>.` : "They <b>tie</b>."], { ...F, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Một lượt cộng dồn, một lượt đi về: <b>2n</b> bước, chỉ nhớ một con số.", "One pass of sums and one pass back: <b>2n</b> steps, keeping one number."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trò chơi hai người: nhớ <b>phần hơn của người đang đi</b>, phần của mình là điểm vừa lấy <b>trừ phần hơn của đối thủ</b>.", "In two player games, keep <b>the lead of whoever moves</b>. Yours is what you take <b>minus the rival's lead</b>."], F);
    return { answer: ans, steps, A, P, B, n, m, small };
  },

  draw(st, g, { A, P, B, n, m, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} viên đá`, `${n} stones`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(62, (W - 4) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u; g.text("l1", W / 2, 12, ["các viên đá", "the stones"], { size: 14 }); A.forEach((v, i) => { const tk = st.i !== undefined && i <= st.i; g.box("a" + i, X(i), 48, Math.min(44, u - 5), 40, { t: m(v), size: 17, bold: true, c: tk ? "g1" : "g0", fill: tk ? "tint" : "pane", r: 20 }); });
    if (st.p) { g.text("l2", W / 2, 92, ["dồn: tổng từ viên đầu tới đây", "pre: sum from the first stone to here"], { size: 14 }); P.forEach((v, i) => { const me = i === st.i; g.box("p" + i, X(i), 124, u - 6, 34, { t: m(v), size: 16, bold: true, c: me ? "g1" : i ? "g3" : "line", fill: me ? "tint" : "pane", on: me, dim: !i, r: 5 }); }); g.text("l3", W / 2, 238, ["hơn: người đang đi hơn được mấy điểm", "best: how far ahead the mover can get"], { size: 14 }); P.forEach((_, i) => { if (!i) return; const d = st.from !== undefined && i >= st.from, me = i === st.i, win = st.end && i === 1; g.box("b" + i, X(i), 186, u - 6, 36, { t: d ? m(B[i]) : "", size: 17, bold: true, c: win ? "g2" : me ? "g2" : d ? "g0" : "line", fill: d ? "tint" : "pane", on: me || win, dim: !d, r: 5 }); }); if (st.i !== undefined && st.i < n - 1) { const x = X(st.i); if (st.up) g.line("up", x, 143, x, 165, { c: "g2", w: 3, arrow: true, layer: 2 }); else g.line("lf", X(st.i + 1) - 6, 207, x + 6, 207, { c: "g2", w: 3, arrow: true, bend: 14, layer: 2 }); } }
    g.text("floor", 0, 252, "");
  },
};
