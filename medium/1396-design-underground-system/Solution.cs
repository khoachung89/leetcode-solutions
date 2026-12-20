public class UndergroundSystem
{
    // Card id -> (start station, check-in time) for passengers still travelling.
    private readonly Dictionary<int, (string station, int time)> active = new();
    // (start, end) -> (total travel time, number of trips).
    private readonly Dictionary<(string, string), (long total, int count)> stats = new();

    public UndergroundSystem() { }

    public void CheckIn(int id, string stationName, int t)
    {
        active[id] = (stationName, t);
    }

    public void CheckOut(int id, string stationName, int t)
    {
        var (start, t0) = active[id];
        active.Remove(id);
        var key = (start, stationName);
        var (total, count) = stats.GetValueOrDefault(key);
        stats[key] = (total + t - t0, count + 1);
    }

    public double GetAverageTime(string startStation, string endStation)
    {
        var (total, count) = stats[(startStation, endStation)];
        return (double)total / count;
    }
}
