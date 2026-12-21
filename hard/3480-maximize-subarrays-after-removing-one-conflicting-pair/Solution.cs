public class Solution
{
    public long MaxSubarrays(int n, int[][] conflictingPairs)
    {
        var byRight = new List<(int a, int idx)>[n + 1];
        for (int r = 0; r <= n; r++) byRight[r] = new List<(int, int)>();
        for (int idx = 0; idx < conflictingPairs.Length; idx++)
        {
            int a = Math.Min(conflictingPairs[idx][0], conflictingPairs[idx][1]);
            int b = Math.Max(conflictingPairs[idx][0], conflictingPairs[idx][1]);
            byRight[b].Add((a, idx));
        }
        var gain = new long[conflictingPairs.Length];
        int top1 = 0, top1Idx = -1, top2 = 0; // two largest left ends among pairs with b <= r
        long baseCount = 0;
        for (int r = 1; r <= n; r++)
        {
            foreach (var (a, idx) in byRight[r])
            {
                if (a > top1)
                {
                    top2 = top1;
                    top1 = a;
                    top1Idx = idx;
                }
                else if (a > top2)
                {
                    top2 = a;
                }
            }
            baseCount += r - top1; // valid starts are top1 + 1 .. r
            if (top1Idx >= 0) gain[top1Idx] += top1 - top2; // extra starts if that pair is removed
        }
        return baseCount + gain.Max();
    }
}
