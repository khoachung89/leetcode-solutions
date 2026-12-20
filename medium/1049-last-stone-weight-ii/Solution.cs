public class Solution
{
    public int LastStoneWeightII(int[] stones)
    {
        // Split stones into two groups; the answer is the smallest possible difference.
        int total = stones.Sum();
        int half = total / 2;
        var can = new bool[half + 1]; // can[s]: some subset sums to s
        can[0] = true;
        foreach (int w in stones)
        {
            for (int s = half; s >= w; s--)
            {
                if (can[s - w]) can[s] = true; // go downwards so each stone is used once
            }
        }
        for (int s = half; s >= 0; s--)
        {
            if (can[s]) return total - 2 * s;
        }
        return total;
    }
}
