using System.Text;

public class Solution
{
    public int MinimumGroups(string[] words)
    {
        // A class is named by the smallest rotation of the even part and that of the odd part.
        var keys = new HashSet<string>();
        foreach (string w in words)
        {
            var even = new StringBuilder();
            var odd = new StringBuilder();
            for (int i = 0; i < w.Length; i++)
            {
                if (i % 2 == 0) even.Append(w[i]);
                else odd.Append(w[i]);
            }
            keys.Add(LeastRotation(even.ToString()) + "|" + LeastRotation(odd.ToString()));
        }
        return keys.Count;
    }

    // Smallest rotation of s, found with the two-candidate scan in O(s.Length).
    private static string LeastRotation(string s)
    {
        int n = s.Length, i = 0, j = 1, k = 0;
        while (i < n && j < n && k < n)
        {
            char a = s[(i + k) % n], b = s[(j + k) % n];
            if (a == b)
            {
                k++;
                continue;
            }
            if (a > b) i += k + 1;
            else j += k + 1;
            if (i == j) j++;
            k = 0;
        }
        int start = Math.Min(i, j);
        return s.Substring(start) + s.Substring(0, start);
    }
}
