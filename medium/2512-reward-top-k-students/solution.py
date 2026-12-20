from typing import List


class Solution:
    def topStudents(self, positive_feedback: List[str], negative_feedback: List[str],
                    report: List[str], student_id: List[int], k: int) -> List[int]:
        weight = {w: 3 for w in positive_feedback}
        weight.update({w: -1 for w in negative_feedback})
        scored = []
        for text, sid in zip(report, student_id):
            points = sum(weight.get(word, 0) for word in text.split())
            scored.append((-points, sid))  # higher points first, then smaller id
        scored.sort()
        return [sid for _, sid in scored[:k]]
