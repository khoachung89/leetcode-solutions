public class Solution
{
    public int MaxChunksToSorted(int[] arr)
    {
        // A chunk can close after index i exactly when the prefix maximum is i.
        int chunks = 0, best = -1;
        for (int i = 0; i < arr.Length; i++)
        {
            best = Math.Max(best, arr[i]);
            if (best == i) chunks++;
        }
        return chunks;
    }
}
