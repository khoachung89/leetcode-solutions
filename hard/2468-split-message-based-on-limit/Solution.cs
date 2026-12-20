public class Solution
{
    public string[] SplitMessage(string message, int limit)
    {
        int n = message.Length;
        int digitSum = 0; // total number of digits in the indexes 1..k
        int k = 0;
        while (true)
        {
            k++;
            int d = k.ToString().Length;
            digitSum += d;
            // Even the shortest possible suffix "<i/k>" leaves no room: give up.
            if (3 + 2 * d >= limit) return new string[0];
            // Room for text over all k parts: each part loses 3 + len(i) + d chars.
            if ((long)k * (limit - 3 - d) - digitSum >= n) break;
        }

        var parts = new string[k];
        int pos = 0;
        for (int i = 1; i <= k; i++)
        {
            string suffix = $"<{i}/{k}>";
            int take = Math.Min(limit - suffix.Length, n - pos);
            parts[i - 1] = message.Substring(pos, take) + suffix;
            pos += take;
        }
        return parts;
    }
}
