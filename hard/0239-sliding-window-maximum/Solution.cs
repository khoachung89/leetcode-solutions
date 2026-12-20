public class Solution
{
    public int[] MaxSlidingWindow(int[] nums, int k)
    {
        // Deque of indices in a plain array: live part is dq[head..tail-1].
        // Their values are strictly decreasing front to back.
        var dq = new int[nums.Length];
        int head = 0, tail = 0;
        var result = new int[nums.Length - k + 1];
        for (int i = 0; i < nums.Length; i++)
        {
            // Drop smaller-or-equal values from the back: they can never be a maximum again.
            while (tail > head && nums[dq[tail - 1]] <= nums[i]) tail--;
            dq[tail++] = i;
            // Drop the front index once it has slid out of the window [i - k + 1, i].
            if (dq[head] <= i - k) head++;
            if (i >= k - 1) result[i - k + 1] = nums[dq[head]];
        }
        return result;
    }
}
