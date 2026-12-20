public class Solution
{
    public string TruncateSentence(string s, int k)
    {
        // Walk until the k-th space; everything before it is the answer.
        for (int i = 0; i < s.Length; i++)
        {
            if (s[i] == ' ' && --k == 0) return s.Substring(0, i);
        }
        return s;
    }
}
