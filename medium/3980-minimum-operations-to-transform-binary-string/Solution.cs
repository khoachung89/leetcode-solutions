public class Solution
{
    public int MinOperations(string s1, string s2)
    {
        int n = s1.Length;
        int pairs = 0, ones1 = 0, ones2 = 0;
        for (int i = 0; i < n; i++)
        {
            if (s1[i] == '1') ones1++;
            if (s2[i] == '1') ones2++;
        }
        for (int i = 0; i < n;)
        {
            if (s1[i] == '1' && s2[i] == '0')
            {
                // this 1 can only vanish through a pair clear
                if (n == 1) return -1;
                pairs++; // greedily clear (i, i+1), or (n-2, n-1) at the end
                i += 2;
            }
            else i++;
        }
        // each pair clear forces two extra sets; the rest is the change in the number of 1s
        return 3 * pairs + ones2 - ones1;
    }
}
