from bisect import bisect_right
from typing import List


class SnapshotArray:
    def __init__(self, length: int):
        # For each index, the snap ids at which it changed and the values it took,
        # both in increasing snap order. Every index starts at 0 in snap 0.
        self.snaps: List[List[int]] = [[0] for _ in range(length)]
        self.values: List[List[int]] = [[0] for _ in range(length)]
        self.snap_id = 0

    def set(self, index: int, val: int) -> None:
        snaps, values = self.snaps[index], self.values[index]
        if snaps[-1] == self.snap_id:
            values[-1] = val  # several writes in one snap: keep the last
        else:
            snaps.append(self.snap_id)
            values.append(val)

    def snap(self) -> int:
        self.snap_id += 1
        return self.snap_id - 1

    def get(self, index: int, snap_id: int) -> int:
        # Last change made at or before snap_id.
        pos = bisect_right(self.snaps[index], snap_id) - 1
        return self.values[index][pos]
