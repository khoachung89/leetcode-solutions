from typing import List


class Solution:
    def recoverOrder(self, order: List[int], friends: List[int]) -> List[int]:
        is_friend = set(friends)
        return [x for x in order if x in is_friend]
