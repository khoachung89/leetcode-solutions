public class Solution
{
    public long CountGoodIntegers(int n, int k)
    {
        var fact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i;

        // every k-palindromic n-digit number is built from its first half
        int half = (n + 1) / 2;
        int lo = 1;
        for (int i = 1; i < half; i++) lo *= 10;
        var seen = new HashSet<string>();
        for (int left = lo; left < lo * 10; left++)
        {
            string s = left.ToString();
            char[] rev = s.ToCharArray();
            Array.Reverse(rev);
            string pal = s + new string(rev).Substring(n % 2);
            if (long.Parse(pal) % k == 0)
            {
                // the digit multiset is what matters
                char[] sorted = pal.ToCharArray();
                Array.Sort(sorted);
                seen.Add(new string(sorted));
            }
        }

        long total = 0;
        foreach (string key in seen)
        {
            var counts = new int[10];
            foreach (char ch in key) counts[ch - '0']++;
            // arrangements of this multiset whose first digit is not zero
            long denom = 1;
            foreach (int c in counts) denom *= fact[c];
            total += (n - counts[0]) * fact[n - 1] / denom;
        }
        return total;
    }
}
