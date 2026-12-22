from django.urls import path
from .views import CreateOrderView, my_orders

urlpatterns = [
    path("orders/", CreateOrderView.as_view()),
    path("my-orders/", my_orders),
]