from typing import List


class Solution:
    def splitMessage(self, message: str, limit: int) -> List[str]:
        n = len(message)
        digit_sum = 0  # total number of digits in the indexes 1..k
        k = 0
        while True:
            k += 1
            digit_sum += len(str(k))
            d = len(str(k))
            # Even the shortest possible suffix "<i/k>" leaves no room: give up.
            if 3 + 2 * d >= limit:
                return []
            # Room for text over all k parts: each part loses 3 + len(i) + d chars.
            capacity = k * (limit - 3 - d) - digit_sum
            if capacity >= n:
                break

        parts = []
        pos = 0
        for i in range(1, k + 1):
            suffix = f"<{i}/{k}>"
            take = limit - len(suffix)
            parts.append(message[pos:pos + take] + suffix)
            pos += take
        return parts
