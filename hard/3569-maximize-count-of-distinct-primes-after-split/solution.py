import heapq
from typing import List


class Solution:
    def maximumCount(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        n = len(nums)
        limit = max(max(nums), max(v for _, v in queries)) + 1
        is_prime = [True] * limit
        is_prime[0] = False
        if limit > 1:
            is_prime[1] = False
        for i in range(2, int(limit ** 0.5) + 1):
            if is_prime[i]:
                for j in range(i * i, limit, i):
                    is_prime[j] = False

        # Segment tree over split points k = 1..n-1 (stored at index k - 1):
        # value = number of primes that occur both in nums[0..k-1] and in nums[k..].
        size = n - 1
        mx = [0] * (4 * size)
        lz = [0] * (4 * size)

        def add(node, lo, hi, l, r, v):
            if r < lo or hi < l:
                return
            if l <= lo and hi <= r:
                mx[node] += v
                lz[node] += v
                return
            mid = (lo + hi) // 2
            add(2 * node, lo, mid, l, r, v)
            add(2 * node + 1, mid + 1, hi, l, r, v)
            mx[node] = max(mx[2 * node], mx[2 * node + 1]) + lz[node]

        min_heap, max_heap, cnt = {}, {}, {}

        def first(p):
            h = min_heap[p]
            while nums[h[0]] != p:
                heapq.heappop(h)
            return h[0]

        def last(p):
            h = max_heap[p]
            while nums[-h[0]] != p:
                heapq.heappop(h)
            return -h[0]

        def contribute(p, v):
            # prime p is on both sides for splits k with first < k <= last
            f, l = first(p), last(p)
            if f < l:
                add(1, 0, size - 1, f, l - 1, v)

        def insert(i, p):
            if p not in cnt:
                min_heap[p], max_heap[p], cnt[p] = [], [], 0
            heapq.heappush(min_heap[p], i)
            heapq.heappush(max_heap[p], -i)
            cnt[p] += 1

        distinct = 0
        for i, x in enumerate(nums):
            if is_prime[x]:
                if cnt.get(x, 0) == 0:
                    distinct += 1
                insert(i, x)
        for p in cnt:
            contribute(p, 1)

        ans = []
        for i, val in queries:
            old = nums[i]
            if old != val:
                if is_prime[old]:
                    contribute(old, -1)
                    nums[i] = -1  # position i no longer holds old
                    cnt[old] -= 1
                    if cnt[old] > 0:
                        contribute(old, 1)
                    else:
                        distinct -= 1
                if is_prime[val]:
                    if cnt.get(val, 0) > 0:
                        contribute(val, -1)
                    else:
                        distinct += 1
                    nums[i] = val
                    insert(i, val)
                    contribute(val, 1)
                nums[i] = val
            ans.append(distinct + mx[1])
        return ans
