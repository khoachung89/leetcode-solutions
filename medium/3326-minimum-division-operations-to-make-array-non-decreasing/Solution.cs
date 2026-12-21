public class Solution
{
    public int MinOperations(int[] nums)
    {
        int top = nums.Max();
        // spf[v] = smallest prime factor of v (spf[1] = 1).
        var spf = new int[top + 1];
        for (int v = 0; v <= top; v++) spf[v] = v;
        for (int i = 2; (long)i * i <= top; i++)
        {
            if (spf[i] != i) continue;
            for (int j = i * i; j <= top; j += i)
                if (spf[j] == j) spf[j] = i;
        }
        int ops = 0;
        for (int i = nums.Length - 2; i >= 0; i--)
        {
            if (nums[i] > nums[i + 1])
            {
                // One operation turns v into v / (largest proper divisor) = spf[v].
                nums[i] = spf[nums[i]];
                if (nums[i] > nums[i + 1]) return -1;
                ops++;
            }
        }
        return ops;
    }
}
