import uuid
from rest_framework import serializers
from django.db import transaction
from products.models import ProductVariant
from .models import Order, OrderItem


class OrderItemSerializer(serializers.Serializer):
    variant = serializers.IntegerField(min_value=1)
    quantity = serializers.IntegerField(min_value=1)


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, allow_empty=False)

    class Meta:
        model = Order
        fields = [
            "id", "name", "email", "phone", "address",
            "total", "status", "items", "created_at", "payment_method", "payment_status", "payment_id"
        ]
        read_only_fields = ["id", "total", "status", "created_at", "payment_status", "payment_id"]

    @transaction.atomic
    def create(self, validated_data):
        items = validated_data.pop("items")
        order = Order.objects.create(**validated_data)
        if order.payment_method == "ONLINE":
            order.payment_status = "Demo Paid"
            order.payment_id = "DEMO_" + uuid.uuid4().hex[:16]
            order.save()
        total = 0

        for item in sorted(items, key=lambda i: i["variant"]):
            variant = ProductVariant.objects.select_for_update().filter(
                id=item["variant"],
                product__is_active=True
            ).first()

            quantity = item["quantity"]

            if not variant or variant.stock < quantity:
                raise serializers.ValidationError(
                    "Product unavailable or insufficient stock."
                )

            price = variant.product.price

            OrderItem.objects.create(
                order=order,
                variant=variant,
                quantity=quantity,
                price=price
            )

            variant.stock -= quantity
            variant.save(update_fields=["stock"])

            total += price * quantity

        order.total = total
        order.save(update_fields=["total"])
        return order

    def to_representation(self, instance):
        return {
            "id": instance.id,
            "total": str(instance.total),
            "status": instance.status
        }