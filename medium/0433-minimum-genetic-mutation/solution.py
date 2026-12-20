from collections import deque
from typing import List


class Solution:
    def minMutation(self, startGene: str, endGene: str, bank: List[str]) -> int:
        if startGene == endGene:
            return 0
        unseen = set(bank)  # genes we may still step onto
        if endGene not in unseen:
            return -1
        queue = deque([startGene])
        steps = 0
        while queue:
            steps += 1
            for _ in range(len(queue)):
                gene = queue.popleft()
                for i in range(len(gene)):
                    for c in "ACGT":
                        if c == gene[i]:
                            continue
                        nxt = gene[:i] + c + gene[i + 1:]
                        if nxt in unseen:
                            if nxt == endGene:
                                return steps
                            unseen.remove(nxt)
                            queue.append(nxt)
        return -1
