public class Solution
{
    public int MinBishopMoves(int[] source, int[] target)
    {
        int sr = source[0], sc = source[1], tr = target[0], tc = target[1];
        if ((sr + sc) % 2 != (tr + tc) % 2) return -1; // a bishop never changes square colour
        if (sr - sc == tr - tc || sr + sc == tr + tc) return 1; // already on a common diagonal
        return 2;
    }
}
