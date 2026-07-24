from rest_framework import serializers

from invoices.models import Invoice
from customers.models import Customer
from products.models import Product


class InvoiceMiniSerializer(serializers.ModelSerializer):

    class Meta:

        model = Invoice

        fields = [
            "id",
            "invoice_number",
            "grand_total",
            "status",
        ]


class CustomerMiniSerializer(serializers.ModelSerializer):

    class Meta:

        model = Customer

        fields = [
            "id",
            "name",
        ]


class ProductMiniSerializer(serializers.ModelSerializer):

    class Meta:

        model = Product

        fields = [
            "id",
            "name",
            "stock",
        ]