from collections import Counter
from typing import List


class Solution:
    def leastInterval(self, tasks: List[str], n: int) -> int:
        counts = Counter(tasks).values()
        top = max(counts)
        num_top = sum(1 for c in counts if c == top)
        # (top - 1) full frames of length n + 1, then a last row holding the most frequent tasks.
        frames = (top - 1) * (n + 1) + num_top
        return max(frames, len(tasks))
