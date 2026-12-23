const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 479, Largest Palindrome Product. A palindrome is built by mirroring its left half, a square with two strips cut off shows the two factors, and candidates are crossed out from the largest down. Viewers play, pause, step or scrub, switch language, change speed and try other sizes. It reads like a number theory visualizer.",
  samples: {
    main: { name: ["n = 2", "n = 2"], input: [2] },
    three: { name: ["n = 3", "n = 3"], input: [3] },
    eight: { name: ["n = 8", "n = 8"], input: [8] },
  },
  random() { return [1 + Math.floor(Math.random() * 8)]; },
  code: [
    "if n == 1: return 9",
    "B = 10 ** n",
    ["for z in range(1, B):               # từ lớn xuống nhỏ", "for z in range(1, B):               # largest first"],
    "    left = B - z; right = int(str(left)[::-1]); k = 0",
    "    while True:",
    "        s = z + k                   # x + y",
    "        D = s * s - 4 * (right + k * B)",
    ["        if D < 0: break             # sang z tiếp theo", "        if D < 0: break             # try the next z"],
    "        r = isqrt(D)",
    "        if r * r == D:",
    "            x, y = (s - r) // 2, (s + r) // 2",
    "            if x >= 1 and B - y >= B // 10:",
    "                return (left * B + right) % 1337",
    "        k += 1",
  ],

  record([n]) {
    const steps = [], B = 10 ** n, vi = (x) => Number(x).toLocaleString("vi-VN").replace("-", "−"), en = (x) => Number(x).toLocaleString("en-US").replace("-", "−"), rev = (x) => [...String(x)].reverse().join("");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    // Search first, keeping what each candidate looked like.
    const tried = []; let hit = null;
    for (let z = 1; n > 1 && !hit; z++) {
      const left = B - z, right = Number(rev(left)), c = { z, left, right, tries: [] };
      for (let k = 0; ; k++) {
        const s = z + k, D = s * s - 4 * (right + k * B);
        const r = D < 0 ? 0 : Math.floor(Math.sqrt(D));
        c.tries.push({ k, s, D, m: right + k * B, r, sq: D >= 0 && r * r === D });
        if (D < 0) break;
        const x = (s - r) / 2, y = (s + r) / 2;
        if (r * r === D && x >= 1 && B - y >= B / 10) { hit = { ...c, k, s, D, r, x, y }; break; }
      }
      tried.push(c);
    }
    const low = B / 10, P = hit ? String(hit.left) + rev(hit.left) : "9", Z = tried.length, many = 9 * low;
    if (hit && BigInt(B - hit.x) * BigInt(B - hit.y) !== BigInt(P)) throw new Error("the factors do not give the palindrome");
    if (n === 2 || n === 3) { let best = 0; for (let a = low; a < B; a++) for (let b = a; b < B; b++) { const p = a * b; if (p > best && String(p) === rev(p)) best = p; } if (best !== Number(P)) throw new Error("a larger palindrome exists"); }
    const mod = Number(BigInt(P) % 1337n), eg = String(BigInt(low + 1) ** 2n), dig = (k) => k ? `${n} digit${n > 1 ? "s" : ""}` : `${n} chữ số`;

    push(0, ["Số đối xứng là tích của hai số", "A palindrome that is a product"], [`Ví dụ ${low + 1} × ${low + 1} = <b>${eg}</b>: đọc xuôi hay ngược đều như nhau. Cả hai thừa số đều có ${dig(0)}.`, `For example ${low + 1} × ${low + 1} = <b>${eg}</b> reads the same both ways. Each factor has ${dig(1)}.`], { num: eg });
    push(0, ["Tìm số lớn nhất như vậy", "Find the largest one"], [`Trong mọi tích của hai số có ${dig(0)}, tìm số đối xứng <b>lớn nhất</b>. Số có thể rất dài nên đề chỉ hỏi phần dư khi chia cho <b>1337</b>.`, `Among all products of two numbers with ${dig(1)}, find the <b>largest</b> palindrome. It can be very long, so only its remainder modulo <b>1337</b> is asked.`], { num: "?".repeat(n > 1 ? 2 * n : 1) });
    push(1, ["Thử mọi cặp số?", "Try every pair?"], [`Có ${vi(many)} số có ${dig(0)}, tức ${vi(many)} × ${vi(many)} = <b>${vi(many * many)}</b> cặp.${n < 8 ? " Với n = 8 là khoảng 8 triệu tỉ cặp." : " Không thể thử hết."}`, `There are ${en(many)} numbers with ${dig(1)}, so ${en(many)} × ${en(many)} = <b>${en(many * many)}</b> pairs.${n < 8 ? " For n = 8 it is about 8 million billion." : " Trying all is hopeless."}`], { num: "?".repeat(n > 1 ? 2 * n : 1), big: [`${vi(many * many)} cặp`, `${en(many * many)} pairs`] });
    push(1, ["Lật ngược lại, rồi thử chia?", "Turn it around and divide?"], n > 1 ? [`Duyệt số đối xứng từ lớn xuống thì chỉ cần <b>${vi(Z)}</b> số. Nhưng thử chia mỗi số cho mọi số có ${dig(0)} thì tối đa ${vi(Z)} × ${vi(many)} = <b>${vi(Z * many)}</b> phép chia${n > 6 ? ": vẫn quá chậm" : ". Với n = 8 là gần 1000 tỉ"}.`, `Going down the palindromes, only <b>${en(Z)}</b> are needed. But dividing each by every number with ${dig(1)} is up to ${en(Z)} × ${en(many)} = <b>${en(Z * many)}</b> divisions${n > 6 ? ": still too slow" : ". For n = 8 it is almost 1000 billion"}.`] : ["Với n = 1 thì chẳng khó gì. Nhưng với n = 8, thử chia từng số đối xứng cần tới gần <b>1000 tỉ</b> phép chia.", "For n = 1 nothing is hard. But for n = 8, trial division of each palindrome takes almost <b>1000 billion</b> divisions."], { num: "?".repeat(n > 1 ? 2 * n : 1), big: n > 1 ? [`${vi(Z * many)} phép chia`, `${en(Z * many)} divisions`] : null });

    const eqs = (c, t) => [[`z = ${c.z}, right = ${c.right}`], [t.k ? `k = ${t.k}: x·y = ${c.right} + ${t.k}·${B} = ${t.m}` : `k = 0: x·y = ${t.m}`], [`D = ${t.s}² − 4·${t.m} = ${t.D < 0 ? "−" + -t.D : t.D}${t.sq ? ` = ${t.r}²` : ""}`, t.sq ? "g2" : "red"]];
    const chip = (c) => ({ p: String(c.left) + rev(c.left), z: c.z, ok: c.z === hit?.z });
    if (n === 1) {
      push(2, ["n = 1 là trường hợp riêng", "n = 1 is a special case"], ["Ý chính của lời giải là dựng số đối xứng có <b>2n chữ số</b> từ nửa trái. Với n = 1, các số 11, 22, …, 77 đều có thừa số 11 nên không phải tích của hai số một chữ số.", "The main idea builds palindromes with <b>2n digits</b> from their left half. For n = 1 the candidates 11, 22, up to 77 all contain the factor 11, so none is a product of two one-digit numbers."], { num: "77", bad: true, half: true, lines: [0] });
      push(2, ["Vậy đáp án là 9", "So the answer is 9"], ["Số đối xứng lớn nhất còn lại là số một chữ số lớn nhất: 9 = 3 × 3. Còn 88 và 99 thì lớn hơn cả 9 × 9 = 81.", "The largest palindrome left is the largest single digit: 9 = 3 × 3. As for 88 and 99, they exceed 9 × 9 = 81."], { num: "9", ok: true, lines: [0] });
    } else {
      const first = tried[0], top = String(first.left) + rev(first.left);
      push(2, ["Ý 1: nửa trái quyết định tất cả", "Idea 1: the left half decides all"], [`Số đối xứng 2n chữ số là <b>nửa trái, rồi lật gương</b>. Đặt B = ${vi(B)}, nửa trái = B − z. Cho z = 1, 2, 3… là đi từ lớn xuống, và dừng ở số <b>đầu tiên</b> tách được.`, `A palindrome of 2n digits is its <b>left half, then the mirror image</b>. Let B = ${en(B)} and left half = B − z. Taking z = 1, 2, 3… goes from large to small, and we stop at the <b>first</b> that factors.`], { num: top, half: true, next: tried.slice(0, 4).map(chip), lines: [1, 2, 3] });
      push(2, ["Ý 2: vẽ tích thành hình chữ nhật", "Idea 2: draw the product as an area"], ["Viết hai thừa số là B − x và B − y. Lấy hình vuông cạnh B, cắt một dải rộng x và một dải rộng y. Góc <b>x·y</b> bị trừ hai lần, nên phải cộng lại một lần.", "Write the factors as B − x and B − y. Take a square of side B and cut off a strip of width x and one of width y. The corner <b>x·y</b> is subtracted twice, so add it back once."], { num: top, half: true, area: true, eq: [["(B − x)(B − y)"], ["= B² − (x + y)·B + x·y", "g2"], [["(hình không đúng tỉ lệ)", "(not drawn to scale)"], "soft"]], lines: [5, 6] });
      push(2, ["So với hai nửa của số đối xứng", "Match it with the two halves"], ["Nửa trái cho <b>x + y</b>, nửa phải cho <b>x·y</b>. Nếu x·y vượt quá B thì có phần nhớ k tràn sang nửa trái, nên thử k = 0, 1, 2…", "The left half gives <b>x + y</b>, the right half gives <b>x·y</b>. If x·y exceeds B, a carry k spills into the left half, so try k = 0, 1, 2…"], { num: top, half: true, area: true, eq: [["x + y = z + k", "g0"], ["x·y = right + k·B", "g1"]], lines: [4, 5, 6] });
      push(2, ["Biết tổng và tích thì tìm được x, y", "Sum and product give x and y"], ["Tính D = (x + y)² − 4·x·y. Nó chính là <b>(y − x)²</b>, nên D phải là <b>số chính phương</b>. D âm hoặc không chính phương thì loại ngay, khỏi cần thử chia.", "Compute D = (x + y)² − 4·x·y. This equals <b>(y − x)²</b>, so D must be a <b>perfect square</b>. If D is negative or no square, reject at once, with no trial division."], { num: top, half: true, area: true, eq: [["D = (x + y)² − 4·x·y"], ["= (y − x)²", "g2"]], lines: [6, 7, 8, 9] });
      const why = (c) => { const t = c.tries.find((q) => q.D >= 0 && !q.sq) || c.tries.find((q) => q.sq) || c.tries[0]; return t; };
      const show = (c, i, lead) => {
        const t = why(c);
        push(2, [`z = ${vi(c.z)}: loại ${c.left}${rev(c.left)}`, `z = ${en(c.z)}: reject ${c.left}${rev(c.left)}`], [`${lead ? lead[0] : ""}${t.D < 0 ? `D = ${vi(t.D)} là số âm: hai số có tổng ${vi(t.s)} không thể có tích lớn tới ${vi(t.m)}.` : t.sq ? `D = ${vi(t.D)} là số chính phương, nhưng một thừa số không có đúng ${n} chữ số.` : `D = ${vi(t.D)} không phải số chính phương (${vi(t.r)}² = ${vi(t.r * t.r)}). Tăng k nữa thì D âm.`} <b>Loại.</b>`, `${lead ? lead[1] : ""}${t.D < 0 ? `D = ${en(t.D)} is negative: two numbers with sum ${en(t.s)} cannot have a product as big as ${en(t.m)}.` : t.sq ? `D = ${en(t.D)} is a square, but one factor does not have exactly ${n} digits.` : `D = ${en(t.D)} is no perfect square (${en(t.r)}² = ${en(t.r * t.r)}). With a larger k, D turns negative.`} <b>Reject.</b>`], { num: String(c.left) + rev(c.left), half: true, bad: true, area: true, eq: eqs(c, t), done: tried.slice(Math.max(0, i - 3), i + 1).map(chip), lines: t.D < 0 ? [2, 3, 4, 5, 6, 7] : [3, 4, 5, 6, 8, 9, 13] });
      };
      show(tried[0], 0);
      show(tried[1], 1);
      const near = tried.findIndex((c, i) => i > 1 && i < Z - 1 && c.tries.some((t) => t.D >= 0));
      let last = 1;
      if (near > 0) { show(tried[near], near, near > 2 ? [`Đi nhanh qua ${vi(near - 2)} số, số nào cũng có D âm. `, `Fast forward past ${en(near - 2)} more, all with negative D. `] : null); last = near; }
      const skip = Z - 2 - last;
      if (skip > 0) push(2, [`Loại tiếp ${vi(skip)} số`, `Reject ${en(skip)} more`], [`Từ z = ${vi(last + 2)} tới z = ${vi(Z - 1)}, D của số nào cũng âm hoặc không cho hai thừa số hợp lệ. Mỗi số chỉ mất vài phép tính.`, `From z = ${en(last + 2)} to z = ${en(Z - 1)}, D is negative or gives no valid pair of factors. Each candidate costs only a few operations.`], { num: String(tried[Z - 2].left) + rev(tried[Z - 2].left), half: true, bad: true, done: tried.slice(Math.max(0, Z - 5), Z - 1).map(chip), lines: [2, 3, 4, 5, 6, 7, 13] });
      const done = tried.slice(Math.max(0, Z - 4)).map(chip), ht = { k: hit.k, s: hit.s, D: hit.D, m: hit.right + hit.k * B, r: hit.r, sq: true };
      push(2, [`z = ${vi(hit.z)}: D là số chính phương!`, `z = ${en(hit.z)}: D is a perfect square!`], [`x + y = ${vi(hit.s)} và x·y = ${vi(ht.m)}, nên D = ${vi(hit.D)} = <b>${vi(hit.r)}²</b>. Vậy y − x = ${vi(hit.r)}.`, `x + y = ${en(hit.s)} and x·y = ${en(ht.m)}, so D = ${en(hit.D)} = <b>${en(hit.r)}²</b>. Hence y − x = ${en(hit.r)}.`], { num: P, half: true, area: true, eq: eqs(hit, ht), done, lines: [3, 5, 6, 8, 9] });
      push(2, ["Suy ra hai thừa số", "Recover the two factors"], [`x = ${vi(hit.x)}, y = ${vi(hit.y)}. Vậy ${B - hit.x} × ${B - hit.y} = <b>${P}</b>. Cả hai đều có đúng ${n} chữ số, nên dừng.`, `x = ${en(hit.x)} and y = ${en(hit.y)}. So ${B - hit.x} × ${B - hit.y} = <b>${P}</b>. Both have exactly ${n} digits, so stop.`], { num: P, half: true, ok: true, area: true, sol: [hit.x, hit.y], eq: [[`x = (${hit.s} − ${hit.r}) / 2 = ${hit.x}`], [`y = (${hit.s} + ${hit.r}) / 2 = ${hit.y}`], [`${B - hit.x} × ${B - hit.y}`, "g2"]], done, lines: [10, 11, 12] });
    }
    const end = { num: P, half: n > 1, ok: true, area: n > 1, sol: hit && [hit.x, hit.y], eq: hit ? [[`${B - hit.x} × ${B - hit.y}`, "g2"], [`${P} mod 1337 = ${mod}`]] : null };
    push(3, [`Kết quả: ${mod}`, `Result: ${mod}`], [`Số đối xứng lớn nhất là ${P}, chia cho 1337 dư <b>${mod}</b>.${n > 1 ? " Vì đi từ lớn xuống, số đầu tiên tìm thấy chắc chắn là lớn nhất." : ""}`, `The largest palindrome is ${P}, and its remainder modulo 1337 is <b>${mod}</b>.${n > 1 ? " We went downwards, so the first one found is surely the largest." : ""}`], end);
    push(3, ["Chi phí", "Cost"], [`${n > 1 ? `Chỉ thử ${vi(Z)} số đối xứng, mỗi số vài giá trị k. ` : ""}Ngay cả n = 8 cũng chỉ cần khoảng <b>10 nghìn</b> số, nên xong tức thì. Bộ nhớ O(1).`, `${n > 1 ? `Only ${en(Z)} palindromes were tried, each with a few values of k. ` : ""}Even n = 8 needs only about <b>10 thousand</b>, so it is instant. Memory is O(1).`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Kết quả có dạng đặc biệt thì hãy <b>duyệt kết quả</b> thay vì duyệt các cách tạo ra nó. Và biết tổng với tích là đủ để tìm hai số.", "When the result has a special shape, <b>enumerate the results</b>, not the ways to make them. And a sum plus a product is enough to find two numbers."], end);
    return { n, B, answer: mod, steps };
  },

  draw(st, g, { n, B }) {
    const { W } = g, phone = W < 640, s = st.num, L = s.length, c = Math.min(46, (W - 8) / Math.max(2 * n, L)), X = (k) => W / 2 + (k - (L - 1) / 2) * c, y = 30;
    [...s].forEach((ch, k) => {
      const right = st.half && k >= L / 2, col = st.half ? right ? "g1" : "g0" : ch === "?" ? "line" : "g3";
      g.box("d" + k, X(k), y, c - 3, Math.min(42, c + 8), { t: ch, size: Math.min(24, c * .68), c: st.bad ? "red" : col, fill: ch === "?" ? "pane" : "tint", dash: st.bad, on: st.ok });
    });
    if (st.half) {
      const tight = L * c <= 200;
      g.text("hl", tight ? X(L / 2 - .5) - 7 : X(L / 4 - .5), y + 36, ["nửa trái = B − z", "left = B − z"], { a: tight ? "end" : "middle", size: 14, c: "g0", bold: true });
      g.text("hr", tight ? X(L / 2 - .5) + 7 : X(L * .75 - .5), y + 36, tight ? "right" : ["lật gương = right", "mirror = right"], { a: tight ? "start" : "middle", size: 14, c: "g1", bold: true });
    }
    if (st.bad || st.ok) g.text("mark", Math.min(W - 10, X(L - 1) + c / 2 + 14), y, L * c + 40 < W ? st.ok ? "✓" : "✗" : "", { size: 22, bold: true, c: st.ok ? "g2" : "red" });
    // The square of side B with strips x and y cut off (not to scale).
    const S = phone ? 118 : 160, a = 30, b = 42, top = 112, sx = phone ? W / 2 - S / 2 + 18 : W / 2 - 250, tx = phone ? W / 2 : W / 2 + 10, ty = phone ? top + S + 24 : top + 34, sol = st.sol;
    if (st.area) {
      g.box("keep", sx + (S - a) / 2, top + (S - b) / 2, S - a, S - b, { t: ["tích", "product"], size: 16, c: "g2", fill: "tint", on: true, r: 0 });
      g.box("sx", sx + S - a / 2, top + (S - b) / 2, a, S - b, { c: "line", dash: true, r: 0 });
      g.box("sy", sx + (S - a) / 2, top + S - b / 2, S - a, b, { c: "line", dash: true, r: 0 });
      g.box("co", sx + S - a / 2, top + S - b / 2, a, b, { t: "xy", size: 14, c: "g1", fill: "tint", r: 0, on: true });
      g.text("ax", sx + (S - a) / 2, top - 12, sol ? String(B - sol[0]) : "B − x", { size: 14, bold: true, c: "g2" });
      g.text("ax2", sx + S - a / 2 + (sol && String(sol[0]).length > 3 ? 10 : 0), top - 12, sol ? String(sol[0]) : "x", { size: 14, bold: true, c: "ink" });
      g.text("ay", sx - 8, top + (S - b) / 2, sol ? String(B - sol[1]) : "B − y", { a: "end", size: 14, bold: true, c: "g2" });
      g.text("ay2", sx - 8, top + S - b / 2, sol ? String(sol[1]) : "y", { a: "end", size: 14, bold: true, c: "ink" });
    }
    (st.eq || []).forEach(([t, col], i) => g.text("e" + i, tx, ty + i * (phone ? 23 : 34), t, { a: phone ? "middle" : "start", size: phone ? 15 : 19, c: col || "ink", bold: !!col }));
    // Arcs join the digits that must be equal.
    const half = Math.floor(L / 2), ay = y + (st.half ? 50 : 30), deep = Math.min(86, 22 + half * 12);
    if (!st.area) for (let k = 0; k < half; k++) g.line("m" + k, X(k), ay, X(L - 1 - k), ay, { bend: -deep * (half - k) / half, c: "g3", w: 2 });
    if (st.big) g.box("big", W / 2, 236, Math.min(W - 8, 380), 52, { t: st.big, size: phone ? 18 : 22, c: "red", fill: "tint", bold: true });
    if (st.next) {
      g.text("nt", W / 2, 200, ["thử lần lượt, bắt đầu từ z = 1", "tried in this order, starting at z = 1"], { size: 14 });
      const w = Math.max(64, 2 * n * 8.4 + 34), f = Math.min(4, Math.floor((W - 4) / (w + 6)));
      st.next.slice(0, f).forEach((d, i, all) => g.box("c" + d.z, W / 2 + (i - (all.length - 1) / 2) * (w + 6), 232, w, 27, { t: d.p, size: 14 }));
    }
    if (st.num.includes("?")) g.text("q", W / 2, 180, [`${st.num.length} chữ số, đọc ngược vẫn vậy`, `${st.num.length} digit${st.num.length > 1 ? "s" : ""}, the same when reversed`], { size: 15 });
    // The last few candidates.
    const cy = phone ? top + S + 108 : top + S + 38, cw = Math.max(64, 2 * n * 8.4 + 34), fit = Math.min(4, Math.floor((W - 4) / (cw + 6)));
    (st.done || []).slice(-fit).forEach((d, i, all) => g.box("c" + d.z, W / 2 + (i - (all.length - 1) / 2) * (cw + 6), cy, cw, 27, { t: `${d.p} ${d.ok ? "✓" : "✗"}`, size: 14, c: d.ok ? "g2" : "red", fill: d.ok ? "solid" : "pane", dash: !d.ok }));
    g.text("floor", 0, cy + 14, "");
  },
};
