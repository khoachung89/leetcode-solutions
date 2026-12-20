public class Solution
{
    public int DieSimulator(int n, int[] rollMax)
    {
        const long MOD = 1_000_000_007;
        // run[f][k]: sequences of the current length whose last k + 1 rolls are face f
        // (and the roll before them, if any, is a different face)
        var run = new long[6][];
        for (int f = 0; f < 6; f++)
        {
            run[f] = new long[rollMax[f]];
            run[f][0] = 1;
        }
        for (int step = 1; step < n; step++)
        {
            var endings = new long[6];
            long total = 0;
            for (int f = 0; f < 6; f++)
            {
                foreach (long x in run[f]) endings[f] = (endings[f] + x) % MOD;
                total = (total + endings[f]) % MOD;
            }
            var next = new long[6][];
            for (int f = 0; f < 6; f++)
            {
                next[f] = new long[rollMax[f]];
                next[f][0] = (total - endings[f] + MOD) % MOD; // start a new run of f
                for (int k = 1; k < rollMax[f]; k++) next[f][k] = run[f][k - 1]; // extend a run of f
            }
            run = next;
        }
        long answer = 0;
        foreach (var row in run)
            foreach (long x in row) answer = (answer + x) % MOD;
        return (int)answer;
    }
}
