public class Solution
{
    public int HardestWorker(int n, int[][] logs)
    {
        int bestId = -1, bestLen = -1, prev = 0;
        foreach (var log in logs)
        {
            int emp = log[0], len = log[1] - prev;
            if (len > bestLen || (len == bestLen && emp < bestId))
            {
                bestId = emp;
                bestLen = len;
            }
            prev = log[1];
        }
        return bestId;
    }
}
