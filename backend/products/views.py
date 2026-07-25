from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Product
from .models import Category

from .serializers import ProductSerializer
from .serializers import CategorySerializer

from core.pagination import StandardResultsPagination
from rest_framework.exceptions import ValidationError

class CategoryViewSet(viewsets.ModelViewSet):
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        company = self.request.user.companies.first()
        return Category.objects.filter(
            company=company,
            is_deleted=False
        )

    def perform_create(self, serializer):
        company = self.request.user.companies.first()

        if company is None:
            raise Exception("No company assigned")

        serializer.save(company=company)

class ProductViewSet(viewsets.ModelViewSet):

    serializer_class = ProductSerializer

    permission_classes = [IsAuthenticated]

    pagination_class = StandardResultsPagination

    search_fields = [

        "name",

        "sku",

        "barcode",

        "hsn_code"

    ]

    filterset_fields = [

        "category",

        "status",

        "unit"

    ]

    ordering_fields = [

        "name",

        "selling_price",

        "created_at"

    ]

    def get_queryset(self):

        company = self.request.user.companies.first()

        return Product.objects.filter(

            company=company,

            is_deleted=False

        )
    
    def perform_create(self, serializer):
        company = self.request.user.companies.first()

        if company is None:
            raise ValidationError("No company assigned to this user.")

        serializer.save(company=company)

        def perform_destroy(self, instance):

            instance.is_deleted=True

            instance.save()

