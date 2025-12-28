from django.contrib import admin
from .models import Register,Cardetails,ConfirmOrder

@admin.register(Register)
class RegisterAdmin(admin.ModelAdmin):
    list_display = ('name','email','phone','password')

@admin.register(Cardetails)
class CardetailsAdmin(admin.ModelAdmin):
      list_display = ('type','capacity','price','distance','features','image')
# Register your models here.

@admin.register(ConfirmOrder)
class ConfirmOrderAdmin(admin.ModelAdmin):
        list_display = ('fname','lname','email','phone','location','uid','vid','vehicle','payment_method')