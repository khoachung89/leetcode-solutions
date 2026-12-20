from typing import List


class Solution:
    def videoStitching(self, clips: List[List[int]], time: int) -> int:
        # reach[s] = furthest end of any clip that starts at second s
        reach = [0] * time
        for s, e in clips:
            if s < time:
                reach[s] = max(reach[s], e)
        count = 0
        covered = 0  # [0, covered] is covered by the clips chosen so far
        best = 0  # furthest end among clips starting at or before covered
        for t in range(time):
            best = max(best, reach[t])
            if t == covered:  # must pick another clip to go past t
                if best <= t:
                    return -1  # nothing reaches beyond t: a gap
                count += 1
                covered = best
                if covered >= time:
                    break
        return count
