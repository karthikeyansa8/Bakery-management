from rest_framework import serializers
from .models import OrderItem, Product , Order
from django.contrib.auth.models import User

class ProductSerializer(serializers.ModelSerializer):
    
    image  = serializers.SerializerMethodField()
    
    class Meta:
        model = Product

        fields = "__all__"

    def get_image(self, obj):
        
        if obj.image:
            return obj.image.url.replace("http://", "https://")
        return None

class ProductWriteSerializer(serializers.ModelSerializer):

    class Meta:
        model = Product
        fields = "__all__"

class OrderItemSerializer(serializers.Serializer):

    product = serializers.IntegerField()

    quantity = serializers.IntegerField(min_value=1)


class OrderSerializer(serializers.Serializer):

    customer = serializers.DictField()

    items = OrderItemSerializer(many=True)
    
    total = serializers.DecimalField(max_digits=10,decimal_places=2)
    
    
class RegisterSerializer(serializers.Serializer):
    
    username = serializers.CharField(min_length=3, max_length=20)
    password = serializers.CharField(min_length=6, write_only=True)

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("Username already exsisted.")
        return value


class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)
    
    

          
class AdminOrderItemSerializer(serializers.ModelSerializer):

    product_name = serializers.CharField(source="product.name",read_only=True)

    class Meta:
        model = OrderItem
        fields = [
            "id",
            "product",       # Product ID
            "product_name",  # Product Name
            "quantity",
            "price",
        ]


class AdminOrderSerializer(serializers.ModelSerializer):

    customer_name = serializers.CharField(source="customer.name",read_only=True)

    items = AdminOrderItemSerializer(many=True,read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "customer",        # Customer ID
            "customer_name",   # Customer Name
            "total",
            "status",
            "created_at",
            "updated_at",
            "items",
        ]
        
        
class TrackOrderItemSerializer(serializers.ModelSerializer):

    product_name = serializers.CharField(
        source="product.name",
        read_only=True
    )

    class Meta:
        model = OrderItem
        fields = [
            "id",
            "product_name",
            "quantity",
            "price"
        ]


class TrackOrderSerializer(serializers.ModelSerializer):

    customer = serializers.CharField(
        source="customer.name",
        read_only=True
    )

    phone = serializers.CharField(
        source="customer.phone",
        read_only=True
    )

    items = TrackOrderItemSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = Order
        fields = [
            "id",
            "customer",
            "phone",
            "status",
            "total",
            "created_at",
            "items"
        ]