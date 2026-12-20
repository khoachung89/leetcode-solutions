public class Solution
{
    public int MinDominoRotations(int[] tops, int[] bottoms)
    {
        // The common value must appear on the first domino, so only two candidates exist.
        int Cost(int target)
        {
            int rotTop = 0, rotBottom = 0; // rotations to make the top / bottom row all target
            for (int i = 0; i < tops.Length; i++)
            {
                if (tops[i] != target && bottoms[i] != target) return -1;
                if (tops[i] != target) rotTop++;
                else if (bottoms[i] != target) rotBottom++;
            }
            return Math.Min(rotTop, rotBottom);
        }

        int best = -1;
        foreach (var cand in new[] { tops[0], bottoms[0] })
        {
            int c = Cost(cand);
            if (c != -1 && (best == -1 || c < best)) best = c;
        }
        return best;
    }
}
