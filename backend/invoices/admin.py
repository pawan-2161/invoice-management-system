from django.contrib import admin
from .models import Invoice, InvoiceItem


@admin.register(Invoice)
class InvoiceAdmin(admin.ModelAdmin):
    list_display = (
        "invoice_number",
        "customer",
        "grand_total",
        "payment_status",
        "invoice_date",
    )
    search_fields = ("invoice_number", "customer__name")
    list_filter = ("payment_status", "invoice_date")


@admin.register(InvoiceItem)
class InvoiceItemAdmin(admin.ModelAdmin):
    list_display = (
        "invoice",
        "product",
        "quantity",
        "price",
        "total",
    )