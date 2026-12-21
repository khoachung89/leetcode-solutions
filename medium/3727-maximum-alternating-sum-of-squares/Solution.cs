public class Solution
{
    public long MaxAlternatingSum(int[] nums)
    {
        var sq = nums.Select(x => (long)x * x).ToArray();
        Array.Sort(sq);
        int minus = sq.Length / 2; // odd positions get a minus sign
        long res = 0;
        for (int i = 0; i < sq.Length; i++) res += i < minus ? -sq[i] : sq[i];
        return res;
    }
}
