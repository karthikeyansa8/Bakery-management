from django.urls import path
from .views import AdminLoginview, DashboardAPIView, Loginview, LogoutView, CustomerProductAPIView, CustomerOrderAPIView, OrderAPIView, ProductAPI, RegisterView, TokenRefreshCookieView, TrackOrderAPIView

urlpatterns = [

    path("products/",CustomerProductAPIView.as_view(),name="products"),
    path("orders/",CustomerOrderAPIView.as_view(),name="orders"),
    path('register/',RegisterView.as_view(),name = 'register'),
    path('login/',Loginview.as_view(),name='login'),
    path('adminlog/',AdminLoginview.as_view(),name='Adminlogin'),
    path('logout/',LogoutView.as_view(),name='logout'),
    path('refresh/',TokenRefreshCookieView.as_view(),name='refresh'),
    
    path('dashboard/',DashboardAPIView.as_view(),name='dashboard'),
    
    # Admin Product Management
    path('admin-product/',ProductAPI.as_view(),name='adminproduct'),
    path('admin-product/<int:p_id>/',ProductAPI.as_view(),name='update_and_delete_adminproduct'),
    
    # Order Management
    path('admin-order/',OrderAPIView.as_view(),name='adminorder'),
    path('admin-order/<int:p_id>/',OrderAPIView.as_view(),name='admin_order_update'),

    # track order
     path("track-order/",TrackOrderAPIView.as_view(), name = 'trackorder'),
]