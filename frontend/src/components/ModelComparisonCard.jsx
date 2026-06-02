export default function ModelComparisonCard({
    model,
  }) {
    return (
      <div className="bg-white shadow rounded p-4">
  
        <h3 className="font-bold text-lg">
          {model.model}
        </h3>
  
        <p>
          Accuracy:
          <strong>
            {" "}
            {model.accuracy}%
          </strong>
        </p>
  
        <p>
          MAE:
          <strong>
            {" "}
            {model.mae}
          </strong>
        </p>
  
      </div>
    );
  }