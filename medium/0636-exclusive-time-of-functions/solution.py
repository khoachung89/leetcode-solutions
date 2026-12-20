from typing import List


class Solution:
    def exclusiveTime(self, n: int, logs: List[str]) -> List[int]:
        res = [0] * n
        stack = []  # ids of functions that have started but not ended
        prev = 0  # start of the time slice not yet charged to anyone
        for log in logs:
            fid, kind, ts = log.split(":")
            fid, t = int(fid), int(ts)
            if kind == "start":
                if stack:
                    res[stack[-1]] += t - prev  # running function owns [prev, t)
                stack.append(fid)
                prev = t
            else:
                res[stack.pop()] += t - prev + 1  # an end time covers the whole unit t
                prev = t + 1
        return res
