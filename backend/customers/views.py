from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Customer
from .serializers import CustomerSerializer


class CustomerViewSet(viewsets.ModelViewSet):

    serializer_class = CustomerSerializer

    permission_classes = [IsAuthenticated]

    search_fields = [

        "name",

        "customer_code",

        "phone",

        "email",

        "company_name",

    ]

    filterset_fields = [

        "status",

        "city",

        "state",

    ]

    ordering_fields = [

        "name",

        "created_at",

    ]

    def get_queryset(self):

        company = self.request.user.companies.first()

        return Customer.objects.filter(

            company=company,

            is_deleted=False

        )

    def perform_create(self, serializer):

        company = self.request.user.companies.first()

        serializer.save(company=company)

def perform_destroy(self, instance):

    instance.is_deleted = True

    instance.save()
        
        