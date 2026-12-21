public class Solution
{
    public int CountArrays(int[] digitSum)
    {
        const int MOD = 1_000_000_007;
        const int MAXV = 5000;
        int[] dsum = new int[MAXV + 1];
        for (int v = 1; v <= MAXV; v++) dsum[v] = dsum[v / 10] + v % 10;
        // ways[v]: valid prefixes whose last element is v
        int[] ways = new int[MAXV + 1];
        for (int v = 0; v <= MAXV; v++) ways[v] = dsum[v] == digitSum[0] ? 1 : 0;
        for (int i = 1; i < digitSum.Length; i++)
        {
            int[] next = new int[MAXV + 1];
            int running = 0; // sum of ways[u] for u <= v
            for (int v = 0; v <= MAXV; v++)
            {
                running = (running + ways[v]) % MOD;
                if (dsum[v] == digitSum[i]) next[v] = running;
            }
            ways = next;
        }
        int total = 0;
        foreach (int w in ways) total = (total + w) % MOD;
        return total;
    }
}
