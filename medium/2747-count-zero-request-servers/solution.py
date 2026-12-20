from typing import List


class Solution:
    def countServers(self, n: int, logs: List[List[int]], x: int, queries: List[int]) -> List[int]:
        logs = sorted(logs, key=lambda e: e[1])
        order = sorted(range(len(queries)), key=lambda i: queries[i])
        cnt = [0] * (n + 1)  # requests per server inside the window
        active = 0  # servers with at least one request in the window
        ans = [0] * len(queries)
        lo = hi = 0
        for qi in order:
            q = queries[qi]
            # add logs with time <= q
            while hi < len(logs) and logs[hi][1] <= q:
                s = logs[hi][0]
                if cnt[s] == 0:
                    active += 1
                cnt[s] += 1
                hi += 1
            # drop logs with time < q - x
            while lo < hi and logs[lo][1] < q - x:
                s = logs[lo][0]
                cnt[s] -= 1
                if cnt[s] == 0:
                    active -= 1
                lo += 1
            ans[qi] = n - active
        return ans
