    import { useState } from "react";
import { motion } from "framer-motion";
import { Star, MessageSquare, Send } from "lucide-react";
import { reviews as initialReviews, Review } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const { toast } = useToast();

  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const ratingCounts = [5, 4, 3, 2, 1].map(
    (rating) => reviews.filter((r) => r.rating === rating).length
  );

  const handleReply = (reviewId: string) => {
    if (!replyText.trim()) return;

    setReviews(
      reviews.map((r) =>
        r.id === reviewId
          ? { ...r, replied: true, reply: replyText }
          : r
      )
    );
    setReplyingTo(null);
    setReplyText("");
    toast({
      title: "Reply sent",
      description: "Your reply has been posted",
    });
  };

  const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= rating
              ? "fill-warning text-warning"
              : "text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-foreground">Reviews</h1>
        <p className="text-muted-foreground">See what customers say about your services</p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="shadow-card">
          <CardContent className="py-6">
            <div className="flex flex-col md:flex-row md:items-center gap-8">
              {/* Average Rating */}
              <div className="text-center md:text-left md:pr-8 md:border-r border-border">
                <div className="text-5xl font-bold text-foreground">
                  {avgRating.toFixed(1)}
                </div>
                <div className="flex items-center justify-center md:justify-start gap-1 mt-2">
                  <StarRating rating={Math.round(avgRating)} />
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Based on {reviews.length} reviews
                </p>
              </div>

              {/* Rating Distribution */}
              <div className="flex-1 space-y-2">
                {[5, 4, 3, 2, 1].map((rating, index) => {
                  const count = ratingCounts[index];
                  const percentage = (count / reviews.length) * 100;
                  return (
                    <div key={rating} className="flex items-center gap-3">
                      <div className="flex items-center gap-1 w-12">
                        <span className="text-sm font-medium">{rating}</span>
                        <Star className="h-3 w-3 fill-warning text-warning" />
                      </div>
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                          className="h-full bg-warning rounded-full"
                        />
                      </div>
                      <span className="text-sm text-muted-foreground w-8">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <Card className="shadow-card">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <img
                    src={review.customerAvatar}
                    alt={review.customerName}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-border"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {review.customerName}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {review.serviceName}
                        </p>
                      </div>
                      <div className="text-right">
                        <StarRating rating={review.rating} />
                        <p className="text-xs text-muted-foreground mt-1">
                          {review.date}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-foreground">{review.comment}</p>

                    {/* Reply Section */}
                    {review.replied && review.reply && (
                      <div className="mt-4 pl-4 border-l-2 border-primary/20 bg-primary/5 rounded-r-lg p-3">
                        <p className="text-sm font-medium text-foreground">Your reply:</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {review.reply}
                        </p>
                      </div>
                    )}

                    {/* Reply Form */}
                    {!review.replied && replyingTo === review.id && (
                      <div className="mt-4 space-y-3">
                        <Textarea
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Write your reply..."
                          rows={3}
                        />
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setReplyingTo(null);
                              setReplyText("");
                            }}
                          >
                            Cancel
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleReply(review.id)}
                          >
                            <Send className="mr-2 h-4 w-4" />
                            Send Reply
                          </Button>
                        </div>
                      </div>
                    )}

                    {!review.replied && replyingTo !== review.id && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-3"
                        onClick={() => setReplyingTo(review.id)}
                      >
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Reply
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
