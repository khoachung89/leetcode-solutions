public class Solution
{
    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }

    private static int Score(List<int> arr)
    {
        int m = arr.Count;
        var suf = new int[m + 1];
        for (int i = m - 1; i >= 0; i--) suf[i] = Gcd(arr[i], suf[i + 1]);
        int cnt = 0, pre = 0;
        for (int i = 0; i < m - 1; i++)
        {
            pre = Gcd(pre, arr[i]);
            if (pre == suf[i + 1]) cnt++;
        }
        return cnt;
    }

    public int MaxValidSplits(int[] nums)
    {
        int best = Score(nums.ToList());
        for (int j = 0; j < nums.Length; j++)
        {
            var arr = nums.ToList();
            arr.RemoveAt(j);
            best = Math.Max(best, Score(arr));
        }
        return best;
    }
}
