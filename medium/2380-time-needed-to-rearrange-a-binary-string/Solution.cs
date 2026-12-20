public class Solution
{
    public int SecondsToRemoveOccurrences(string s)
    {
        int zeros = 0; // zeros seen so far: each one must end up to the right of this '1'
        int time = 0;  // second at which the latest '1' reaches its final place
        foreach (char c in s)
        {
            if (c == '0') zeros++;
            else if (zeros > 0) time = Math.Max(time + 1, zeros);
        }
        return time;
    }
}
