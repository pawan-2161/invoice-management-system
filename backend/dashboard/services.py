from products.models import Product
from customers.models import Customer
from invoices.models import Invoice
from django.db import models


class DashboardService:

    @staticmethod
    def get_dashboard_data(company):

        total_products = Product.objects.filter(
            company=company,
            is_deleted=False
        ).count()

        total_customers = Customer.objects.filter(
            company=company,
            is_deleted=False
        ).count()

        total_invoices = Invoice.objects.filter(
            company=company,
            is_deleted=False
        ).count()

        total_revenue = (
            Invoice.objects.filter(
                company=company,
                status="paid",
                is_deleted=False,
            )
            .aggregate(total=models.Sum("grand_total"))
            .get("total")
            or 0
        )

        recent_invoices = Invoice.objects.filter(
            company=company,
            is_deleted=False,
        ).order_by("-created_at")[:5]

        low_stock_products = Product.objects.filter(
            company=company,
            stock__lte=5,
            is_deleted=False,
        )[:5]

        recent_customers = Customer.objects.filter(
            company=company,
            is_deleted=False,
        ).order_by("-created_at")[:5]

        return {
            "total_products": total_products,
            "total_customers": total_customers,
            "total_invoices": total_invoices,
            "total_revenue": total_revenue,
            "recent_invoices": recent_invoices,
            "low_stock_products": low_stock_products,
            "recent_customers": recent_customers,
        }