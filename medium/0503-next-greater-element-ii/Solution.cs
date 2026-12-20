public class Solution
{
    public int[] NextGreaterElements(int[] nums)
    {
        // Walk the array twice (index i % n) so every element also sees the ones
        // before it. The stack holds indices still waiting for a greater value,
        // their values decreasing from bottom to top.
        int n = nums.Length;
        var result = new int[n];
        Array.Fill(result, -1);
        var stack = new Stack<int>();
        for (int i = 0; i < 2 * n; i++)
        {
            int x = nums[i % n];
            while (stack.Count > 0 && nums[stack.Peek()] < x) result[stack.Pop()] = x;
            if (i < n) stack.Push(i); // the second pass only answers, never waits
        }
        return result;
    }
}
