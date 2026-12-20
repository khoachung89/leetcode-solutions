from typing import List


class Solution:
    def numRescueBoats(self, people: List[int], limit: int) -> int:
        people = sorted(people)
        i, j = 0, len(people) - 1
        boats = 0
        while i <= j:
            # The heaviest person always leaves now; the lightest joins if they fit.
            if people[i] + people[j] <= limit:
                i += 1
            j -= 1
            boats += 1
        return boats
