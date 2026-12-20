class Solution:
    def numTrees(self, n: int) -> int:
        # count[k] = number of BST shapes with k nodes
        count = [0] * (n + 1)
        count[0] = 1
        for k in range(1, n + 1):
            for left in range(k):  # left subtree size when the root is the (left+1)-th value
                count[k] += count[left] * count[k - 1 - left]
        return count[n]
