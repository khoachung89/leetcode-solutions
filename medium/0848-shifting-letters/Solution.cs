public class Solution
{
    public string ShiftingLetters(string s, int[] shifts)
    {
        var out_ = new char[s.Length];
        int total = 0; // sum of shifts[i..] modulo 26
        for (int i = s.Length - 1; i >= 0; i--)
        {
            total = (total + shifts[i] % 26) % 26;
            out_[i] = (char)((s[i] - 'a' + total) % 26 + 'a');
        }
        return new string(out_);
    }
}
