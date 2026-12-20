public class Solution
{
    public int ArrayNesting(int[] nums)
    {
        // nums is a permutation, so i -> nums[i] splits the indices into disjoint cycles.
        var visited = new bool[nums.Length];
        int best = 0;
        for (int start = 0; start < nums.Length; start++)
        {
            int length = 0, i = start;
            while (!visited[i])
            {
                visited[i] = true;
                i = nums[i];
                length++;
            }
            best = Math.Max(best, length);
        }
        return best;
    }
}
