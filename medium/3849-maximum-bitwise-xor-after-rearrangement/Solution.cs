public class Solution
{
    public string MaximumXor(string s, string t)
    {
        int ones = t.Count(c => c == '1');
        int zeros = t.Length - ones;
        var out_ = new char[s.Length];
        for (int i = 0; i < s.Length; i++)
        {
            if (s[i] == '0')
            {
                if (ones > 0) { ones--; out_[i] = '1'; } else { zeros--; out_[i] = '0'; }
            }
            else
            {
                if (zeros > 0) { zeros--; out_[i] = '1'; } else { ones--; out_[i] = '0'; }
            }
        }
        return new string(out_);
    }
}
