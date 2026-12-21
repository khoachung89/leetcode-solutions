public class Solution
{
    public int MinimumSwaps(int[] nums)
    {
        int zeros = nums.Count(x => x == 0);
        int keep = nums.Length - zeros; // the first `keep` slots must end up holding non-zeros
        // every zero inside that prefix needs exactly one swap with a non-zero from the tail
        int swaps = 0;
        for (int i = 0; i < keep; i++) if (nums[i] == 0) swaps++;
        return swaps;
    }
}
