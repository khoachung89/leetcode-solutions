public class Solution
{
    public int DivisorSubstrings(int num, int k)
    {
        string s = num.ToString();
        int count = 0;
        // Slide a window of k digits over the decimal string.
        for (int i = 0; i + k <= s.Length; i++)
        {
            int part = int.Parse(s.Substring(i, k));
            if (part != 0 && num % part == 0) count++;
        }
        return count;
    }
}
