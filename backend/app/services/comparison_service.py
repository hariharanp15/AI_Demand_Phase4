from sklearn.metrics import mean_absolute_error

class ComparisonService:

    @staticmethod
    def compare_models(actual, forecasts):

        results = []

        for model_name, values in forecasts.items():

            mae = mean_absolute_error(
                actual,
                values
            )

            accuracy = max(
                0,
                round((1 - mae / max(actual)) * 100, 2)
            )

            results.append({
                "model": model_name,
                "mae": round(mae, 2),
                "accuracy": accuracy
            })

        return sorted(
            results,
            key=lambda x: x["accuracy"],
            reverse=True
        )

    @staticmethod
    def confidence_score(predictions):

        import numpy as np

        std = np.std(predictions)

        confidence = max(
            0,
            min(100, 100 - std)
        )

        return round(confidence, 2)

    @staticmethod
    def business_recommendation(trend):

        if trend > 15:
            return "Increase inventory and procurement."

        if trend < -10:
            return "Reduce inventory levels."

        return "Maintain current stock strategy."