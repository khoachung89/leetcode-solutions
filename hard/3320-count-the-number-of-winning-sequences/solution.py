from typing import List

MOD = 10**9 + 7
IDX = {"F": 0, "W": 1, "E": 2}


def score(bob: int, alice: int) -> int:
    # Creature c beats creature (c + 2) % 3: F beats E, W beats F, E beats W.
    if bob == alice:
        return 0
    return 1 if (bob + 2) % 3 == alice else -1


class Solution:
    def countWinningSequences(self, s: str) -> int:
        n = len(s)
        off = n  # diff = Bob's points - Alice's points, stored at index diff + n
        size = 2 * n + 1
        # dp[c][d]: Bob sequences so far that end with creature c and have diff d - n.
        dp: List[List[int]] = [[0] * size for _ in range(3)]
        a = IDX[s[0]]
        for c in range(3):
            dp[c][off + score(c, a)] = 1
        for i in range(1, n):
            a = IDX[s[i]]
            total = [(dp[0][d] + dp[1][d] + dp[2][d]) for d in range(size)]
            new = [[0] * size for _ in range(3)]
            for c in range(3):
                shift = score(c, a)
                prev = dp[c]
                row = new[c]
                lo, hi = max(0, -shift), min(size, size - shift)
                for d in range(lo, hi):
                    v = total[d] - prev[d]  # previous creature must differ from c
                    if v:
                        row[d + shift] = v % MOD
            dp = new
        return sum(dp[c][d] for c in range(3) for d in range(off + 1, size)) % MOD
