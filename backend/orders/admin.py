from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ("variant", "quantity", "price")
    can_delete = False

    def has_add_permission(self, request, obj=None):
        return False


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
    "id", "name", "total", "status",
    "payment_method", "payment_status", "created_at"
)
    list_filter = ("status",)
    search_fields = ("name", "email", "phone")
    readonly_fields = ("total", "created_at")
    inlines = [OrderItemInline]