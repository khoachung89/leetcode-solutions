public class Solution
{
    public int[] ShortestToChar(string s, char c)
    {
        int n = s.Length;
        var answer = new int[n];
        // Left to right: distance to the nearest c on the left.
        int last = -n;
        for (int i = 0; i < n; i++)
        {
            if (s[i] == c) last = i;
            answer[i] = i - last;
        }
        // Right to left: keep the smaller of that and the nearest c on the right.
        last = 2 * n;
        for (int i = n - 1; i >= 0; i--)
        {
            if (s[i] == c) last = i;
            answer[i] = Math.Min(answer[i], last - i);
        }
        return answer;
    }
}
