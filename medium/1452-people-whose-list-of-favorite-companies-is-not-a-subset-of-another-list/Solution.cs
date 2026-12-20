public class Solution
{
    public IList<int> PeopleIndexes(IList<IList<string>> favoriteCompanies)
    {
        int n = favoriteCompanies.Count;
        var sets = new HashSet<string>[n];
        for (int i = 0; i < n; i++) sets[i] = new HashSet<string>(favoriteCompanies[i]);
        var result = new List<int>();
        for (int i = 0; i < n; i++)
        {
            bool covered = false;
            for (int j = 0; j < n && !covered; j++)
            {
                // A bigger list is the only kind that can contain list i (lists hold distinct names).
                if (j != i && sets[j].Count > sets[i].Count && sets[i].IsSubsetOf(sets[j])) covered = true;
            }
            if (!covered) result.Add(i);
        }
        return result;
    }
}
