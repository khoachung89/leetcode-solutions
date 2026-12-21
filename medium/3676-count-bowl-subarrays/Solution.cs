public class Solution
{
    public long BowlSubarrays(int[] nums)
    {
        var stack = new Stack<int>(); // indexes with decreasing values
        long ans = 0;
        for (int r = 0; r < nums.Length; r++)
        {
            // every popped l < r has only smaller values strictly between l and r
            while (stack.Count > 0 && nums[stack.Peek()] < nums[r])
            {
                int l = stack.Pop();
                if (r - l >= 2) ans++;
            }
            // the nearest larger value on the left also sees only smaller values in between
            if (stack.Count > 0 && r - stack.Peek() >= 2) ans++;
            stack.Push(r);
        }
        return ans;
    }
}
