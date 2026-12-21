public class Solution
{
    public bool CheckPrimeFrequency(int[] nums)
    {
        var freq = new Dictionary<int, int>();
        foreach (int x in nums) freq[x] = freq.GetValueOrDefault(x) + 1;
        foreach (int f in freq.Values) if (IsPrime(f)) return true;
        return false;
    }

    private static bool IsPrime(int x)
    {
        if (x < 2) return false;
        for (int d = 2; d * d <= x; d++) if (x % d == 0) return false;
        return true;
    }
}
