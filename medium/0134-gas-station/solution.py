from typing import List


class Solution:
    def canCompleteCircuit(self, gas: List[int], cost: List[int]) -> int:
        total = 0  # net fuel over the whole loop
        tank = 0  # net fuel since the current candidate start
        start = 0
        for i in range(len(gas)):
            diff = gas[i] - cost[i]
            total += diff
            tank += diff
            if tank < 0:
                # no station in start..i can be the start: try i + 1
                start = i + 1
                tank = 0
        return start if total >= 0 else -1
