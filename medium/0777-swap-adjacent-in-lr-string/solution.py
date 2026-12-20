class Solution:
    def canTransform(self, start: str, result: str) -> bool:
        n = len(start)
        if len(result) != n:
            return False
        i = j = 0
        while True:
            # Skip the X's: only the order and positions of L and R matter.
            while i < n and start[i] == "X":
                i += 1
            while j < n and result[j] == "X":
                j += 1
            if i == n or j == n:
                return i == n and j == n
            if start[i] != result[j]:
                return False  # L and R can never pass each other
            if start[i] == "L" and i < j:
                return False  # L only moves left
            if start[i] == "R" and i > j:
                return False  # R only moves right
            i += 1
            j += 1
