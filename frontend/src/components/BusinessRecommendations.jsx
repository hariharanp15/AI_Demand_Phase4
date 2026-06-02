export default function BusinessRecommendations({
    recommendation,
  }) {
    return (
      <div className="bg-white p-6 rounded shadow">
  
        <h2 className="font-bold mb-3">
          AI Business Recommendation
        </h2>
  
        <p>{recommendation}</p>
  
      </div>
    );
  }