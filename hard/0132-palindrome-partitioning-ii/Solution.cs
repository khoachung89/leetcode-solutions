public class Solution
{
    public int MinCut(string s)
    {
        int n = s.Length;
        // cuts[k] = fewest cuts for the prefix s[0..k-1]; cuts[0] = -1 so a whole-prefix
        // palindrome costs cuts[0] + 1 = 0. Worst case: cut between every character.
        var cuts = new int[n + 1];
        for (int k = 0; k <= n; k++) cuts[k] = k - 1;
        for (int center = 0; center < n; center++)
        {
            // Odd-length (l == r) and even-length (r == l + 1) palindromes around this center.
            for (int width = 0; width <= 1; width++)
            {
                int l = center, r = center + width;
                while (l >= 0 && r < n && s[l] == s[r])
                {
                    // s[l..r] is a palindrome: finish the prefix ending at r with it.
                    cuts[r + 1] = Math.Min(cuts[r + 1], cuts[l] + 1);
                    l--;
                    r++;
                }
            }
        }
        return cuts[n];
    }
}
