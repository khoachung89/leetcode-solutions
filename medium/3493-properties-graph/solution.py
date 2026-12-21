from typing import List


class Solution:
    def numberOfComponents(self, properties: List[List[int]], k: int) -> int:
        n = len(properties)
        sets = [set(p) for p in properties]
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        components = n
        for i in range(n):
            for j in range(i + 1, n):
                # an edge exists when the two rows share at least k distinct values
                if len(sets[i] & sets[j]) >= k:
                    a, b = find(i), find(j)
                    if a != b:
                        parent[a] = b
                        components -= 1
        return components
