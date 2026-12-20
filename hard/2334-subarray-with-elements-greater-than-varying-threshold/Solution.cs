public class Solution
{
    public int ValidSubarraySize(int[] nums, int threshold)
    {
        int n = nums.Length;
        var left = new int[n];  // nearest smaller value on the left
        var right = new int[n]; // nearest smaller value on the right
        Array.Fill(right, n);
        var stack = new Stack<int>();
        for (int i = 0; i < n; i++)
        {
            while (stack.Count > 0 && nums[stack.Peek()] > nums[i]) right[stack.Pop()] = i;
            left[i] = stack.Count > 0 ? stack.Peek() : -1;
            stack.Push(i);
        }
        for (int i = 0; i < n; i++)
        {
            int k = right[i] - left[i] - 1; // widest window where nums[i] is the minimum
            if ((long)nums[i] * k > threshold) return k; // nums[i] > threshold / k, without division
        }
        return -1;
    }
}
