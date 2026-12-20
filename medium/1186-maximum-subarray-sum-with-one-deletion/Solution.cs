public class Solution
{
    public int MaximumSum(int[] arr)
    {
        int keep = arr[0];           // best sum ending here, nothing deleted
        int drop = int.MinValue / 2; // best sum ending here, exactly one deletion
        int best = arr[0];
        for (int i = 1; i < arr.Length; i++)
        {
            int x = arr[i];
            drop = Math.Max(drop + x, keep); // extend a deleted run, or delete x itself
            keep = Math.Max(keep + x, x);
            best = Math.Max(best, Math.Max(keep, drop));
        }
        return best;
    }
}
