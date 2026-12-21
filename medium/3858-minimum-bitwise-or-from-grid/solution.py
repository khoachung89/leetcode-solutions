from typing import List


class Solution:
    def minimumOR(self, grid: List[List[int]]) -> int:
        answer = 0
        forbidden = 0  # bits we have managed to keep out of the OR
        for bit in range(16, -1, -1):  # values are at most 10^5 < 2^17
            trial = forbidden | (1 << bit)
            if all(any(v & trial == 0 for v in row) for row in grid):
                forbidden = trial  # every row still has a usable value
            else:
                answer |= 1 << bit  # this bit cannot be avoided
        return answer
