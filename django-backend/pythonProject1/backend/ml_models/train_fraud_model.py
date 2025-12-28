import pandas as pd
from sklearn.ensemble import IsolationForest
import pickle
import os
import django

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from backend.models import UserActivity

# Fetch data from the database
user_activities = UserActivity.objects.all().values('user_id', 'login_count', 'failed_payments', 'booking_count')

# Convert to DataFrame
data = pd.DataFrame(list(user_activities))

# If the table is empty, handle it (e.g., use sample data temporarily)
if data.empty:
    print("No data in UserActivity table. Using sample data...")
    data = pd.DataFrame({
        'user_id': [1, 2, 3, 4],
        'login_count': [10, 15, 100, 12],
        'failed_payments': [0, 1, 10, 0],
        'booking_count': [5, 3, 20, 4]
    })

# Features for anomaly detection
X = data[['login_count', 'failed_payments', 'booking_count']]

# Train Isolation Forest model
model = IsolationForest(contamination=0.1, random_state=42)
model.fit(X)

# Save the model
with open('fraud_detection_model.pkl', 'wb') as f:
    pickle.dump(model, f)

# Save the data structure
data.to_pickle('fraud_data.pkl')