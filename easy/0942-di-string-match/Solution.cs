public class Solution
{
    public int[] DiStringMatch(string s)
    {
        // For 'I' take the smallest unused number (anything later is bigger);
        // for 'D' take the largest (anything later is smaller).
        int lo = 0, hi = s.Length;
        var res = new int[s.Length + 1];
        for (int i = 0; i < s.Length; i++) res[i] = s[i] == 'I' ? lo++ : hi--;
        res[s.Length] = lo; // lo == hi: the one number left
        return res;
    }
}
