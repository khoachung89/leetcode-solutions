public class Solution
{
    public int SmallestAbsent(int[] nums)
    {
        var present = new HashSet<int>(nums);
        int sum = nums.Sum();
        // smallest integer strictly above sum / n (Math.Floor rounds negatives down)
        int x = Math.Max(1, (int)Math.Floor((double)sum / nums.Length) + 1);
        while (present.Contains(x)) x++;
        return x;
    }
}
