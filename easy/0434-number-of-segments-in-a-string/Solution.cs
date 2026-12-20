public class Solution
{
    public int CountSegments(string s)
    {
        int count = 0;
        for (int i = 0; i < s.Length; i++)
        {
            // a segment starts at a non-space whose left neighbour is a space (or nothing)
            if (s[i] != ' ' && (i == 0 || s[i - 1] == ' ')) count++;
        }
        return count;
    }
}
