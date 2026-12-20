public class Solution
{
    public int LeastInterval(char[] tasks, int n)
    {
        var counts = new int[26];
        foreach (var t in tasks) counts[t - 'A']++;
        int top = counts.Max();
        int numTop = counts.Count(c => c == top);
        // (top - 1) full frames of length n + 1, then a last row holding the most frequent tasks.
        int frames = (top - 1) * (n + 1) + numTop;
        return Math.Max(frames, tasks.Length);
    }
}
