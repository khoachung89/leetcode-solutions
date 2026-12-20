public class Solution
{
    public bool StoneGameIX(int[] stones)
    {
        var cnt = new int[3];
        foreach (int s in stones) cnt[s % 3]++;
        if (cnt[0] % 2 == 0)
        {
            // Zeros cancel out in pairs: Alice needs both residues 1 and 2 to start.
            return cnt[1] >= 1 && cnt[2] >= 1;
        }
        // An odd number of zeros hands one extra tempo to Bob.
        return Math.Abs(cnt[1] - cnt[2]) > 2;
    }
}
