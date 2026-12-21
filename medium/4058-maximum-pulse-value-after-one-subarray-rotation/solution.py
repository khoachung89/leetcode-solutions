from typing import List


class Solution:
    def maxValue(self, nums: List[int]) -> int:
        # w[t] = +nums[t] at even t, -nums[t] at odd t; W[t] = w[0] + ... + w[t-1].
        # Left-rotating nums[l..r] changes the pulse by
        #   -2 * (W[r+1] - W[l+1]) + (sign(r) - sign(l)) * nums[l],
        # where the last term is 0 when l and r have the same parity and 2 * sign(r) * nums[l] otherwise.
        NEG = float("-inf")
        best_same = [NEG, NEG]  # best 2*W[l+1] over l of each parity
        best_odd_l = NEG        # best 2*W[l+1] + 2*nums[l] over odd l (used by even r)
        best_even_l = NEG       # best 2*W[l+1] - 2*nums[l] over even l (used by odd r)
        W = 0       # W[r]
        gain = 0    # doing nothing is allowed
        for r, x in enumerate(nums):
            W1 = W + (x if r % 2 == 0 else -x)  # W[r+1]
            if r > 0:
                cand = max(best_same[r % 2], best_odd_l if r % 2 == 0 else best_even_l)
                gain = max(gain, cand - 2 * W1)
            # index r becomes a possible l for later r
            best_same[r % 2] = max(best_same[r % 2], 2 * W1)
            if r % 2:
                best_odd_l = max(best_odd_l, 2 * W1 + 2 * x)
            else:
                best_even_l = max(best_even_l, 2 * W1 - 2 * x)
            W = W1
        return W + gain
