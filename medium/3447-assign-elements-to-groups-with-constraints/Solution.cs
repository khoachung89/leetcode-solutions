public class Solution
{
    public int[] AssignElements(int[] groups, int[] elements)
    {
        int mx = groups.Max();
        var owner = new int[mx + 1]; // owner[v] = smallest index of an element dividing v
        Array.Fill(owner, -1);
        var seen = new HashSet<int>();
        for (int j = 0; j < elements.Length; j++)
        {
            int e = elements[j];
            if (e > mx || !seen.Add(e)) continue;
            for (int m = e; m <= mx; m += e)
                if (owner[m] == -1) owner[m] = j;
        }
        var ans = new int[groups.Length];
        for (int i = 0; i < groups.Length; i++) ans[i] = owner[groups[i]];
        return ans;
    }
}
