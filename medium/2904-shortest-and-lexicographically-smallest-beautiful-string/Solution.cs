public class Solution
{
    public string ShortestBeautifulSubstring(string s, int k)
    {
        string best = "";
        int ones = 0, left = 0;
        for (int right = 0; right < s.Length; right++)
        {
            if (s[right] == '1') ones++;
            // drop extra ones, then leading zeros, so the window is minimal
            while (ones > k || (left <= right && s[left] == '0'))
            {
                if (s[left] == '1') ones--;
                left++;
            }
            if (ones == k)
            {
                string cand = s.Substring(left, right - left + 1);
                if (best == "" || cand.Length < best.Length ||
                    (cand.Length == best.Length && string.CompareOrdinal(cand, best) < 0))
                {
                    best = cand;
                }
            }
        }
        return best;
    }
}
