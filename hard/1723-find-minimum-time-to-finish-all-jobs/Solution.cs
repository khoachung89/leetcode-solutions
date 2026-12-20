public class Solution
{
    private int[] _jobs = Array.Empty<int>();
    private int[] _loads = Array.Empty<int>();
    private int _limit;

    public int MinimumTimeRequired(int[] jobs, int k)
    {
        _jobs = jobs.OrderByDescending(x => x).ToArray(); // big jobs first: failures show up early
        int lo = _jobs[0], hi = _jobs.Sum();
        while (lo < hi) // smallest limit that fits
        {
            int mid = lo + (hi - lo) / 2;
            _limit = mid;
            _loads = new int[k];
            if (Dfs(0)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    private bool Dfs(int i)
    {
        if (i == _jobs.Length) return true;
        var tried = new HashSet<int>();
        for (int w = 0; w < _loads.Length; w++)
        {
            if (tried.Contains(_loads[w]) || _loads[w] + _jobs[i] > _limit) continue; // equal loads are interchangeable
            tried.Add(_loads[w]);
            _loads[w] += _jobs[i];
            if (Dfs(i + 1)) return true;
            _loads[w] -= _jobs[i];
            if (_loads[w] == 0) break; // an empty worker failed, so every other empty one fails too
        }
        return false;
    }
}
