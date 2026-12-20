class Solution:
    def checkOverlap(self, radius: int, xCenter: int, yCenter: int,
                     x1: int, y1: int, x2: int, y2: int) -> bool:
        # The rectangle point closest to the centre: clamp each coordinate into the rectangle.
        nx = min(max(xCenter, x1), x2)
        ny = min(max(yCenter, y1), y2)
        dx, dy = nx - xCenter, ny - yCenter
        return dx * dx + dy * dy <= radius * radius
