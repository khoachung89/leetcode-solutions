public class Solution
{
    public int FindMirrorException(int[] nums)
    {
        var present = new HashSet<int>(nums);
        foreach (int x in present)
        {
            int r = 0;
            for (int y = x; y > 0; y /= 10) r = r * 10 + y % 10;
            if (!present.Contains(r)) return x;
        }
        return -1;
    }
}
