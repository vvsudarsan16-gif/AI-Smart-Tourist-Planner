import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, Plus, AlertCircle, Sparkles } from 'lucide-react';

const ReviewsBoard = ({ cityId, cityName, user }) => {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const localBackupKey = `voyager_reviews_${cityId}`;

  const fetchReviews = () => {
    setLoading(true);
    setError(null);
    fetch(`http://localhost:5000/api/reviews?cityId=${cityId}`)
      .then(res => {
        if (!res.ok) throw new Error("Reviews service API offline");
        return res.json();
      })
      .then(data => {
        setReviews(data);
        setLoading(false);
      })
      .catch(err => {
        console.warn("Reviews API offline. Falling back to local storage caches.", err);
        // Load local storage backups
        try {
          const cached = localStorage.getItem(localBackupKey);
          if (cached) {
            setReviews(JSON.parse(cached));
          } else {
            // Default mock seed matching backend
            const seeds = cityId === 'hyd' ? [
              { username: "arjun_travels", rating: 5, text: "The Charminar view at night is absolutely magical! Highly recommended biryani near the complex.", date: "2026-05-12" },
              { username: "sweta_explorer", rating: 4, text: "Golconda Fort is incredibly vast. Take a water bottle, lots of climbing involved.", date: "2026-06-02" }
            ] : cityId === 'kochi' ? [
              { username: "kerala_vibes", rating: 5, text: "Water Metro is super clean and cheap. Beat the city traffic instantly!", date: "2026-06-14" }
            ] : [];
            setReviews(seeds);
            localStorage.setItem(localBackupKey, JSON.stringify(seeds));
          }
        } catch (e) {
          console.error(e);
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    if (cityId) {
      fetchReviews();
    }
  }, [cityId]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return;

    setLoading(true);
    const payload = {
      cityId,
      rating,
      reviewText: reviewText.trim(),
      username: user ? user.name : "anonymous_explorer"
    };

    try {
      const response = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error("POST review failed");
      fetchReviews();
      setReviewText('');
      setRating(5);
    } catch (err) {
      console.warn("POST reviews offline. Syncing to local storage.", err);
      // Local fallback sync
      try {
        const localList = JSON.parse(localStorage.getItem(localBackupKey) || '[]');
        const newLocal = {
          username: user ? user.name : "local_explorer",
          rating,
          text: reviewText.trim(),
          date: new Date().toISOString().split('T')[0]
        };
        localList.unshift(newLocal);
        localStorage.setItem(localBackupKey, JSON.stringify(localList));
        setReviews(localList);
        setReviewText('');
        setRating(5);
      } catch (e) {
        console.error(e);
      }
    } finally {
      setLoading(false);
    }
  };

  // Compute aggregate averages
  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
    : "4.5"; // baseline default

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Average rating card */}
      <div style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid var(--glass-border)',
        borderRadius: '8px',
        padding: '15px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <h4 style={{ fontFamily: 'var(--font-header)', fontSize: '0.95rem', color: 'var(--gold-light)' }}>
            Sightseeing Reviews ({reviews.length})
          </h4>
          <p style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '2px' }}>
            Explorers ratings for monuments in {cityName}.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(214,175,90,0.1)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(214,175,90,0.2)' }}>
          <Star size={18} fill="var(--gold-light)" style={{ color: 'var(--gold-light)' }} />
          <strong style={{ fontSize: '1.2rem', color: 'var(--gold-light)' }}>{averageRating}</strong>
          <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>/ 5</span>
        </div>
      </div>

      {/* Review Submission Form */}
      <div style={{
        background: 'rgba(255,255,255,0.01)',
        border: '1px solid rgba(255,255,255,0.04)',
        borderRadius: '6px',
        padding: '15px'
      }}>
        {user ? (
          <form onSubmit={handleSubmitReview} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Write a Review:</span>
              <div style={{ display: 'flex', gap: '4px' }}>
                {[1, 2, 3, 4, 5].map(starNum => (
                  <button
                    key={starNum}
                    type="button"
                    onClick={() => setRating(starNum)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}
                  >
                    <Star 
                      size={16} 
                      fill={starNum <= rating ? "var(--gold-light)" : "none"} 
                      style={{ color: starNum <= rating ? "var(--gold-light)" : "rgba(255,255,255,0.2)" }} 
                    />
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share your experience (tips, guides)..."
                className="vintage-select"
                style={{ fontSize: '0.8rem', padding: '8px', flex: 1 }}
                required
              />
              <button
                type="submit"
                className="btn-vintage"
                style={{
                  padding: '8px 16px',
                  backgroundColor: 'var(--gold-primary)',
                  borderColor: 'var(--gold-primary)',
                  color: '#fff',
                  fontSize: '0.8rem',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Plus size={14} /> Post
              </button>
            </div>
          </form>
        ) : (
          <div style={{ textAlign: 'center', padding: '5px', fontSize: '0.8rem', opacity: 0.8 }}>
            🔒 Please <strong>Sign In</strong> in the header navigation to write reviews.
          </div>
        )}
      </div>

      {/* Reviews List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '200px', overflowY: 'auto' }} className="hide-scrollbar">
        {reviews.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', fontSize: '0.8rem', opacity: 0.5, fontStyle: 'italic' }}>
            No reviews posted for this city yet. Be the first to review!
          </div>
        ) : (
          reviews.map((rev, idx) => (
            <div key={idx} style={{
              background: 'rgba(255,255,255,0.01)',
              border: '1px solid rgba(255,255,255,0.03)',
              padding: '10px 12px',
              borderRadius: '6px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <strong style={{ fontSize: '0.8rem', color: 'var(--gold-light)' }}>@{rev.username}</strong>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star 
                        key={s} 
                        size={10} 
                        fill={s <= rev.rating ? "var(--gold-light)" : "none"} 
                        style={{ color: s <= rev.rating ? "var(--gold-light)" : "rgba(255,255,255,0.1)" }} 
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>{rev.date}</span>
                </div>
              </div>
              <p style={{ fontSize: '0.8rem', opacity: 0.85, lineHeight: '1.4' }}>
                {rev.text}
              </p>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default ReviewsBoard;
