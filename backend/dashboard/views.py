from django.shortcuts import render

# Create your views here.
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .services import DashboardService
from .serializers import (
    InvoiceMiniSerializer,
    CustomerMiniSerializer,
    ProductMiniSerializer,
)


class DashboardAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        company = request.user.companies.first()

        data = DashboardService.get_dashboard_data(company)

        return Response({

            "totalRevenue": data["total_revenue"],

            "totalInvoices": data["total_invoices"],

            "totalCustomers": data["total_customers"],

            "totalProducts": data["total_products"],

            "recentInvoices": InvoiceMiniSerializer(
                data["recent_invoices"],
                many=True,
            ).data,

            "recentCustomers": CustomerMiniSerializer(
                data["recent_customers"],
                many=True,
            ).data,

            "lowStockProducts": ProductMiniSerializer(
                data["low_stock_products"],
                many=True,
            ).data,
        })