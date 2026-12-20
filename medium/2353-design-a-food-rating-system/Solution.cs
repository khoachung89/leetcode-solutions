public class FoodRatings
{
    // higher rating first; on a tie the ordinally smaller name
    private sealed class Better : IComparer<(int Rating, string Food)>
    {
        public int Compare((int Rating, string Food) x, (int Rating, string Food) y) =>
            x.Rating != y.Rating ? y.Rating.CompareTo(x.Rating) : string.CompareOrdinal(x.Food, y.Food);
    }

    private static readonly Better Order = new();
    private readonly Dictionary<string, int> rating = new();     // food -> current rating
    private readonly Dictionary<string, string> cuisineOf = new(); // food -> its cuisine
    // cuisine -> heap of (rating, food), may hold stale entries
    private readonly Dictionary<string, PriorityQueue<string, (int Rating, string Food)>> heaps = new();

    public FoodRatings(string[] foods, string[] cuisines, int[] ratings)
    {
        for (int i = 0; i < foods.Length; i++)
        {
            rating[foods[i]] = ratings[i];
            cuisineOf[foods[i]] = cuisines[i];
            if (!heaps.TryGetValue(cuisines[i], out var heap))
            {
                heap = new PriorityQueue<string, (int Rating, string Food)>(Order);
                heaps[cuisines[i]] = heap;
            }
            heap.Enqueue(foods[i], (ratings[i], foods[i]));
        }
    }

    public void ChangeRating(string food, int newRating)
    {
        rating[food] = newRating;
        heaps[cuisineOf[food]].Enqueue(food, (newRating, food)); // old entry goes stale
    }

    public string HighestRated(string cuisine)
    {
        var heap = heaps[cuisine];
        while (heap.TryPeek(out string food, out var key) && key.Rating != rating[food])
            heap.Dequeue(); // an outdated rating of that food
        return heap.Peek();
    }
}
