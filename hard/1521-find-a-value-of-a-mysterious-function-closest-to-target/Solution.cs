public class Solution
{
    public int ClosestToTarget(int[] arr, int target)
    {
        int best = Math.Abs(arr[0] - target);
        var ends = new HashSet<int>(); // every AND value of a subarray ending at the current index
        foreach (int x in arr)
        {
            var next = new HashSet<int> { x };
            foreach (int v in ends) next.Add(v & x);
            ends = next;
            foreach (int v in ends) best = Math.Min(best, Math.Abs(v - target));
        }
        return best;
    }
}
