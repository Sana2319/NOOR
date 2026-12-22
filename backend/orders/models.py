from django.db import models
from products.models import ProductVariant


class Order(models.Model):
    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    address = models.TextField()
    total = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    status = models.CharField(max_length=30, default="Pending")
    created_at = models.DateTimeField(auto_now_add=True)
    payment_method = models.CharField(
    max_length=20, default="COD",
    choices=[("COD", "Cash on Delivery"), ("ONLINE", "Online Demo")]
    )
    payment_status = models.CharField(max_length=30, default="Pending")
    payment_id = models.CharField(max_length=100, blank=True)
    user = models.ForeignKey(
    "auth.User",
    on_delete=models.PROTECT,
    null=True,
    blank=True
    )

    def __str__(self):
        return f"Order #{self.id} - {self.name}"


class OrderItem(models.Model):
    order = models.ForeignKey(
        Order, on_delete=models.CASCADE, related_name="items"
    )
    variant = models.ForeignKey(
        ProductVariant, on_delete=models.PROTECT
    )
    quantity = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)