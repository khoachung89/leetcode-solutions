class Solution:
    def kthGrammar(self, n: int, k: int) -> int:
        # Going down a row, a left child keeps its parent's symbol and a right child
        # flips it. The path from the root to position k (0-based k-1) is the binary
        # form of k-1, where a 1 bit means "right child". So the symbol is the parity
        # of the number of 1 bits in k-1. (n only bounds k.)
        return bin(k - 1).count("1") & 1
