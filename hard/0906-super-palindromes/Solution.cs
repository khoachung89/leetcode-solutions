public class Solution
{
    public int SuperpalindromesInRange(string left, string right)
    {
        ulong lo = ulong.Parse(left), hi = ulong.Parse(right);
        int count = 0;
        foreach (bool odd in new[] { true, false })
        {
            for (int k = 1; k < 100000; k++) // k is the first half of the root
            {
                string h = k.ToString();
                string half = odd ? h.Substring(0, h.Length - 1) : h;
                ulong root = ulong.Parse(h + Reverse(half));
                // right < 10^18, so a root above 10^9 is always too big (and its square could overflow)
                if (root > 1_000_000_000UL) break;
                ulong sq = root * root;
                if (sq > hi) break; // roots grow with k, so the squares only get larger
                if (sq >= lo)
                {
                    string t = sq.ToString();
                    if (t == Reverse(t)) count++;
                }
            }
        }
        return count;
    }

    private static string Reverse(string s)
    {
        var a = s.ToCharArray();
        Array.Reverse(a);
        return new string(a);
    }
}
