public class Solution
{
    private int[] _bags = Array.Empty<int>();
    private int[] _load = Array.Empty<int>();
    private int _best;

    public int DistributeCookies(int[] cookies, int k)
    {
        _bags = cookies.OrderByDescending(x => x).ToArray(); // big bags first: bad branches die sooner
        _load = new int[k];
        _best = _bags.Sum();
        Place(0);
        return _best;
    }

    private void Place(int i)
    {
        if (i == _bags.Length)
        {
            _best = Math.Min(_best, _load.Max());
            return;
        }
        for (int j = 0; j < _load.Length; j++)
        {
            if (_load[j] + _bags[i] < _best)
            {
                _load[j] += _bags[i];
                Place(i + 1);
                _load[j] -= _bags[i];
            }
            if (_load[j] == 0) break; // all empty children are alike: try only one
        }
    }
}
