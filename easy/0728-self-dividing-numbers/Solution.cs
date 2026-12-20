public class Solution
{
    public IList<int> SelfDividingNumbers(int left, int right)
    {
        var result = new List<int>();
        for (int x = left; x <= right; x++)
            if (IsSelfDividing(x)) result.Add(x);
        return result;
    }

    private static bool IsSelfDividing(int x)
    {
        for (int y = x; y > 0; y /= 10)
        {
            int d = y % 10;
            if (d == 0 || x % d != 0) return false;
        }
        return true;
    }
}
