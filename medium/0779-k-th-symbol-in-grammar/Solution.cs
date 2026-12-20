using System.Numerics;

public class Solution
{
    public int KthGrammar(int n, int k)
    {
        // Going down a row, a left child keeps its parent's symbol and a right child
        // flips it. The path from the root to position k (0-based k-1) is the binary
        // form of k-1, where a 1 bit means "right child". So the symbol is the parity
        // of the number of 1 bits in k-1. (n only bounds k.)
        return BitOperations.PopCount((uint)(k - 1)) & 1;
    }
}
