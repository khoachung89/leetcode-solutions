public class Solution
{
    private int[] _res = Array.Empty<int>();
    private bool[] _used = Array.Empty<bool>();
    private int _n, _size;

    public int[] ConstructDistancedSequence(int n)
    {
        _n = n;
        _size = 2 * n - 1;
        _res = new int[_size];
        _used = new bool[n + 1];
        Place(0);
        return _res;
    }

    private bool Place(int i)
    {
        while (i < _size && _res[i] != 0) i++; // skip cells already filled by an earlier number's second copy
        if (i == _size) return true;
        for (int v = _n; v >= 1; v--) // largest first gives the lexicographically largest result
        {
            if (_used[v]) continue;
            int j = v > 1 ? i + v : i;
            if (j >= _size || _res[j] != 0) continue;
            _used[v] = true;
            _res[i] = _res[j] = v;
            if (Place(i + 1)) return true;
            _used[v] = false;
            _res[i] = _res[j] = 0;
        }
        return false;
    }
}
