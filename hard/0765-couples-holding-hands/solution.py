from typing import List


class Solution:
    def minSwapsCouples(self, row: List[int]) -> int:
        row = row[:]
        pos = [0] * len(row)  # pos[person] = seat index
        for seat, person in enumerate(row):
            pos[person] = seat
        swaps = 0
        for i in range(0, len(row), 2):
            partner = row[i] ^ 1  # couples are (0, 1), (2, 3), ...
            j = pos[partner]
            if j != i + 1:
                # Bring the partner next to row[i]; whoever sat there takes the partner's seat.
                other = row[i + 1]
                row[i + 1], row[j] = partner, other
                pos[partner], pos[other] = i + 1, j
                swaps += 1
        return swaps
