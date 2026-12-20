public class Solution
{
    public bool ReorderedPowerOf2(int n)
    {
        // Two numbers are digit rearrangements of each other exactly when their sorted digits match.
        string target = Signature(n);
        // n <= 10^9 has at most 10 digits, and 2^30 is the last power of two with that many.
        for (int e = 0; e <= 30; e++)
            if (Signature(1 << e) == target) return true;
        return false;
    }

    private static string Signature(int x)
    {
        var digits = x.ToString().ToCharArray();
        Array.Sort(digits);
        return new string(digits);
    }
}
