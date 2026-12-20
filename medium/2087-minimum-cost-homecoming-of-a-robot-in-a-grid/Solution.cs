public class Solution
{
    public int MinCost(int[] startPos, int[] homePos, int[] rowCosts, int[] colCosts)
    {
        int r = startPos[0], c = startPos[1], r1 = homePos[0], c1 = homePos[1];
        int cost = 0;
        // Every path must enter each row strictly after r0 up to r1 (same for columns),
        // and the straight path enters each exactly once.
        while (r != r1)
        {
            r += r1 > r ? 1 : -1;
            cost += rowCosts[r];
        }
        while (c != c1)
        {
            c += c1 > c ? 1 : -1;
            cost += colCosts[c];
        }
        return cost;
    }
}
