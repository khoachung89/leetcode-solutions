using System.Numerics;

public class Solution
{
    public long CountExcellentPairs(int[] nums, int k)
    {
        // popcount(a | b) + popcount(a & b) == popcount(a) + popcount(b)
        var cnt = new long[32];
        foreach (int x in new HashSet<int>(nums))
            cnt[BitOperations.PopCount((uint)x)]++;
        long total = 0; // up to 1e10, needs 64 bits
        for (int i = 0; i < 32; i++)
        {
            if (cnt[i] == 0) continue;
            for (int j = 0; j < 32; j++)
                if (i + j >= k) total += cnt[i] * cnt[j];
        }
        return total;
    }
}
