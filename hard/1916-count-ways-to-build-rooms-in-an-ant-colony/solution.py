from typing import List

MOD = 10**9 + 7


class Solution:
    def waysToBuildRooms(self, prevRoom: List[int]) -> int:
        n = len(prevRoom)
        children = [[] for _ in range(n)]
        for room in range(1, n):
            children[prevRoom[room]].append(room)
        # BFS order from room 0; every parent comes before its children.
        order = [0]
        for room in order:
            order.extend(children[room])
        size = [1] * n
        for room in reversed(order):
            if room:
                size[prevRoom[room]] += size[room]
        # inv[i] = modular inverse of i, built in O(n).
        inv = [0, 1] + [0] * (n - 1)
        for i in range(2, n + 1):
            inv[i] = (MOD - (MOD // i) * inv[MOD % i] % MOD) % MOD
        # Answer = n! / product of subtree sizes.
        answer = 1
        for i in range(2, n + 1):
            answer = answer * i % MOD
        for s in size:
            answer = answer * inv[s] % MOD
        return answer
