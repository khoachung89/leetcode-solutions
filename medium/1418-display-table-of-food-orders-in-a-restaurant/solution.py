from collections import defaultdict
from typing import List


class Solution:
    def displayTable(self, orders: List[List[str]]) -> List[List[str]]:
        foods = set()
        counts = defaultdict(lambda: defaultdict(int))  # table -> food -> count
        for _, table, food in orders:
            foods.add(food)
            counts[int(table)][food] += 1
        header = sorted(foods)  # ordinal (character code) order
        result = [["Table"] + header]
        for table in sorted(counts):
            row = counts[table]
            result.append([str(table)] + [str(row[f]) for f in header])
        return result
