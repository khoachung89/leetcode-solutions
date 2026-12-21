public class Solution
{
    public int CountMonobit(int n)
    {
        int count = 1; // 0 is written "0"
        for (int ones = 1; ones <= n; ones = ones * 2 + 1) count++; // 1, 3, 7, 15, ...
        return count;
    }
}
