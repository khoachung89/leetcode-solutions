public class Solution
{
    public long MinOperations(int[][] queries)
    {
        long answer = 0;
        foreach (var q in queries)
        {
            long s = TotalSteps(q[1]) - TotalSteps(q[0] - 1);
            answer += (s + 1) / 2; // each operation removes two steps
        }
        return answer;
    }

    // sum over x in [1, n] of how many divisions by 4 bring x to 0
    private static long TotalSteps(long n)
    {
        long total = 0, lo = 1, k = 1;
        while (lo <= n)
        {
            long hi = Math.Min(n, lo * 4 - 1); // every x in [4^(k-1), 4^k - 1] needs k steps
            total += (hi - lo + 1) * k;
            lo *= 4;
            k++;
        }
        return total;
    }
}
