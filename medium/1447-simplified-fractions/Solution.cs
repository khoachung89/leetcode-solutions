public class Solution
{
    public IList<string> SimplifiedFractions(int n)
    {
        var result = new List<string>();
        // A fraction a/b is already in lowest terms exactly when gcd(a, b) == 1.
        for (int b = 2; b <= n; b++)
            for (int a = 1; a < b; a++)
                if (Gcd(a, b) == 1) result.Add($"{a}/{b}");
        return result;
    }

    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
