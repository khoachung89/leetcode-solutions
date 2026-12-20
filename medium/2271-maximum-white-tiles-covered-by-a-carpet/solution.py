from typing import List


class Solution:
    def maximumWhiteTiles(self, tiles: List[List[int]], carpetLen: int) -> int:
        tiles = sorted(tiles)
        n = len(tiles)
        best = 0
        covered = 0  # tiles fully covered: tiles[i..j-1]
        j = 0
        for i in range(n):
            # Lay the carpet starting at the left end of tile i.
            last = tiles[i][0] + carpetLen - 1
            while j < n and tiles[j][1] <= last:
                covered += tiles[j][1] - tiles[j][0] + 1
                j += 1
            partial = max(0, last - tiles[j][0] + 1) if j < n else 0
            best = max(best, covered + partial)
            if best >= carpetLen:
                return carpetLen
            # Slide the start to the next tile: drop tile i from the window.
            if j > i:
                covered -= tiles[i][1] - tiles[i][0] + 1
            else:
                j = i + 1
        return best
