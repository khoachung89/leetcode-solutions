public class Solution
{
    public int MinOperations(int[] nums, int k)
    {
        // removing the smallest each time removes exactly the values below k
        int count = 0;
        foreach (int x in nums) if (x < k) count++;
        return count;
    }
}
