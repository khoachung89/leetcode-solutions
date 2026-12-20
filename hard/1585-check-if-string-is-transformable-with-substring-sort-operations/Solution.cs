public class Solution
{
    public bool IsTransformable(string s, string t)
    {
        // Positions in s of each digit, in increasing order.
        var pos = new Queue<int>[10];
        for (int d = 0; d < 10; d++) pos[d] = new Queue<int>();
        for (int i = 0; i < s.Length; i++) pos[s[i] - '0'].Enqueue(i);
        foreach (char ch in t)
        {
            int d = ch - '0';
            if (pos[d].Count == 0) return false; // t needs more of this digit than s has
            int i = pos[d].Peek();
            // A smaller digit still waiting to the left of i blocks it.
            for (int smaller = 0; smaller < d; smaller++)
                if (pos[smaller].Count > 0 && pos[smaller].Peek() < i) return false;
            pos[d].Dequeue();
        }
        return true;
    }
}
