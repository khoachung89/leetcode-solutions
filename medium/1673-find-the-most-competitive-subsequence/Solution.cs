public class Solution
{
    public int[] MostCompetitive(int[] nums, int k)
    {
        int n = nums.Length;
        var stack = new int[k];
        int size = 0;
        for (int i = 0; i < n; i++)
        {
            int x = nums[i];
            // Drop a larger value on top as long as enough elements remain to reach length k.
            while (size > 0 && stack[size - 1] > x && size - 1 + (n - i) >= k) size--;
            if (size < k) stack[size++] = x;
        }
        return stack;
    }
}
