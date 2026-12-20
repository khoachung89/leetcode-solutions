from typing import List


class Solution:
    def sampleStats(self, count: List[int]) -> List[float]:
        total = sum(count)
        minimum = next(k for k in range(256) if count[k])
        maximum = next(k for k in range(255, -1, -1) if count[k])
        mean = sum(k * c for k, c in enumerate(count)) / total
        mode = max(range(256), key=lambda k: count[k])

        def value_at(index: int) -> int:
            # The value at this 0-based position of the sorted sample.
            seen = 0
            for k in range(256):
                seen += count[k]
                if seen > index:
                    return k
            return 255

        median = (value_at((total - 1) // 2) + value_at(total // 2)) / 2
        return [float(minimum), float(maximum), mean, median, float(mode)]
