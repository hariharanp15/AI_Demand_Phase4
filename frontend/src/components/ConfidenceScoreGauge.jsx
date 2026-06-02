export default function ConfidenceScoreGauge({
    score,
  }) {
    return (
      <div className="bg-white p-6 rounded shadow">
  
        <h2 className="font-bold">
          Forecast Confidence
        </h2>
  
        <div className="text-5xl font-bold mt-4">
          {score}%
        </div>
  
      </div>
    );
  }