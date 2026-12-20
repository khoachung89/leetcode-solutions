public class Solution
{
    public int ArrayPairSum(int[] nums)
    {
        // After sorting, pair neighbours: each pair's minimum is the item at an even index.
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        int sum = 0;
        for (int i = 0; i < sorted.Length; i += 2) sum += sorted[i];
        return sum;
    }
}
