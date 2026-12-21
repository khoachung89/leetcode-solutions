from typing import List


class Solution:
    def minOrAfterOperations(self, nums: List[int], k: int) -> int:
        zero_mask = 0  # bits we have managed to force to 0 in the final OR
        answer = 0
        for bit in range(29, -1, -1):
            trial = zero_mask | (1 << bit)
            # Greedily cut the array into groups whose AND clears every bit of trial.
            # Each element merged into an unfinished group costs one operation.
            ops = 0
            cur = trial
            for v in nums:
                cur &= v & trial
                if cur:
                    ops += 1
                else:
                    cur = trial  # group finished, start a new one
            if ops <= k:
                zero_mask = trial
            else:
                answer |= 1 << bit
        return answer
