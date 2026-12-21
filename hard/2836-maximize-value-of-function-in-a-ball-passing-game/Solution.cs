public class Solution
{
    public long GetMaxFunctionValue(IList<int> receiver, long k)
    {
        int n = receiver.Count;
        // jump[x]: holder 2^b passes after x; gain[x]: ids that receive the ball on the way.
        int[] jump = receiver.ToArray();
        long[] gain = new long[n];
        int[] pos = new int[n];
        long[] acc = new long[n];
        for (int x = 0; x < n; x++)
        {
            gain[x] = receiver[x];
            pos[x] = x;
            acc[x] = x;
        }
        while (k > 0)
        {
            if ((k & 1) == 1)
            {
                for (int x = 0; x < n; x++)
                {
                    acc[x] += gain[pos[x]];
                    pos[x] = jump[pos[x]];
                }
            }
            k >>= 1;
            if (k > 0)
            {
                // Double the step: 2^(b+1) passes = 2^b passes, then 2^b more.
                long[] g2 = new long[n];
                int[] j2 = new int[n];
                for (int x = 0; x < n; x++)
                {
                    g2[x] = gain[x] + gain[jump[x]];
                    j2[x] = jump[jump[x]];
                }
                gain = g2;
                jump = j2;
            }
        }
        return acc.Max();
    }
}
