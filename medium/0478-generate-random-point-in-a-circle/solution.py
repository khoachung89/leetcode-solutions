import math
import random
from typing import List


class Solution:
    def __init__(self, radius: float, x_center: float, y_center: float):
        self.radius = radius
        self.x = x_center
        self.y = y_center

    def randPoint(self) -> List[float]:
        # Area inside distance d grows like d^2, so the distance must be r * sqrt(u), not r * u:
        # then P(distance <= d) = (d / r)^2, exactly the share of the disc's area.
        d = self.radius * math.sqrt(random.random())
        angle = random.random() * 2 * math.pi
        return [self.x + d * math.cos(angle), self.y + d * math.sin(angle)]
