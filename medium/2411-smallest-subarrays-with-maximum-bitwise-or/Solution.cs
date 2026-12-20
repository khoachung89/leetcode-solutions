public class Solution
{
    public int[] SmallestSubarrays(int[] nums)
    {
        int n = nums.Length;
        var nearest = new int[31]; // nearest[b]: smallest index >= i whose value has bit b
        Array.Fill(nearest, -1);
        var ans = new int[n];
        for (int i = n - 1; i >= 0; i--)
        {
            int x = nums[i];
            for (int b = 0; b < 31; b++) if (((x >> b) & 1) == 1) nearest[b] = i;
            int reach = i;
            for (int b = 0; b < 31; b++) if (nearest[b] > reach) reach = nearest[b];
            ans[i] = reach - i + 1;
        }
        return ans;
    }
}
