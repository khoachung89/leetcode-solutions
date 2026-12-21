from typing import List


class Solution:
    def countComponents(self, nums: List[int], threshold: int) -> int:
        parent = list(range(threshold + 1))

        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        big = 0
        for x in nums:
            if x > threshold:
                big += 1  # lcm with anything is at least x, so it stays alone
                continue
            rx = find(x)
            for mult in range(2 * x, threshold + 1, x):
                rm = find(mult)
                if rm != rx:
                    parent[rm] = rx
        roots = {find(x) for x in nums if x <= threshold}
        return big + len(roots)
