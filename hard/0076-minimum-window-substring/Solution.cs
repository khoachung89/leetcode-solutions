public class Solution
{
    public string MinWindow(string s, string t)
    {
        var need = new int[128]; // how many more of each character the window still needs (negative = surplus)
        foreach (char c in t) need[c]++;
        int missing = t.Length; // characters of t not yet covered by the window
        int bestStart = 0, bestLen = s.Length + 1;
        int left = 0;
        for (int right = 0; right < s.Length; right++)
        {
            char c = s[right];
            if (need[c] > 0) missing--;
            need[c]--;
            if (missing == 0)
            {
                // drop surplus characters from the left; the window stays valid
                while (need[s[left]] < 0)
                {
                    need[s[left]]++;
                    left++;
                }
                if (right - left + 1 < bestLen)
                {
                    bestStart = left;
                    bestLen = right - left + 1;
                }
                // give up the leftmost needed character and look for the next window
                need[s[left]]++;
                missing++;
                left++;
            }
        }
        return bestLen > s.Length ? "" : s.Substring(bestStart, bestLen);
    }
}
