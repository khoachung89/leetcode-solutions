public class Solution
{
    private static int MaxDigit(int v)
    {
        int d = 0;
        for (; v > 0; v /= 10) d = Math.Max(d, v % 10);
        return d;
    }

    public int MaxSum(int[] nums)
    {
        // best[d] = largest number seen so far whose biggest digit is d.
        var best = new int[10];
        Array.Fill(best, -1);
        int answer = -1;
        foreach (int v in nums)
        {
            int d = MaxDigit(v);
            if (best[d] >= 0) answer = Math.Max(answer, best[d] + v);
            best[d] = Math.Max(best[d], v);
        }
        return answer;
    }
}
