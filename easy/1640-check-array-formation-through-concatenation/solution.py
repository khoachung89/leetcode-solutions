from typing import List


class Solution:
    def canFormArray(self, arr: List[int], pieces: List[List[int]]) -> bool:
        by_first = {p[0]: p for p in pieces}  # values are distinct, so a first value names one piece
        i = 0
        while i < len(arr):
            piece = by_first.get(arr[i])
            if piece is None or arr[i:i + len(piece)] != piece:
                return False
            i += len(piece)
        return True
