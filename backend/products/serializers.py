from rest_framework import serializers
from .models import (
    Category,
    Unit,
    Tax,
    Product,
    ProductImage,
)
from .validators import validate_price

class CategorySerializer(serializers.ModelSerializer):

    class Meta:

        model = Category

        fields = "__all__"

        read_only_fields = (
            "company",
        )

class ProductImageSerializer(serializers.ModelSerializer):

    class Meta:

        model = ProductImage

        fields = "__all__"

class ProductSerializer(serializers.ModelSerializer):

    images = ProductImageSerializer(
        many=True,
        read_only=True
    )

    category_name = serializers.CharField(
        source="category.name",
        read_only=True
    )

    unit_name = serializers.CharField(
        source="unit.short_name",
        read_only=True
    )

    tax_name = serializers.CharField(
        source="tax.name",
        read_only=True
    )
    
    selling_price = serializers.DecimalField(
    max_digits=10,
    decimal_places=2,
    validators=[validate_price]
    )

    class Meta:

        model = Product

        fields = "__all__"

        read_only_fields = (
            "company",
            "sku",
        )

class UnitSerializer(serializers.ModelSerializer):

    class Meta:

        model = Unit

        fields = "__all__"

        read_only_fields = (
            "company",
        )

class TaxSerializer(serializers.ModelSerializer):

    class Meta:

        model = Tax

        fields = "__all__"

        read_only_fields = (
            "company",
        )