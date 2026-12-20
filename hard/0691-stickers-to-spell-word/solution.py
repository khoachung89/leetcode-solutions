from typing import List


class Solution:
    def minStickers(self, stickers: List[str], target: str) -> int:
        n = len(target)
        full = (1 << n) - 1
        # Letter counts of each sticker.
        counts = []
        for s in stickers:
            cnt = [0] * 26
            for ch in s:
                cnt[ord(ch) - 97] += 1
            counts.append(cnt)

        # dp[mask]: fewest stickers that cover exactly the target positions in mask
        # (-1 = not reached). Masks only grow, so increasing order is a valid order.
        dp = [-1] * (1 << n)
        dp[0] = 0
        for mask in range(1 << n):
            if dp[mask] < 0:
                continue
            if mask == full:
                break
            # The first uncovered position must be covered by some sticker; trying
            # only stickers that have its letter avoids useless branches.
            first = 0
            while mask >> first & 1:
                first += 1
            need = ord(target[first]) - 97
            for cnt in counts:
                if cnt[need] == 0:
                    continue
                left = cnt[:]
                nxt = mask
                for i in range(n):  # greedily use the sticker's letters on uncovered positions
                    c = ord(target[i]) - 97
                    if not nxt >> i & 1 and left[c] > 0:
                        left[c] -= 1
                        nxt |= 1 << i
                if dp[nxt] < 0 or dp[nxt] > dp[mask] + 1:
                    dp[nxt] = dp[mask] + 1
        return dp[full]
