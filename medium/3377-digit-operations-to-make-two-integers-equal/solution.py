import heapq


class Solution:
    def minOperations(self, n: int, m: int) -> int:
        digits = len(str(n))
        limit = 10 ** digits
        composite = [False] * limit  # composite[x] True when x is not prime
        composite[0] = True
        if limit > 1:
            composite[1] = True
        for i in range(2, limit):
            if not composite[i] and i * i < limit:
                for j in range(i * i, limit, i):
                    composite[j] = True
        is_prime = [not composite[x] for x in range(limit)]
        if is_prime[n] or is_prime[m]:
            return -1
        INF = float("inf")
        dist = [INF] * limit
        dist[n] = n
        heap = [(n, n)]
        while heap:
            d, x = heapq.heappop(heap)
            if d > dist[x]:
                continue
            if x == m:
                return d
            p = 1
            while p < limit:
                digit = x // p % 10
                for y in ((x + p) if digit < 9 else -1, (x - p) if digit > 0 else -1):
                    if y >= 0 and not is_prime[y] and d + y < dist[y]:
                        dist[y] = d + y
                        heapq.heappush(heap, (d + y, y))
                p *= 10
        return -1
