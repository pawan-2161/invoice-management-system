from rest_framework import serializers
from products.models import Product
from customers.models import Customer
from .models import Invoice, InvoiceItem

class InvoiceItemCreateSerializer(serializers.Serializer):
    product = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.filter(is_deleted=False)
    )
    quantity = serializers.IntegerField(min_value=1)

class InvoiceCreateSerializer(serializers.Serializer):

    customer = serializers.PrimaryKeyRelatedField(
        queryset=Customer.objects.filter(is_deleted=False)
    )

    invoice_date = serializers.DateField()

    due_date = serializers.DateField()

    discount = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    notes = serializers.CharField(
        required=False,
        allow_blank=True
    )

    items = InvoiceItemCreateSerializer(many=True)

class InvoiceItemResponseSerializer(serializers.ModelSerializer):

    product_name = serializers.CharField(source="product.name", read_only=True)

    class Meta:
        model = InvoiceItem
        fields = [
            "id",
            "product",
            "product_name",
            "quantity",
            "price",
            "tax",
            "total",
        ]

class InvoiceResponseSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(
        source="customer.name",
        read_only=True
    )

    items = InvoiceItemResponseSerializer(
        many=True,
        read_only=True
    )

    class Meta:

        model = Invoice

        fields = "__all__"