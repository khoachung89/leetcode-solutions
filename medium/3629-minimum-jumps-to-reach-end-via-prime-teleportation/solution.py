from collections import deque
from typing import List


class Solution:
    def minJumps(self, nums: List[int]) -> int:
        n = len(nums)
        if n == 1:
            return 0
        mx = max(nums)
        # smallest prime factor sieve
        spf = list(range(mx + 1))
        i = 2
        while i * i <= mx:
            if spf[i] == i:
                for j in range(i * i, mx + 1, i):
                    if spf[j] == j:
                        spf[j] = i
            i += 1
        # prime -> indices whose value it divides
        holders = {}
        for idx, v in enumerate(nums):
            while v > 1:
                p = spf[v]
                holders.setdefault(p, []).append(idx)
                while v % p == 0:
                    v //= p
        dist = [-1] * n
        dist[0] = 0
        q = deque([0])
        while q:
            u = q.popleft()
            d = dist[u] + 1
            nxt = [u - 1, u + 1]
            v = nums[u]
            if v > 1 and spf[v] == v and v in holders:
                nxt.extend(holders.pop(v))  # each prime's list is used once
            for w in nxt:
                if 0 <= w < n and dist[w] == -1:
                    dist[w] = d
                    if w == n - 1:
                        return d
                    q.append(w)
        return dist[n - 1]
