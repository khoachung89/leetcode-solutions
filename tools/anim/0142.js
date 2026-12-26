const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 142, Linked List Cycle II. A slow and a fast runner meet on the loop; coloured stretches and bars show why the head and the meeting point are equally far from the entry, and two walkers then meet there. Viewers play, pause, step or scrub, switch language, change speed and try random lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 2, 9, 4, 6, 1, 8, 5], 3]] },
    tail: { name: ["Đuôi dài, vòng ngắn", "Long tail, short loop"], input: [[[1, 2, 3, 4, 5, 6, 7], 4]] },
    straight: { name: ["Không có vòng", "No loop"], input: [[[1, 2, 3, 4, 5], -1]] },
  },
  random() {
    const int = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), L = int(1, 6), a = int(0, L > 5 ? 2 : L > 3 ? 3 : 4), pool = Array.from({ length: 20 }, (_, k) => k), take = (n) => Array.from({ length: n }, () => pool.splice(int(0, pool.length - 1), 1)[0]);
    return Math.random() < .12 ? [[take(int(3, 6)), -1]] : [[take(a + L), a]];
  },
  code: [
    "slow = fast = head",
    "while fast and fast.next:",
    "    slow = slow.next",
    "    fast = fast.next.next",
    "    if slow is fast:",
    "        finder = head",
    "        while finder is not slow:",
    "            finder = finder.next",
    "            slow = slow.next",
    "        return finder",
    "return None",
  ],

  record([[vals, pos]]) {
    // Nodes are numbered from 0; n stands for null.
    const n = vals.length, steps = [], loop = pos >= 0, a = loop ? pos : n, L = loop ? n - pos : 0, next = (k) => k === n - 1 ? loop ? pos : n : k + 1, sg = (k) => k >= n ? "null" : String(vals[k]).replace("-", "−"), es = (k, w) => `${k} ${w}${k === 1 ? "" : "s"}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    // Where the two runners will meet, found by running them.
    let meet = -1, rounds = 0;
    for (let s = 0, f = 0; f < n && next(f) < n;) { s = next(s); f = next(next(f)); rounds++; if (s === f) { meet = s; break; } }

    push(0, ["Vòng lặp bắt đầu ở nút nào?", "At which node does the loop start?"], ["Đi theo mũi tên từ đầu danh sách. Hãy trả về <b>nút đầu tiên gặp lại lần hai</b>, hoặc null nếu không có vòng.", "Follow the arrows from the head. Return the <b>first node you meet a second time</b>, or null if there is no loop."]);
    push(0, loop ? ["Ở đây có một vòng", "Here there is a loop"] : ["Ở đây không có vòng", "Here there is no loop"], loop ? [`Nút cuối ${sg(n - 1)} trỏ về <b>${sg(pos)}</b>. Vậy ${sg(pos)} là cửa vào vòng, và đó là đáp án. Không được sửa danh sách.`, `The last node ${sg(n - 1)} points to <b>${sg(pos)}</b>. So ${sg(pos)} is the entry of the loop and the answer. The list must not be changed.`] : n ? ["Nút cuối trỏ tới <b>null</b>, đường đi có điểm dừng.", "The last node points to <b>null</b>, so the road ends."] : ["Danh sách <b>rỗng</b>, không có nút nào.", "The list is <b>empty</b>, there are no nodes."], { entry: true });

    push(1, ["Nhớ mọi nút đã qua?", "Remember every node you passed?"], [`Gặp lại nút nào đã nhớ thì đó là cửa vào. Đúng, nhưng phải nhớ ${loop ? `cả ${n} nút` : "mọi nút"}: <b>O(n) bộ nhớ</b>.`, `The first remembered node you see again is the entry. Correct, but it stores ${loop ? `all ${es(n, "node")}` : "every node"}: <b>O(n) memory</b>.`], { seen: true });
    push(1, ["Lấy luôn chỗ rùa và thỏ gặp nhau?", "Just take where slow and fast meet?"], !loop ? ["Bài 141 dùng hai người chạy để biết có vòng hay không. Nhưng chỗ họ gặp nhau <b>thường không phải</b> cửa vào.", "Problem 141 uses two runners to tell whether there is a loop. But where they meet is <b>usually not</b> the entry."]
      : meet === pos ? [`Ở đây họ gặp nhau đúng ở cửa vào ${sg(pos)}, nhưng chỉ <b>tình cờ</b>: vì đoạn đuôi dài ${a}, chia hết cho độ dài vòng ${L}.`, `Here they do meet at the entry ${sg(pos)}, but only <b>by luck</b>: the tail length ${a} is a multiple of the loop length ${L}.`]
        : [`Người chạy nhanh và chậm (bài 141) gặp nhau ở <b>${sg(meet)}</b>, còn cửa vào là <b>${sg(pos)}</b>. Chỗ gặp không phải đáp án.`, `The slow and fast runners (problem 141) meet at <b>${sg(meet)}</b>, but the entry is <b>${sg(pos)}</b>. The meeting point is not the answer.`], { entry: loop, meet });

    push(2, ["Ý chính: chỗ gặp vẫn rất có ích", "Key idea: the meeting point still helps"], ["Đi từ <b>đầu danh sách</b> và đi từ <b>chỗ gặp</b>, cùng tốc độ, sẽ chạm nhau đúng ở cửa vào. Trước hết hãy tìm chỗ gặp.", "Walk from the <b>head</b> and from the <b>meeting point</b> at the same speed, and you meet right at the entry. First, find the meeting point."]);
    let slow = n ? 0 : n, fast = slow, r = 0, answer = -1;
    push(2, ["Hai người cùng xuất phát", "Two runners start together"], n ? ["<b>Chậm</b> mỗi lượt đi 1 nút, <b>nhanh</b> mỗi lượt đi 2 nút.", "<b>Slow</b> goes 1 node per round, <b>fast</b> goes 2."] : ["Danh sách rỗng, cả hai đứng ngay ở <b>null</b>.", "The list is empty, both stand on <b>null</b>."], { slow, fast, lines: [0] });
    while (fast < n && next(fast) < n) {
      slow = next(slow); fast = next(next(fast)); r++;
      const met = slow === fast;
      push(2, met ? [`Lượt ${r}: gặp nhau ở ${sg(slow)}`, `Round ${r}: they meet at ${sg(slow)}`] : [`Lượt ${r}`, `Round ${r}`], met ? [`Chậm đã đi ${r} bước, nhanh đi ${2 * r} bước. Gặp nhau nghĩa là <b>có vòng</b>.`, `Slow has walked ${es(r, "step")}, fast ${2 * r}. Meeting means <b>there is a loop</b>.`] : [`Chậm tới <b>${sg(slow)}</b>, nhanh tới <b>${sg(fast)}</b>.`, `Slow reaches <b>${sg(slow)}</b>, fast reaches <b>${sg(fast)}</b>.`],
        { slow, fast, met, lines: met ? [1, 2, 3, 4] : [1, 2, 3], calc: [{ c: "g0", t: [`chậm đi <strong>${r}</strong>`, `slow walked <strong>${r}</strong>`] }, { c: "red", t: [`nhanh đi <strong>${2 * r}</strong>`, `fast walked <strong>${2 * r}</strong>`] }] });
      if (met) break;
    }
    let math;
    if (slow === fast && slow < n && r) {
      const b = r - a, c = L - b, k = r / L;
      if (r % L || a !== k * L - b || (pos + b % L - slow) % L) throw new Error("distances do not add up");
      math = { a, b, c, k, L };
      push(2, ["Đặt tên cho các đoạn đường", "Name the stretches of road"], [`<b>a = ${a}</b>: từ đầu tới cửa vào. <b>b = ${b}</b>: từ cửa vào tới chỗ gặp. <b>c = ${c}</b>: từ chỗ gặp đi tiếp về cửa vào. Cả vòng dài L = ${L}.`, `<b>a = ${a}</b>: head to entry. <b>b = ${b}</b>: entry to meeting point. <b>c = ${c}</b>: on from there back to the entry. The whole loop is L = ${L}.`], { math, meet: slow });
      push(2, ["Nhanh hơn chậm đúng một số vòng", "Fast is ahead by whole laps"], [`Nhanh đi gấp đôi chậm, và phần dư là ${k === 1 ? "đúng 1 vòng" : k + " vòng tròn"}. Vậy quãng đường của chậm cũng bằng phần dư đó: <b>a + b = ${k === 1 ? "L" : k + "L"}</b>.`, `Fast walked twice as far as slow, and the extra is exactly ${es(k, "lap")}. So slow's own walk equals that extra: <b>a + b = ${k === 1 ? "L" : k + "L"}</b>.`], { math, meet: slow, bars: "walk" });
      push(2, ["Suy ra hai đường dài bằng nhau", "So the two roads are equally long"], [k === 1 ? "Bớt b ở hai vế: <b>a = L − b = c</b>. Từ đầu hay từ chỗ gặp, đi a bước đều tới cửa vào." : `Bớt b ở hai vế: <b>a = c</b> cộng ${k - 1} vòng. Từ chỗ gặp đi a bước cũng dừng <b>đúng ở cửa vào</b>.`, k === 1 ? `Take b from both sides: <b>a = L − b = c</b>. From the head or from the meeting point, ${es(a, "step")} lead${a === 1 ? "s" : ""} to the entry.` : `Take b from both sides: <b>a = c</b> plus ${es(k - 1, "lap")}. From the meeting point, ${es(a, "step")} also end <b>right at the entry</b>.`], { math, meet: slow, bars: "same" });
      let finder = 0, walked = 0;
      push(2, a ? ["Người tìm đứng ở đầu danh sách", "The finder stands at the head"] : ["Người tìm đứng ở đầu, gặp luôn", "The finder starts at the head and is done"], a ? [`<b>Tìm</b> ở nút ${sg(0)}, <b>chậm</b> vẫn ở chỗ gặp ${sg(slow)}. Từ giờ cả hai đi từng bước một.`, `<b>Finder</b> is at ${sg(0)}, <b>slow</b> is still at the meeting point ${sg(slow)}. From now on both go one step at a time.`] : [`a = 0, đầu danh sách chính là cửa vào. Tìm và chậm đã đứng <b>cùng một nút</b> ${sg(slow)}.`, `a = 0, the head itself is the entry. Finder and slow already stand on <b>the same node</b> ${sg(slow)}.`], { slow, finder, met: !a, tint: math, lines: a ? [5] : [5, 6, 9] });
      while (finder !== slow) {
        finder = next(finder); slow = next(slow); walked++;
        const hit = finder === slow;
        push(2, hit ? [`Bước ${walked}: gặp nhau ở cửa vào`, `Step ${walked}: they meet at the entry`] : [`Bước ${walked}`, `Step ${walked}`], hit ? [`Cả hai cùng tới <b>${sg(slow)}</b>. Đúng ${a} bước, như đã tính. Đó là nút bắt đầu vòng.`, `Both arrive at <b>${sg(slow)}</b>. Exactly ${es(a, "step")}, as computed. That is where the loop starts.`] : [`Tìm tới <b>${sg(finder)}</b>, chậm tới <b>${sg(slow)}</b>. Còn ${a - walked} bước nữa.`, `Finder reaches <b>${sg(finder)}</b>, slow reaches <b>${sg(slow)}</b>. ${es(a - walked, "step")} to go.`], { slow, finder, met: hit, tint: math, lines: hit ? [6, 7, 8, 9] : [6, 7, 8] });
      }
      answer = finder;
    } else push(2, ["Nhanh hết đường", "Fast runs out of road"], [`${fast >= n ? "Nhanh đã tới <b>null</b>" : `Sau nút ${sg(fast)} là <b>null</b>`}. Đường có điểm cuối thì <b>không có vòng</b>, trả về null.`, `${fast >= n ? "Fast has reached <b>null</b>" : `After node ${sg(fast)} comes <b>null</b>`}. A road with an end has <b>no loop</b>, so return null.`], { slow, fast, lines: [1, 10] });
    if (answer !== pos) throw new Error("wrong entry");

    const last = loop ? { entry: true, slow: answer, finder: answer, met: true } : { slow, fast };
    push(3, ["Xong", "Done"], loop ? [`Đáp án là nút <b>${sg(answer)}</b>, ở vị trí ${answer} tính từ 0.`, `The answer is node <b>${sg(answer)}</b>, at position ${answer} counting from 0.`] : ["Đáp án là <b>null</b>: danh sách không có vòng.", "The answer is <b>null</b>: the list has no loop."], last);
    push(3, ["Chi phí", "Cost"], ["Chậm gặp nhanh trước khi đi hết một vòng, rồi đi thêm <b>a</b> bước nữa: thời gian <b>O(n)</b>. Chỉ ba con trỏ: bộ nhớ <b>O(1)</b>.", "Slow is met by the end of its first lap, then takes <b>a</b> more steps: <b>O(n)</b> time. Just three pointers: <b>O(1)</b> memory."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Nhanh gấp đôi chậm, nên chậm luôn đi được <b>trọn số vòng</b> khi gặp. Vì vậy đầu danh sách và chỗ gặp cách cửa vào như nhau.", "Fast is twice as fast, so at the meeting slow has walked <b>whole laps</b>. That makes the head and the meeting point equally far from the entry."], last);
    return { vals, pos, answer, steps };
  },

  draw(st, g, { vals, pos }) {
    const { W } = g, n = vals.length, wide = W >= 700, loop = pos >= 0, a = loop ? pos : n - 1, L = n - pos, sg = (v) => String(v).replace("-", "−");
    const R = loop ? Math.min(wide ? 92 : 74, (34 + L * 8) * (wide ? 1.25 : 1)) : 0, room = loop ? W - 2 * R - 42 : (W - 44) * a / Math.max(1, n), pitch = Math.min(wide ? 92 : 62, room / Math.max(1, a)), d = Math.min(wide ? 42 : 34, a ? Math.max(28, pitch * .68) : 34);
    const span = a * pitch + 2 * R, x0 = loop ? (W - span) / 2 : (W - n * pitch) / 2 - 2, cy = (loop ? wide ? 92 : 74 : 40) + 54, cx = x0 + a * pitch + R;
    const ang = (j) => Math.PI + 2 * Math.PI * j / L, P = (k) => loop && k >= pos ? [cx + R * Math.cos(ang(k - pos)), cy + R * Math.sin(ang(k - pos))] : [x0 + pitch * k, cy];
    const m = st.math || st.tint;

    for (let k = 0; k < (loop ? pos : n); k++) {
      const [x, y] = P(k), tail = m && loop, end = k === n - 1;
      g.line("e" + k, x + d / 2 + 3, y, x + pitch - (end ? 20 : d / 2 + 5), y, { arrow: true, c: tail ? "g1" : "soft", w: tail ? 4 : 2 });
    }
    if (!loop) g.text("null", x0 + pitch * n + 4, cy, "null", { size: 16, c: "ink" });
    if (loop) for (let j = 0; j < L; j++) {
      // One arrow of the ring; a loop of one node is drawn in two halves.
      const gap = (d / 2 + 4) / R * L / (2 * Math.PI), parts = L === 1 ? [[gap, .5], [.5, 1 - gap]] : [[j + gap, j + 1 - gap]], c = m ? j < m.b ? "g3" : "g4" : "soft";
      parts.forEach(([u, v], q) => { const at = (t) => [cx + R * Math.cos(ang(t)), cy + R * Math.sin(ang(t))], [x1, y1] = at(u), [x2, y2] = at(v); g.line(`r${j}-${q}`, x1, y1, x2, y2, { bend: R * (1 - Math.cos(Math.PI * (v - u) / L)), arrow: q === parts.length - 1, c, w: m ? 4 : 2 }); });
    }
    vals.forEach((v, k) => {
      const [x, y] = P(k), entry = st.entry && k === pos, mt = st.meet === k, s = st.slow === k, f = st.fast === k, t = st.finder === k, both = st.met && s;
      const c = both || entry ? "g2" : mt ? "red" : f ? "red" : t ? "g1" : s ? "g0" : st.seen ? "g3" : "line";
      g.box("v" + k, x, y, d, d, { t: sg(v), size: d * .46, r: d / 2, c, fill: c === "line" ? "pane" : "tint", on: c !== "line" && !st.seen, pop: both });
    });

    const pill = (key, k, words, c, inner) => {
      const w = 54, [x, y] = P(k), ring = loop && k >= pos;
      let px = x, py = y + (inner ? 1 : -1) * (d / 2 + 18);
      if (k >= n) { px = x0 + pitch * n + 4; py = cy + (inner ? 30 : -30); }
      else if (ring && inner) { const h = Math.max(0, R - d / 2 - 26), t = ang(k - pos); px = cx + Math.max(0, h - 10) * Math.cos(t); py = cy + h * Math.sin(t); }
      else if (ring && y > cy + 4) py = y + d / 2 + 18;
      g.box(key, Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, px)), py, w, 24, { t: words, size: 14, r: 12, c, fill: "solid", layer: 2 });
    };
    if (st.slow !== undefined && n) pill("slow", st.slow, ["chậm", "slow"], "g0", true);
    if (st.fast !== undefined && n) pill("fast", st.fast, ["nhanh", "fast"], "red", false);
    if (st.finder !== undefined) pill("finder", st.finder, ["tìm", "finder"], "g1", false);
    if (st.meet >= 0) pill("meet", st.meet, ["gặp", "meet"], "red", false);
    if (st.entry && loop && st.slow === undefined) { const [x, y] = P(pos); g.text("entry", L === 1 ? x : x - 6, y + d / 2 + 16, ["cửa vào", "entry"], { c: "g2", bold: true, a: pos ? "end" : "middle" }); }
    if (st.math) {
      const mid = (u, v) => { const t = ang((u + v) / 2), h = R - 30; return [cx + (v - u === L ? 0 : h * Math.cos(t)), cy + (v - u === L ? 0 : h * Math.sin(t))]; };
      if (m.a) g.text("ma", x0 + pitch * m.a / 2, cy + d / 2 + 16, `a = ${m.a}`, { c: "g1", bold: true, size: 16 });
      if (m.b) g.text("mb", ...mid(0, m.b), `b = ${m.b}`, { c: "g3", bold: true, size: 16 });
      if (m.c) g.text("mc", ...mid(m.b, L), `c = ${m.c}`, { c: "g4", bold: true, size: 16 });
    }

    // The same distances as bars, one unit per step walked.
    const top = cy + (wide ? 92 : 74) + 62;
    if (st.bars) {
      const lab = 82, walk = st.bars === "walk", laps = (k, tag) => Array.from({ length: k }, (_, i) => [tag + i, "L", m.L, "g0"]);
      const rowsOf = walk ? [[["chậm", "slow"], [["a", "a", m.a, "g1"], ["b", "b", m.b, "g3"]]], [["nhanh", "fast"], [["a", "a", m.a, "g1"], ["b", "b", m.b, "g3"], ...laps(m.k, "L")]]]
        : [[["từ đầu", "from head"], [["a", "a", m.a, "g1"]]], [["từ chỗ gặp", "from meeting"], [["c", "c", m.c, "g4"], ...laps(m.k - 1, "L")]]];
      const most = Math.max(1, ...rowsOf.map(([, r]) => r.reduce((s, x) => s + x[2], 0))), unit = Math.min(wide ? 46 : 32, (W - lab - 14) / most), left = (W - lab - 10 - unit * most) / 2 + lab + 10;
      rowsOf.forEach(([name, row], i) => {
        const y = top + i * 36;
        let x = left;
        g.text("bn" + i, x - 10, y, name, { a: "end", bold: true, c: "ink", size: 14 });
        row.forEach(([key, t, len, c]) => { if (len) g.box(`b${i}${key}`, x + len * unit / 2, y, len * unit - 3, 28, { t: len * unit > 50 ? `${t} = ${len}` : t, size: 15, c, fill: "tint", on: true, r: 4 }); x += len * unit; });
        if (!walk && !m.a) g.text("zero" + i, left + 4, y, ["0 bước", "0 steps"], { a: "start", size: 15 });
      });
    }
    g.text("floor", 0, loop ? top + 50 : cy + 56, "");
  },
};
