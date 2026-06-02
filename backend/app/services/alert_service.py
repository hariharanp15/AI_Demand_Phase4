class AlertService:

    @staticmethod
    def generate_alert(predicted_value, threshold=1000):

        if predicted_value > threshold:
            return {
                "alert": True,
                "message": f"Demand exceeded threshold ({threshold})"
            }

        return {
            "alert": False,
            "message": "No alert"
        }