public class Solution
{
    public string OrderlyQueue(string s, int k)
    {
        if (k == 1)
        {
            // Only rotations are reachable: take the smallest one.
            string best = s;
            for (int i = 1; i < s.Length; i++)
            {
                string rot = s.Substring(i) + s.Substring(0, i);
                if (string.CompareOrdinal(rot, best) < 0) best = rot;
            }
            return best;
        }
        // With k >= 2 any two neighbours can be swapped, so every permutation is reachable.
        var chars = s.ToCharArray();
        Array.Sort(chars);
        return new string(chars);
    }
}
