from typing import List


class Solution:
    def minMovesToSeat(self, seats: List[int], students: List[int]) -> int:
        # Matching the i-th smallest seat with the i-th smallest student is optimal.
        return sum(abs(a - b) for a, b in zip(sorted(seats), sorted(students)))
