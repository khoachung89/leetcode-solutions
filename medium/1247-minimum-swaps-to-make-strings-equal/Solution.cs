public class Solution
{
    public int MinimumSwap(string s1, string s2)
    {
        int xy = 0, yx = 0; // mismatches of the form (x over y) and (y over x)
        for (int i = 0; i < s1.Length; i++)
        {
            if (s1[i] == 'x' && s2[i] == 'y') xy++;
            else if (s1[i] == 'y' && s2[i] == 'x') yx++;
        }
        if ((xy + yx) % 2 == 1) return -1;
        // two equal mismatches cost one swap; a leftover xy + yx pair costs two
        return xy / 2 + yx / 2 + 2 * (xy % 2);
    }
}
