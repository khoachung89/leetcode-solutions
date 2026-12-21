from typing import List


class Solution:
    def countDays(self, days: int, meetings: List[List[int]]) -> int:
        meetings.sort()
        covered = 0
        cur_start, cur_end = 0, -1  # current merged block (empty at first)
        for s, e in meetings:
            if s > cur_end:
                covered += cur_end - cur_start + 1  # close the previous block
                cur_start, cur_end = s, e
            else:
                cur_end = max(cur_end, e)
        covered += cur_end - cur_start + 1
        return days - covered
