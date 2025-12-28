from django.urls import path
from django.conf import settings
from .views import save_register_data,get_data,get_car_data,update_user,update_password,password_changing,remove_user,add_vehicle,update_vehicle,get_order,remove_vehicle,get_order_data
from django.conf.urls.static import static
urlpatterns=[
    path('save-register-data/',save_register_data,name='save-register-data'),
    path('get-data/',get_data,name='get-data'),
    path('get-car-data/',get_car_data,name='get-car-data'),
    path('update-user/', update_user, name='update-user'),
    path('update-password/',update_password,name='update-password'),
    path('password-changing/', password_changing, name='password-changing'),
    path('remove-user/', remove_user, name='remove-user'),
    path('add-vehicle/',add_vehicle,name='add-vehicle'),
    path("update-vehicle/", update_vehicle, name="update-vehicle"),
    path("get-order/",get_order,name='get-order'),
    path('remove-vehicle/', remove_vehicle, name='remove-vehicle'),
    path("get-order-data/", get_order_data, name='get-order-data'),

]

if settings.DEBUG:
    urlpatterns += static('media/', document_root=settings.MEDIA_ROOT)