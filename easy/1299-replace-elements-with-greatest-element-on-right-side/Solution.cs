public class Solution
{
    public int[] ReplaceElements(int[] arr)
    {
        int best = -1; // largest value seen to the right; -1 for the last position
        for (int i = arr.Length - 1; i >= 0; i--)
        {
            int cur = arr[i];
            arr[i] = best;
            best = Math.Max(best, cur);
        }
        return arr;
    }
}
