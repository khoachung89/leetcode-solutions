from typing import List


class Solution:
    def bagOfTokensScore(self, tokens: List[int], power: int) -> int:
        tokens = sorted(tokens)
        lo, hi = 0, len(tokens) - 1
        score = best = 0
        while lo <= hi:
            if power >= tokens[lo]:
                # Buy a point with the cheapest token.
                power -= tokens[lo]
                lo += 1
                score += 1
                best = max(best, score)
            elif score > 0 and lo < hi:
                # Sell a point for the most expensive token to afford more cheap ones.
                power += tokens[hi]
                hi -= 1
                score -= 1
            else:
                break
        return best
