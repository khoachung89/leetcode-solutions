public class Solution
{
    public string ShiftingLetters(string s, int[][] shifts)
    {
        int n = s.Length;
        var diff = new int[n + 1]; // difference array of net shifts
        foreach (var sh in shifts)
        {
            int delta = sh[2] == 1 ? 1 : -1;
            diff[sh[0]] += delta;
            diff[sh[1] + 1] -= delta;
        }
        var out_ = new char[n];
        int run = 0;
        for (int i = 0; i < n; i++)
        {
            run += diff[i]; // net shift applied to position i
            int k = ((s[i] - 'a' + run) % 26 + 26) % 26;
            out_[i] = (char)('a' + k);
        }
        return new string(out_);
    }
}
