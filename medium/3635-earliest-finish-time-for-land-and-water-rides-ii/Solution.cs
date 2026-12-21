public class Solution
{
    public int EarliestFinishTime(int[] landStartTime, int[] landDuration, int[] waterStartTime, int[] waterDuration)
    {
        return Math.Min(
            Best(landStartTime, landDuration, waterStartTime, waterDuration),
            Best(waterStartTime, waterDuration, landStartTime, landDuration));
    }

    // finish one kind first (earliest finish), then the best ride of the other kind
    private static int Best(int[] fs, int[] fd, int[] ss, int[] sd)
    {
        int done = int.MaxValue;
        for (int i = 0; i < fs.Length; i++) done = Math.Min(done, fs[i] + fd[i]);
        int res = int.MaxValue;
        for (int j = 0; j < ss.Length; j++) res = Math.Min(res, Math.Max(done, ss[j]) + sd[j]);
        return res;
    }
}
