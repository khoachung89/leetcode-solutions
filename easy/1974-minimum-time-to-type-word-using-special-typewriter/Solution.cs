public class Solution
{
    public int MinTimeToType(string word)
    {
        // move the pointer the shorter way round the circle, then 1 second to type
        int total = 0, cur = 0;
        foreach (char ch in word)
        {
            int next = ch - 'a';
            int d = Math.Abs(next - cur);
            total += Math.Min(d, 26 - d) + 1;
            cur = next;
        }
        return total;
    }
}
