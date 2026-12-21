public class Solution
{
    public bool CompletePrime(int num)
    {
        string s = num.ToString();
        for (int k = 1; k <= s.Length; k++)
        {
            if (!IsPrime(long.Parse(s.Substring(0, k))) || !IsPrime(long.Parse(s.Substring(s.Length - k))))
                return false;
        }
        return true;
    }

    private static bool IsPrime(long x)
    {
        if (x < 2) return false;
        if (x % 2 == 0) return x == 2;
        for (long i = 3; i * i <= x; i += 2) if (x % i == 0) return false;
        return true;
    }
}
