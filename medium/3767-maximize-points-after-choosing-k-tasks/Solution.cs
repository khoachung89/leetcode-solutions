public class Solution
{
    public long MaxPoints(int[] technique1, int[] technique2, int k)
    {
        int n = technique1.Length;
        // Gain of switching a task from technique 2 to technique 1.
        var gains = new long[n];
        long total = 0;
        for (int i = 0; i < n; i++)
        {
            gains[i] = (long)technique1[i] - technique2[i];
            total += technique2[i];
        }
        Array.Sort(gains);
        Array.Reverse(gains);
        for (int i = 0; i < n; i++)
            if (i < k || gains[i] > 0) total += gains[i];
        return total;
    }
}
