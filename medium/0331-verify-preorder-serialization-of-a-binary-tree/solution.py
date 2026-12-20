class Solution:
    def isValidSerialization(self, preorder: str) -> bool:
        slots = 1  # open places where a node (or null) may still go
        for token in preorder.split(","):
            if slots == 0:
                return False  # tree is already complete, extra token
            slots -= 1  # this token fills one slot
            if token != "#":
                slots += 2  # a real node opens two child slots
        return slots == 0
