from typing import List


class Solution:
    def findRelativeRanks(self, score: List[int]) -> List[str]:
        medals = ["Gold Medal", "Silver Medal", "Bronze Medal"]
        # Athlete indices from highest score to lowest; position in this order is the place.
        order = sorted(range(len(score)), key=lambda i: -score[i])
        result = [""] * len(score)
        for place, i in enumerate(order):
            result[i] = medals[place] if place < 3 else str(place + 1)
        return result
