public class Solution
{
    public int MirrorFrequency(string s)
    {
        var freq = new int[128];
        foreach (char c in s) freq[c]++;
        int total = 0;
        // letters: a<->z, ..., m<->n (13 pairs); digits: 0<->9, ..., 4<->5 (5 pairs)
        for (int i = 0; i < 13; i++) total += Math.Abs(freq['a' + i] - freq['z' - i]);
        for (int i = 0; i < 5; i++) total += Math.Abs(freq['0' + i] - freq['9' - i]);
        return total;
    }
}
