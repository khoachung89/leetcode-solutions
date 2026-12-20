from typing import List


class Solution:
    def minimumTimeRequired(self, jobs: List[int], k: int) -> int:
        jobs = sorted(jobs, reverse=True)  # big jobs first: failures show up early
        n = len(jobs)

        def fits(limit: int) -> bool:
            loads = [0] * k

            def dfs(i: int) -> bool:
                if i == n:
                    return True
                tried = set()
                for w in range(k):
                    if loads[w] in tried or loads[w] + jobs[i] > limit:
                        continue  # workers with equal load are interchangeable
                    tried.add(loads[w])
                    loads[w] += jobs[i]
                    if dfs(i + 1):
                        return True
                    loads[w] -= jobs[i]
                    if loads[w] == 0:
                        break  # an empty worker failed, so every other empty one fails too
                return False

            return dfs(0)

        lo, hi = jobs[0], sum(jobs)
        while lo < hi:  # smallest limit that fits
            mid = (lo + hi) // 2
            if fits(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
