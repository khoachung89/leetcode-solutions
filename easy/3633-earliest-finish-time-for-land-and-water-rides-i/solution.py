from typing import List


class Solution:
    def earliestFinishTime(self, landStartTime: List[int], landDuration: List[int],
                           waterStartTime: List[int], waterDuration: List[int]) -> int:
        def best(first_s, first_d, second_s, second_d):
            done = min(s + d for s, d in zip(first_s, first_d))
            return min(max(done, s) + d for s, d in zip(second_s, second_d))

        return min(best(landStartTime, landDuration, waterStartTime, waterDuration),
                   best(waterStartTime, waterDuration, landStartTime, landDuration))
