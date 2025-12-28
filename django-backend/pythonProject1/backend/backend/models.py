from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class UserActivity(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    login_count = models.IntegerField(default=0)
    booking_count = models.IntegerField(default=0)
    failed_payments = models.IntegerField(default=0)
    fraud_risk = models.BooleanField(default=False)

    def __str__(self):
        return f"Activity for {self.user.username}"