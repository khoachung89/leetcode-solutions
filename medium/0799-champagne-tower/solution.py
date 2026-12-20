class Solution:
    def champagneTower(self, poured: int, query_row: int, query_glass: int) -> float:
        row = [float(poured)]  # total liquid that flows into each glass of the current row
        for r in range(query_row):
            nxt = [0.0] * (r + 2)
            for g, amount in enumerate(row):
                extra = (amount - 1) / 2  # overflow beyond the glass's 1 cup, split in two
                if extra > 0:
                    nxt[g] += extra
                    nxt[g + 1] += extra
            row = nxt
        return min(1.0, row[query_glass])
