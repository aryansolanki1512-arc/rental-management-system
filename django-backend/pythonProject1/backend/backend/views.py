from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.contrib.auth import get_user_model
import pickle
import pandas as pd
from .models import UserActivity

@login_required
def check_fraud(request, user_id):
    # Load the model
    with open('ml_models/fraud_detection_model.pkl', 'rb') as f:
        model = pickle.load(f)

    # Get user activity data
    try:
        activity = UserActivity.objects.get(user_id=user_id)
        data = pd.DataFrame({
            'login_count': [activity.login_count],
            'failed_payments': [activity.failed_payments],
            'booking_count': [activity.booking_count]
        })
        prediction = model.predict(data)[0]  # -1 for anomaly, 1 for normal
        is_fraud = prediction == -1
        activity.fraud_risk = is_fraud
        activity.save()
        return JsonResponse({'user_id': user_id, 'fraud_risk': is_fraud})
    except UserActivity.DoesNotExist:
        return JsonResponse({'error': 'User activity not found'}, status=404)

@login_required
def get_users(request):
    User = get_user_model()
    users = User.objects.all()
    user_data = [
        {
            'id': user.id,
            'name': user.username,
            'email': user.email,
            'phone': getattr(user, 'phone', 'N/A')  # Adjust if you don’t have a phone field
        }
        for user in users
    ]
    return JsonResponse(user_data, safe=False)