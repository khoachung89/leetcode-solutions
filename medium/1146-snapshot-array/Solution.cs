public class SnapshotArray
{
    // For each index, the snap ids at which it changed and the values it took,
    // both in increasing snap order. Every index starts at 0 in snap 0.
    private readonly List<int>[] snaps;
    private readonly List<int>[] values;
    private int snapId;

    public SnapshotArray(int length)
    {
        snaps = new List<int>[length];
        values = new List<int>[length];
        for (int i = 0; i < length; i++)
        {
            snaps[i] = new List<int> { 0 };
            values[i] = new List<int> { 0 };
        }
    }

    public void Set(int index, int val)
    {
        var s = snaps[index];
        var v = values[index];
        if (s[s.Count - 1] == snapId) v[v.Count - 1] = val; // several writes in one snap: keep the last
        else
        {
            s.Add(snapId);
            v.Add(val);
        }
    }

    public int Snap() => snapId++;

    public int Get(int index, int snap_id)
    {
        // Last change made at or before snap_id: binary search for the last snap <= snap_id.
        var s = snaps[index];
        int lo = 0, hi = s.Count - 1;
        while (lo < hi)
        {
            int mid = (lo + hi + 1) >> 1;
            if (s[mid] <= snap_id) lo = mid;
            else hi = mid - 1;
        }
        return values[index][lo];
    }
}
