from django.db import models
from cloudinary.models import CloudinaryField

# Create your models here.


class Customer(models.Model):

    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=15, unique=True )
    address = models.TextField(blank=True,null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
    


class Product(models.Model):

    CATEGORY_CHOICES = [

        ("Cake", "Cake"),

        ("Bread", "Bread"),

        ("Cookie", "Cookie"),

        ("Drink", "Drink"),
        
        ("Snacks" , "Snacks")

    ]

    name = models.CharField(max_length=100)
    category = models.CharField(max_length=20,choices=CATEGORY_CHOICES)
    description = models.TextField()
    image = CloudinaryField('image' , folder = 'Product_images', null = True, blank = True)
    price = models.DecimalField(max_digits=10,decimal_places=2)
    stock = models.PositiveIntegerField(default=0)
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):

        return self.name
    
class Order(models.Model):

    STATUS_CHOICES = (
        ("Pending", "Pending"),
        ("Preparing", "Preparing"),
        ("Completed", "Completed"),
        ("Cancelled", "Cancelled"),
    )

    customer = models.ForeignKey(Customer,on_delete=models.CASCADE, related_name="orders")

    total = models.DecimalField(max_digits=10,decimal_places=2,default=0)

    status = models.CharField(max_length=20,choices=STATUS_CHOICES,default="Pending")

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Order #{self.id}"
    
    
    
class OrderItem(models.Model):

    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")

    product = models.ForeignKey(Product, on_delete=models.CASCADE)

    quantity = models.PositiveIntegerField(default=1)

    price = models.DecimalField(max_digits=10,decimal_places=2)


    def __str__(self):
        return f"{self.product.name} x {self.quantity}"