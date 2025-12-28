from django.db import models

class Register(models.Model):
    name=models.CharField(max_length=50)
    email=models.EmailField(unique=True)
    phone = models.CharField(max_length=50)
    password=models.CharField(max_length=50)

class Cardetails(models.Model):
        type=models.CharField(max_length=50)
        capacity=models.CharField(max_length=50)
        price=models.CharField(max_length=50)
        distance=models.CharField(null=True,max_length=50)
        features=models.TextField(null=True,max_length=50)
        image=models.ImageField(null=True,upload_to='images/')

class ConfirmOrder(models.Model):
    fname=models.CharField(max_length=50)
    lname = models.CharField(max_length=50)
    email = models.EmailField(max_length=50)
    phone = models.CharField(max_length=50)
    location = models.CharField(max_length=50)
    uid = models.IntegerField()  
    vid = models.IntegerField()
    vehicle=models.CharField(null=True,max_length=20)
    payment_method=models.CharField(null=True,max_length=20)

def __str__(self):
        return self.name

# Create your models here.
