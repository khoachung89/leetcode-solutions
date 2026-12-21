from typing import List


class Solution:
    def largestPower(self, nums: List[int]) -> List[int]:
        # The permutation is kept as an ordered list of blocks; inside a block the order is
        # still free. Each bit, from high to low, refines the blocks as little as needed to
        # make its prefix as long as possible.
        blocks = [list(nums)]
        power = []
        for b in range(14, -1, -1):
            length = 0
            for i, block in enumerate(blocks):
                with_bit = [x for x in block if x >> b & 1]
                if len(with_bit) == len(block):
                    length += len(block)  # the whole block keeps the prefix going
                    continue
                length += len(with_bit)  # the prefix stops inside this block
                if with_bit:  # forced: elements with the bit go first
                    blocks[i:i + 1] = [with_bit, [x for x in block if not x >> b & 1]]
                break
            power.append(length)
        return power
