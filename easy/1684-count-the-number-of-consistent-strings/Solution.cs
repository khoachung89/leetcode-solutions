public class Solution
{
    public int CountConsistentStrings(string allowed, string[] words)
    {
        int mask = 0;
        foreach (char ch in allowed) mask |= 1 << (ch - 'a');
        int count = 0;
        foreach (string w in words)
        {
            bool ok = true;
            foreach (char ch in w)
            {
                if (((mask >> (ch - 'a')) & 1) == 0) { ok = false; break; }
            }
            if (ok) count++;
        }
        return count;
    }
}
