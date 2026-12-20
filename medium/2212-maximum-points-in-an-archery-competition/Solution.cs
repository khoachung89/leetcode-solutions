public class Solution
{
    public int[] MaximumBobPoints(int numArrows, int[] aliceArrows)
    {
        int bestScore = -1, bestMask = 0;
        // each mask is a set of sections Bob wins; winning section k costs aliceArrows[k] + 1
        for (int mask = 0; mask < 1 << 12; mask++)
        {
            long cost = 0;
            int score = 0;
            for (int k = 0; k < 12; k++)
            {
                if (((mask >> k) & 1) == 1)
                {
                    cost += aliceArrows[k] + 1;
                    score += k;
                }
            }
            if (cost <= numArrows && score > bestScore)
            {
                bestScore = score;
                bestMask = mask;
            }
        }
        var bob = new int[12];
        int left = numArrows;
        for (int k = 0; k < 12; k++)
        {
            if (((bestMask >> k) & 1) == 1)
            {
                bob[k] = aliceArrows[k] + 1;
                left -= bob[k];
            }
        }
        bob[0] += left; // spare arrows go anywhere; section 0 scores nothing
        return bob;
    }
}
