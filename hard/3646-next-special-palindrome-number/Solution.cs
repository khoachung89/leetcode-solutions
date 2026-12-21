public class Solution
{
    const int MaxLen = 16; // every n <= 10^15 has a special number above it with at most 16 digits
    static readonly long[] Special = Build();

    static long[] Build()
    {
        var found = new HashSet<long>();
        for (int mask = 1; mask < 1 << 9; mask++)
        {
            var digits = new List<int>();
            for (int d = 1; d <= 9; d++) if (((mask >> (d - 1)) & 1) == 1) digits.Add(d);
            if (digits.Sum() > MaxLen) continue;
            var odd = digits.Where(d => d % 2 == 1).ToList();
            if (odd.Count > 1) continue;
            string middle = odd.Count > 0 ? odd[0].ToString() : "";
            var halfCount = new int[10];
            int halfLen = 0;
            foreach (int d in digits) { halfCount[d] = d / 2; halfLen += d / 2; }
            var buf = new System.Text.StringBuilder();

            void Gen()
            {
                if (buf.Length == halfLen)
                {
                    string h = buf.ToString();
                    var rev = h.ToCharArray();
                    Array.Reverse(rev);
                    found.Add(long.Parse(h + middle + new string(rev)));
                    return;
                }
                for (int d = 1; d <= 9; d++)
                {
                    if (halfCount[d] > 0)
                    {
                        halfCount[d]--;
                        buf.Append((char)('0' + d));
                        Gen();
                        buf.Length--;
                        halfCount[d]++;
                    }
                }
            }

            Gen();
        }
        var list = found.ToList();
        list.Sort();
        return list.ToArray();
    }

    public long SpecialPalindrome(long n)
    {
        // first special number greater than n
        int lo = 0, hi = Special.Length - 1;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (Special[mid] > n) hi = mid;
            else lo = mid + 1;
        }
        return Special[lo];
    }
}
