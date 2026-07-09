from django.shortcuts import get_object_or_404, render
from rest_framework.views import APIView
from .models import  Order, OrderItem, Customer , Product
from .serializers import AdminOrderSerializer, LoginSerializer, ProductSerializer, OrderItemSerializer, OrderSerializer, ProductWriteSerializer, RegisterSerializer, TrackOrderSerializer
from rest_framework.response import Response
from rest_framework import status
from django.db import transaction
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
from tokenize import TokenError
# Create your views here.



# For Customer View Products
class CustomerProductAPIView(APIView):

    def get(self, request):

        products = Product.objects.filter(is_available = True).order_by("-stock")
        # products = Product.objects.all()

        serializer = ProductSerializer( products, many=True)

        return Response(serializer.data)
    
    
# For Customer Order The product
class CustomerOrderAPIView(APIView):

    @transaction.atomic
    def post(self, request):

        serializer = OrderSerializer(data=request.data)

        serializer.is_valid(raise_exception=True)

        data = serializer.validated_data
        
        
        # Customer DB
        customer_data = data["customer"]

        customer, created = Customer.objects.get_or_create(

            phone=customer_data["phone"],

            defaults={

                "name":customer_data["name"],

                "address":customer_data.get("address","")

            }

        )
        
        
        insuffcient_stock = []
        create_order = True
        
        for item in data["items"]:
            product = Product.objects.get(id = item["product"])
            if product.stock < item["quantity"]:
                create_order = False
                insuffcient_stock.append(product.name)
                # break

        
        
        if create_order:
            # Order DB
            order = Order.objects.create( customer=customer)

            order.total = data["total"]

            order.save()


            # OrderItem DB
            for item in data["items"]:

                product = Product.objects.get(id=item["product"])

                OrderItem.objects.create(order=order,
                                        product=product,
                                        quantity=item["quantity"]
                                        ,price=product.price)
                
                
                product.stock = product.stock - item["quantity"]
                product.is_available = product.stock > 0
                product.save()
        else:
            return Response({
                "error" : "Stock InSufficient",
                
                "insuffcient_stock" : insuffcient_stock
            },status=status.HTTP_400_BAD_REQUEST)
                
            

        return Response(
            {
                "message":"Order placed successfully",

                "order_id": order.id

            }, status=status.HTTP_201_CREATED)
        
        
        
        
        
def set_auth_cookies(response, access_token, refresh_token):
    # """Helper: attach both tokens as httpOnly cookies."""

   
   response.set_cookie(key='access_token', value=str(access_token), httponly=True, secure=False, samesite='Lax')
   response.set_cookie(key='refresh_token', value=str(refresh_token), httponly=True, secure=False, samesite='Lax')
 


class RegisterView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = [] #The empty square bracket means that this view does not require any authentication, allowing anyone to access it without needing to provide credentials.
    
    def post(self,request):
        
        serializer = RegisterSerializer(data = request.data)
        serializer.is_valid(raise_exception=True) # auto returns 400 if invalid
        data = serializer.validated_data
        
        try:
            user = User.objects.create_user(username=data.get('username'), password=data.get('password'))
            user.is_staff = True
            user.save()
        except Exception as e:
            return Response({'error':'Registration Failed'}, status=status.HTTP_400_BAD_REQUEST)
            
        # if User.objects.filter(username=data.get('username')).exists():
        #     return Response({'error': 'Username already taken.'}, status=400)
 
        refresh = RefreshToken.for_user(user)
        
        response = Response({'message':'Registered Successfully', "user": {
        "id": user.id,
        "username": user.username,
        "is_superuser": user.is_superuser
    }}, status=status.HTTP_200_OK)
        
        set_auth_cookies(response = response, access_token=refresh.access_token, refresh_token=refresh)
        
        return response

class Loginview(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    
    
    def post(self,request):
        
        data = request.data
        serializer = LoginSerializer(data = data)
        serializer.is_valid(raise_exception=True)  # auto returns 400 if invalid
        data = serializer.validated_data
        
        try:
         user = authenticate(username = data['username'], password = data['password'])
         
        except :
              return Response({ 'error' : 'Login Failed'},status=status.HTTP_400_BAD_REQUEST)
            
        print(user)
        
        
        if user is  None:
            return Response({
                'error' : 'Invalid Credentials'
            },status=status.HTTP_401_UNAUTHORIZED)
            
        if not user.is_staff:
            return Response(
                {"error": "Only staff can login here."},
                status=status.HTTP_403_FORBIDDEN
            )
            
        refresh = RefreshToken.for_user(user)
        
        response = Response({'message' : 'Logged In',  "user": {
        "id": user.id,
        "username": user.username,
        "is_superuser": user.is_superuser
    }}, status=status.HTTP_200_OK)
        
        set_auth_cookies(response=response, access_token=refresh.access_token, refresh_token=refresh)        
        return response
   
   
    
class AdminLoginview(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    
    
    def post(self,request):
        
        data = request.data
        serializer = LoginSerializer(data = data)
        serializer.is_valid(raise_exception=True)  # auto returns 400 if invalid
        data = serializer.validated_data
        
        try:
            user = authenticate(username = data['username'], password = data['password'])
            print(user)
        except :
              return Response({'error' : 'Login Failed'},status=status.HTTP_400_BAD_REQUEST)
          
        if user is  None:
            return Response({
                'error' : 'Invalid Credentials'
            },status=status.HTTP_401_UNAUTHORIZED)
            
        if not user.is_superuser:
            return Response(
                {"error": "Only admins can login here."},
                status=status.HTTP_403_FORBIDDEN
            )
                    
        refresh = RefreshToken.for_user(user)
        
        response = Response({'message' : 'Logged In',  "user": {
        "id": user.id,
        "username": user.username,
        "is_superuser": user.is_superuser
    }}, status=status.HTTP_200_OK)
        
        set_auth_cookies(response=response, access_token=refresh.access_token, refresh_token=refresh)        
        return response

class LogoutView(APIView):
    permission_classes = [IsAuthenticated]
 
    def post(self, request):
        response = Response({'message': 'Logged out.'}, status=200)
        response.delete_cookie('access_token')
        response.delete_cookie('refresh_token')
        return response
            
    
class TokenRefreshCookieView(APIView):
    """Exchange refresh cookie for a new access + refresh token pair."""
    permission_classes = [AllowAny]
    authentication_classes = []
 
    def post(self, request):
        raw_refresh = request.COOKIES.get('refresh_token')
        if not raw_refresh:
            return Response({'error': 'No refresh token.'}, status=401)
        try:
            refresh = RefreshToken(raw_refresh)
        except TokenError as e:
            return Response({'error': str(e)}, status=401)
 
        response = Response({'message': 'Token refreshed.'}, status=200)
        
        set_auth_cookies(response, refresh.access_token, refresh)
        # response.set_cookie(key='access_token', value=str(refresh.access_token), httponly=True, secure=False, samesite='Lax')

        return response
    

# Admin and Staff Dashboard
class DashboardAPIView(APIView):
    permission_classes = [IsAuthenticated]
    

    def get(self, request):

        total_orders = Order.objects.count()

        pending_orders = Order.objects.filter(status="Pending").count()

        completed_orders = Order.objects.filter(status="Completed").count()

        recent_orders = Order.objects.select_related("customer").order_by("-created_at")[:5]

        recent_data = []

        for order in recent_orders:

            recent_data.append({

                "id": order.id,

                "customer": order.customer.name,

                "status": order.status,

                "total": order.total,

                "created_at": order.created_at

            })

        return Response({

            "total_orders": total_orders,

            "pending_orders": pending_orders,

            "completed_orders": completed_orders,

            "recent_orders": recent_data

        })


# For only admin for product management
class ProductAPI(APIView):
    
    permission_classes = [IsAuthenticated]
    # authentication_classes = []
    
    def get(self, request):
        products = Product.objects.all().order_by("id")
        serializer = ProductSerializer(products, many= True)
        return Response(serializer.data)
    
    def post(self, request):
        
        try:
            product_created = ProductWriteSerializer(data = request.data)
            product_created.is_valid(raise_exception=True)
            product_created.save( is_available = product_created.validated_data["stock"] > 0)
            
        except Exception as e:
            print(e)
            return Response({"error" : "Added Failed"}, status=status.HTTP_400_BAD_REQUEST)
            
            
        return Response({ 'message' : "Product Added" } , status=status.HTTP_201_CREATED)
    
    def put(self, request, p_id):
        
        try:
            product = get_object_or_404(Product, id=p_id)
            serializer = ProductWriteSerializer(product, data = request.data, partial = True)
            serializer.is_valid(raise_exception=True)
            serializer.save( is_available = serializer.validated_data["stock"] > 0)

        except Exception as e:
            print(str(e))
            return Response({"error" : "Update Failed"}, status=status.HTTP_400_BAD_REQUEST)
        
        return Response({
            "message" : "Updated Successfully"
        } , status=status.HTTP_200_OK)
    
    def delete(self, request , p_id):
        product = get_object_or_404(Product, id=p_id)
        product.delete()
        return Response({
            "message" : "SuccessFully Deleted"
        }, status=status.HTTP_204_NO_CONTENT)
        


# For Send the order in the Dashboard
class OrderAPIView(APIView):
    permission_classes = [IsAuthenticated]
    # authentication_classes = []

    def get(self, request):

        orders = (
            Order.objects
            .select_related("customer")
            .prefetch_related("items__product")
            .order_by("created_at")
        )

        serializer = AdminOrderSerializer(
            orders,
            many=True
        )

        return Response(serializer.data)
    

    def patch(self, request, p_id):

        order = Order.objects.get(id=p_id)

        order.status = request.data.get("status")

        order.save()

        return Response({

            "message": "Status Updated"

        })
    
    
# For Customer to track the order
class TrackOrderAPIView(APIView):

    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):

        phone = request.data.get("phone")

        if not phone:

            return Response(
                {
                    "error": "Phone number is required"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        customer = Customer.objects.get(phone=phone)

        if not customer:

            return Response(
                {
                    "error": "Customer not found"
                },
                status=status.HTTP_404_NOT_FOUND
            )

        order = (
            Order.objects
            .select_related("customer")
            .prefetch_related("items__product")
            .filter(customer=customer)
            .order_by("-created_at")
        )

        if not order:

            return Response(
                {
                    "error": "No orders found"
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = TrackOrderSerializer(order , many= True)

        return Response(serializer.data)