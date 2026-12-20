public class Solution
{
    public int[] GetStrongest(int[] arr, int k)
    {
        var sorted = (int[])arr.Clone();
        Array.Sort(sorted);
        int m = sorted[(sorted.Length - 1) / 2];
        // The strongest values sit at the two ends of the sorted array.
        int i = 0, j = sorted.Length - 1;
        var result = new int[k];
        for (int t = 0; t < k; t++)
        {
            // On a tie in distance, the larger value (right end) wins.
            if (m - sorted[i] > sorted[j] - m) result[t] = sorted[i++];
            else result[t] = sorted[j--];
        }
        return result;
    }
}
