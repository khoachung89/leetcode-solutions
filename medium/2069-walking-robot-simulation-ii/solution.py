from typing import List


class Robot:
    def __init__(self, width: int, height: int):
        self.w = width
        self.h = height
        self.perimeter = 2 * (width - 1) + 2 * (height - 1)
        self.idx = 0  # distance travelled along the border from (0, 0), counter-clockwise
        self.moved = False

    def step(self, num: int) -> None:
        if num > 0:
            self.moved = True
            self.idx = (self.idx + num) % self.perimeter

    def getPos(self) -> List[int]:
        w, h, i = self.w, self.h, self.idx
        if i < w:  # bottom edge
            return [i, 0]
        i -= w - 1
        if i < h:  # right edge
            return [w - 1, i]
        i -= h - 1
        if i < w:  # top edge, going west
            return [w - 1 - i, h - 1]
        i -= w - 1
        return [0, h - 1 - i]  # left edge, going south

    def getDir(self) -> str:
        w, h, i = self.w, self.h, self.idx
        if i == 0:
            # back at the origin after a full lap it arrived moving south
            return "South" if self.moved else "East"
        if i <= w - 1:
            return "East"
        if i <= (w - 1) + (h - 1):
            return "North"
        if i <= 2 * (w - 1) + (h - 1):
            return "West"
        return "South"
