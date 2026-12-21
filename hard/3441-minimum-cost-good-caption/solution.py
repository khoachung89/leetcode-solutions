class Solution:
    def minCostGoodCaption(self, caption: str) -> str:
        n = len(caption)
        if n < 3:
            return ""
        INF = float("inf")
        s = [ord(ch) - 97 for ch in caption]
        # f[i][c]: min cost to make caption[i:] good when a run of letter c starts at i
        # (the run has length >= 3 and the next run, if any, uses another letter)
        f = [[INF] * 26 for _ in range(n + 1)]
        # best two values of f[i] so that "min over c' != c" is O(1)
        m1 = [INF] * (n + 1)
        m1c = [-1] * (n + 1)
        m2 = [INF] * (n + 1)

        def other_min(j: int, c: int) -> float:
            if j == n:
                return 0
            return m2[j] if m1c[j] == c else m1[j]

        for i in range(n - 3, -1, -1):
            row = f[i]
            nxt = f[i + 1]
            a, b, d = s[i], s[i + 1], s[i + 2]
            for c in range(26):
                extend = abs(a - c) + nxt[c]  # the run goes on past i + 2
                close = abs(a - c) + abs(b - c) + abs(d - c) + other_min(i + 3, c)  # run is exactly i..i+2
                v = extend if extend < close else close
                row[c] = v
                if v < m1[i]:
                    m2[i] = m1[i]
                    m1[i], m1c[i] = v, c
                elif v < m2[i]:
                    m2[i] = v

        # rebuild the lexicographically smallest optimal string
        out = []
        c = min(range(26), key=lambda x: (f[0][x], x))
        i = 0
        while i < n:
            target = f[i][c]
            can_extend = i + 1 <= n - 3 and abs(s[i] - c) + f[i + 1][c] == target
            close_cost = abs(s[i] - c) + abs(s[i + 1] - c) + abs(s[i + 2] - c)
            nxt_c = -1
            can_close = False
            if i + 3 == n:
                can_close = close_cost == target
            else:
                rest = other_min(i + 3, c)
                if close_cost + rest == target:
                    can_close = True
                    nxt_c = min(x for x in range(26) if x != c and f[i + 3][x] == rest)
            # extending puts c at position i + 3; closing puts nxt_c there
            if can_close and (not can_extend or nxt_c < c):
                out.append(chr(97 + c) * 3)
                i += 3
                c = nxt_c
            else:
                out.append(chr(97 + c))
                i += 1
        return "".join(out)
