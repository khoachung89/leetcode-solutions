// Min-heaps with lazy deletion: each copy sits at most once in its movie's heap
// of unrented copies and at most once in the rented heap; a copy whose state
// changed is thrown away only when it reaches the top.
public class MovieRentingSystem
{
    private readonly Dictionary<long, int> price = new();
    private readonly Dictionary<int, PriorityQueue<(int Price, int Shop), (int, int)>> unrented = new();
    private readonly PriorityQueue<(int Price, int Shop, int Movie), (int, int, int)> rentedHeap = new();
    private readonly HashSet<long> rented = new();
    private readonly HashSet<long> inUnrented = new();
    private readonly HashSet<long> inRented = new();

    private static long KeyOf(int shop, int movie) => (long)shop * 10001 + movie;

    public MovieRentingSystem(int n, int[][] entries)
    {
        foreach (var e in entries)
        {
            int shop = e[0], movie = e[1], p = e[2];
            long key = KeyOf(shop, movie);
            price[key] = p;
            if (!unrented.TryGetValue(movie, out var heap))
            {
                heap = new PriorityQueue<(int, int), (int, int)>();
                unrented[movie] = heap;
            }
            heap.Enqueue((p, shop), (p, shop));
            inUnrented.Add(key);
        }
    }

    public IList<int> Search(int movie)
    {
        var result = new List<int>();
        if (!unrented.TryGetValue(movie, out var heap)) return result;
        var taken = new List<(int Price, int Shop)>();
        while (heap.Count > 0 && taken.Count < 5)
        {
            var item = heap.Dequeue();
            long key = KeyOf(item.Shop, movie);
            if (rented.Contains(key))
            {
                inUnrented.Remove(key); // stale
                continue;
            }
            taken.Add(item);
        }
        foreach (var item in taken)
        {
            heap.Enqueue(item, item);
            result.Add(item.Shop);
        }
        return result;
    }

    public void Rent(int shop, int movie)
    {
        long key = KeyOf(shop, movie);
        rented.Add(key);
        if (inRented.Add(key))
        {
            var item = (price[key], shop, movie);
            rentedHeap.Enqueue(item, item);
        }
    }

    public void Drop(int shop, int movie)
    {
        long key = KeyOf(shop, movie);
        rented.Remove(key);
        if (inUnrented.Add(key))
        {
            var item = (price[key], shop);
            unrented[movie].Enqueue(item, item);
        }
    }

    public IList<IList<int>> Report()
    {
        var result = new List<IList<int>>();
        var taken = new List<(int Price, int Shop, int Movie)>();
        while (rentedHeap.Count > 0 && taken.Count < 5)
        {
            var item = rentedHeap.Dequeue();
            long key = KeyOf(item.Shop, item.Movie);
            if (!rented.Contains(key))
            {
                inRented.Remove(key); // stale
                continue;
            }
            taken.Add(item);
        }
        foreach (var item in taken)
        {
            rentedHeap.Enqueue(item, item);
            result.Add(new List<int> { item.Shop, item.Movie });
        }
        return result;
    }
}
