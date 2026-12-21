from typing import List


class Solution:
    def getMaxFunctionValue(self, receiver: List[int], k: int) -> int:
        n = len(receiver)
        # jump[x]: where the ball is 2^b passes after x;
        # gain[x]: sum of the ids that receive it during those 2^b passes.
        jump = list(receiver)
        gain = list(receiver)
        pos = list(range(n))   # current holder for each start
        acc = list(range(n))   # running score for each start (starts with x itself)
        while k:
            if k & 1:
                acc = [acc[x] + gain[pos[x]] for x in range(n)]
                pos = [jump[pos[x]] for x in range(n)]
            k >>= 1
            if k:
                # Double the step: 2^(b+1) passes = 2^b passes, then 2^b more.
                gain = [gain[x] + gain[jump[x]] for x in range(n)]
                jump = [jump[jump[x]] for x in range(n)]
        return max(acc)
