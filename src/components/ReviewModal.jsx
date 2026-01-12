"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export default function ReviewModal({ provider, canReview }) {
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const { data: session } = useSession();

  // Fetch reviews
  const fetchReviews = async () => {
    try {
      const res = await fetch(`/api/review/get?providerId=${provider._id}`);
      const data = await res.json();
      if (data.success) setReviews(data.reviews || []);
    } catch (err) {
      console.error("Fetch reviews error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (provider?._id) fetchReviews();
  }, [provider?._id]);

  // Submit a review
  const submitReview = async () => {
    if (!rating) return alert("Select rating first");

    const res = await fetch("/api/review/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        providerId: provider._id,
        rating,
        comment,
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Review submitted!");
      setShowReviewModal(false);
      setRating(0);
      setComment("");
      fetchReviews();
    } else {
      alert(data.message);
    }
  };

  // Delete review
  const deleteReview = async (reviewId) => {
    if (!confirm("Are you sure you want to delete your review?")) return;
    try {
      await fetch(`/api/review/delete?id=${reviewId}`, { method: "DELETE" });
      fetchReviews();
    } catch (err) {
      console.error(err);
    }
  };

  // Calculate average rating
  const totalReviews = reviews.length;
  const averageRating =
    totalReviews === 0
      ? 0
      : (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1);

  return (
    <div className="mt-10">
      {/* Average rating + count */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-yellow-500 text-xl">★</span>
        <span className="font-semibold">{averageRating}</span>
        <span className="text-gray-500">
          ({totalReviews} review{totalReviews !== 1 && "s"})
        </span>
      </div>

      {/* Leave Review Button */}
      {canReview ? (
        <button
          onClick={() => setShowReviewModal(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg mb-4"
        >
          Leave a Review
        </button>
      ) : (
        <p className="text-sm text-gray-400 mb-4">
          You must be logged in to leave a review.
        </p>
      )}

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-3">Rate this provider</h2>

            <div className="flex gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((num) => (
                <span
                  key={num}
                  onClick={() => setRating(num)}
                  className={`text-3xl cursor-pointer ${
                    num <= rating ? "text-yellow-500" : "text-gray-300"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>

            <textarea
              className="w-full border rounded p-2 h-28"
              placeholder="Write your review..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <button
              onClick={submitReview}
              className="w-full bg-green-600 text-white py-2 rounded mt-3"
            >
              Submit Review
            </button>

            <button
              onClick={() => setShowReviewModal(false)}
              className="w-full mt-2 text-gray-500"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <h3 className="text-xl font-bold mt-6 mb-4">Reviews</h3>

      {loading && <p>Loading reviews...</p>}
      {!loading && reviews.length === 0 && <p>No reviews yet.</p>}

      {reviews.map((r) => {
        const isOwner = session?.user?.id === r.userId?._id;
        const initials = r.userId?.fullName
          ?.split(" ")
          .map((n) => n[0])
          .join("")
          .slice(0, 2);

        return (
          <div key={r._id} className="border p-4 rounded-lg mb-3">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                {initials}
              </div>
              <p className="font-semibold flex items-center gap-2">
                {r.userId?.fullName}
                {isOwner && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                    You
                  </span>
                )}
              </p>
            </div>

            <div className="flex text-yellow-500">
              {[...Array(r.rating)].map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>

            <p className="text-gray-700 mt-2">{r.comment}</p>
            <p className="text-gray-400 text-sm mt-1">
              {new Date(r.createdAt).toDateString()}
            </p>

            {isOwner && (
              <button
                onClick={() => deleteReview(r._id)}
                className="text-red-500 text-sm mt-2"
              >
                Delete
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
