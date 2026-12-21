from typing import List


class Solution:
    def maxAlternatingSum(self, nums: List[int]) -> int:
        NEG = float("-inf")
        # a_plus / a_minus: best piece ending at i with nums[i] counted +/-, nothing deleted.
        # b_plus / b_minus: the same, but one element inside the piece was deleted.
        a_plus = a_minus = b_plus = b_minus = NEG
        prev_a_plus = prev_a_minus = NEG  # a-values at i - 2
        best = NEG
        for x in nums:
            na_plus = max(x, a_minus + x)
            na_minus = a_plus - x
            nb_plus = max(b_minus, prev_a_minus) + x  # deletion earlier, or delete i - 1 now
            nb_minus = max(b_plus, prev_a_plus) - x
            prev_a_plus, prev_a_minus = a_plus, a_minus
            a_plus, a_minus, b_plus, b_minus = na_plus, na_minus, nb_plus, nb_minus
            best = max(best, a_plus, a_minus, b_plus, b_minus)
        return int(best)
