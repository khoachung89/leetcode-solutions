from typing import List


class Solution:
    def numSubmatrixSumTarget(self, matrix: List[List[int]], target: int) -> int:
        rows, cols = len(matrix), len(matrix[0])
        count = 0
        # Fix the top and bottom rows; squash the band between them into one
        # array of column sums, then count subarrays of it summing to target
        # with prefix sums and a hash map (as in "subarray sum equals k").
        for top in range(rows):
            col_sum = [0] * cols
            for bottom in range(top, rows):
                row = matrix[bottom]
                for c in range(cols):
                    col_sum[c] += row[c]
                seen = {0: 1}  # prefix sum -> how many times seen
                prefix = 0
                for v in col_sum:
                    prefix += v
                    count += seen.get(prefix - target, 0)
                    seen[prefix] = seen.get(prefix, 0) + 1
        return count
