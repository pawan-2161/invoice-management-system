from django.contrib import admin
from .models import Customer


@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):

    list_display = (
        "customer_code",
        "name",
        "company",
        "phone",
        "status",
    )

    search_fields = (
        "name",
        "customer_code",
        "phone",
    )

    list_filter = (
        "status",
    )