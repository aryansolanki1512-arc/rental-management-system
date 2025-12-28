from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Register, Cardetails, ConfirmOrder
from backend.models import UserActivity
from django.contrib.auth import get_user_model
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.response import Response
import json
import pickle
import pandas as pd

def get_car_data(request):
    car_details = Cardetails.objects.all()
    data1 = [
        {
            'id': car.id,
            'type': car.type,
            'capacity': car.capacity,
            'price': car.price,
            'distance': car.distance,
            'features': car.features,
            'image': request.build_absolute_uri(car.image.url) if car.image else None
        }
        for car in car_details
    ]
    return JsonResponse({'status': 'success', 'cardata': data1}, safe=False)

def get_data(request):
    register_details = Register.objects.all()
    data = [
        {
            'id': record.id,
            'name': record.name,
            'email': record.email,
            'phone': record.phone,
            'password': record.password,
        }
        for record in register_details
    ]
    return JsonResponse({'status': 'success', 'data': data}, safe=False)

def get_order_data(request):
    confirm_details = ConfirmOrder.objects.all()
    data = [
        {
            'id': record.id,
            'location': record.location,
            'uid': record.uid,
            'vehicle': record.vehicle,
            'payment_method': record.payment_method
        }
        for record in confirm_details
    ]
    return JsonResponse({'status': 'success', 'data': data}, safe=False)

@csrf_exempt
def update_user(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            uid = data.get('id')

            try:
                user = Register.objects.get(id=uid)
            except Register.DoesNotExist:
                return JsonResponse({'status': 'error', 'message': 'User ID not found'}, status=404)

            name = data.get('name')
            email = data.get('email')
            phone = data.get('phone')
            password = data.get('password')

            if name:
                user.name = name
            if email:
                user.email = email
            if phone:
                user.phone = phone
            if password:
                user.password = password
            user.save()
            return JsonResponse({'status': 'success', 'message': 'Data saved successfully'})
        except Exception as e:
            return JsonResponse({'status': 'error', 'message': str(e)}, status=400)
    return JsonResponse({'status': 'error', 'message': 'Invalid request method'}, status=405)

@csrf_exempt
def get_order(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            uid = data.get('uid')
            fname = data.get('first_name')
            lname = data.get('last_name')
            email = data.get('email')
            phone = data.get('phone')
            pickup = data.get('pickup_location')
            vid = data.get('vehicle_id')
            vehicle = data.get('vehicle')
            payment_method = data.get('payment_method')

            # Validate required fields
            if not all([uid, fname, lname, email, phone, pickup, vid, vehicle, payment_method]):
                return JsonResponse({'status': 'error', 'message': 'All fields are required'}, status=400)

            order_record = ConfirmOrder(
                fname=fname,
                lname=lname,
                email=email,
                phone=phone,
                location=pickup,
                uid=uid,
                vid=vid,
                vehicle=vehicle,
                payment_method=payment_method
            )
            order_record.save()

            # Update UserActivity: Increment booking_count
            try:
                register_user = Register.objects.get(id=uid)
                User = get_user_model()
                django_user = User.objects.get(email=register_user.email)
                activity, created = UserActivity.objects.get_or_create(user=django_user)
                activity.booking_count += 1
                if payment_method.lower() == 'failed':  # Simulate failed payment tracking
                    activity.failed_payments += 1
                activity.save()
            except (Register.DoesNotExist, User.DoesNotExist) as e:
                print(f"Error updating UserActivity: {e}")

            return JsonResponse({'status': 'success', 'message': 'Data saved successfully'})
        except Exception as e:
            return JsonResponse({'status': 'error', 'message': str(e)}, status=400)
    return JsonResponse({'status': 'error', 'message': 'Invalid request method'}, status=405)

@csrf_exempt
def update_vehicle(request):
    if request.method == 'POST':
        try:
            cid = request.POST.get('cid')
            car = Cardetails.objects.get(id=cid)
            car.type = request.POST.get('type', car.type)
            car.capacity = request.POST.get('capacity', car.capacity)
            car.price = request.POST.get('price', car.price)
            car.distance = request.POST.get('distance', car.distance)
            car.features = request.POST.get('features', car.features)

            if 'image' in request.FILES:
                car.image = request.FILES['image']

            car.save()
            return JsonResponse({'status': 'success', 'message': 'Vehicle updated successfully'})
        except Cardetails.DoesNotExist:
            return JsonResponse({'status': 'error', 'message': 'Vehicle not found'}, status=404)
        except Exception as e:
            return JsonResponse({'status': 'error', 'message': str(e)}, status=400)
    return JsonResponse({'status': 'error', 'message': 'Invalid request method'}, status=405)

@csrf_exempt
def update_password(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            uemail = data.get('uemail')

            try:
                user = Register.objects.get(email=uemail)
            except Register.DoesNotExist:
                return JsonResponse({'status': 'error', 'message': 'User ID not found'}, status=404)

            password = data.get('password')
            if password:
                user.password = password
            user.save()
            return JsonResponse({'status': 'success', 'message': 'Data saved successfully'})
        except Exception as e:
            return JsonResponse({'status': 'error', 'message': str(e)}, status=400)
    return JsonResponse({'status': 'error', 'message': 'Invalid request method'}, status=405)

@csrf_exempt
def password_changing(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            uid = data.get('uid')
            oldPassword = data.get('oldPassword')
            newPassword = data.get('newPassword')

            try:
                user = Register.objects.get(id=uid)
            except Register.DoesNotExist:
                return JsonResponse({'status': 'error', 'message': 'User ID not found'}, status=404)

            if oldPassword == user.password:
                user.password = newPassword
                user.save()
                return JsonResponse({'status': 'success', 'message': 'Password changed successfully'})
            else:
                return JsonResponse({'status': 'error', 'message': 'Invalid old password'}, status=400)
        except Exception as e:
            return JsonResponse({'status': 'error', 'message': str(e)}, status=400)
    return JsonResponse({'status': 'error', 'message': 'Invalid request method'}, status=405)

@csrf_exempt
def remove_user(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            user_id = data.get("uid")

            if not user_id:
                return JsonResponse({"error": "User ID is required"}, status=400)

            user = Register.objects.get(id=user_id)
            user.delete()
            return JsonResponse({"message": "User deleted successfully"}, status=200)
        except Register.DoesNotExist:
            return JsonResponse({"error": "User not found"}, status=404)
    return JsonResponse({"error": "Invalid request method"}, status=400)

@csrf_exempt
def remove_vehicle(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            vid = data.get("vid")

            if not vid:
                return JsonResponse({"error": "Vehicle ID is required"}, status=400)

            vehicle = Cardetails.objects.get(id=vid)
            vehicle.delete()
            return JsonResponse({"message": "Vehicle deleted successfully"}, status=200)
        except Cardetails.DoesNotExist:
            return JsonResponse({"error": "Vehicle not found"}, status=404)
    return JsonResponse({"error": "Invalid request method"}, status=400)

@csrf_exempt
def add_vehicle(request):
    if request.method == 'POST':
        try:
            type = request.POST.get('type')
            capacity = request.POST.get('capacity')
            price = request.POST.get('price')
            distance = request.POST.get('distance')
            features = request.POST.get('features')
            image = request.FILES.get('image')

            if not all([type, capacity, price, distance, image]):
                return JsonResponse({'status': 'error', 'message': 'All fields are required!'}, status=400)

            car = Cardetails(
                type=type,
                capacity=capacity,
                price=price,
                distance=distance,
                features=features,
                image=image
            )
            car.save()
            return JsonResponse({'status': 'success', 'message': 'Vehicle added successfully'})
        except Exception as e:
            return JsonResponse({'status': 'error', 'message': str(e)}, status=400)
    return JsonResponse({'status': 'error', 'message': 'Invalid request method'}, status=405)

@csrf_exempt
def save_register_data(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            name = data.get('name')
            email = data.get('email')
            phone = data.get('phone')
            password = data.get('password')

            # Validate required fields
            if not all([name, email, phone, password]):
                return JsonResponse({'status': 'error', 'message': 'All fields are required'}, status=400)

            # Check if email already exists in Register model
            if Register.objects.filter(email=email).exists():
                return JsonResponse({'status': 'error', 'message': 'Email already registered'}, status=400)

            # Save to Register model
            register_record = Register(name=name, email=email, phone=phone, password=password)
            register_record.save()

            # Create Django User for authentication
            User = get_user_model()
            try:
                django_user = User.objects.get(email=email)
            except User.DoesNotExist:
                django_user = User.objects.create_user(
                    username=email,
                    email=email,
                    password=password
                )

            # Initialize UserActivity
            activity, created = UserActivity.objects.get_or_create(user=django_user)
            activity.save()

            return JsonResponse({'status': 'success', 'message': 'Data saved successfully'})
        except Exception as e:
            return JsonResponse({'status': 'error', 'message': str(e)}, status=400)
    return JsonResponse({'status': 'error', 'message': 'Invalid request method'}, status=405)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def check_fraud(request, user_id):
    try:
        with open('ml_models/fraud_detection_model.pkl', 'rb') as f:
            model = pickle.load(f)

        activity = UserActivity.objects.get(user_id=user_id)
        data = pd.DataFrame({
            'login_count': [activity.login_count],
            'failed_payments': [activity.failed_payments],
            'booking_count': [activity.booking_count]
        })
        prediction = model.predict(data)[0]
        is_fraud = prediction == -1
        activity.fraud_risk = is_fraud
        activity.save()
        return JsonResponse({'user_id': user_id, 'fraud_risk': is_fraud})
    except UserActivity.DoesNotExist:
        return JsonResponse({'error': 'User activity not found'}, status=404)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_users(request):
    User = get_user_model()
    users = User.objects.all()
    user_data = [
        {
            'id': user.id,
            'name': user.username,
            'email': user.email,
            'phone': getattr(user, 'phone', 'N/A')
        }
        for user in users
    ]
    return JsonResponse(user_data, safe=False)

class CustomTokenObtainPairView(TokenObtainPairView):
    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)
        user = self.user
        activity, created = UserActivity.objects.get_or_create(user=user)
        activity.login_count += 1
        activity.save()
        return response