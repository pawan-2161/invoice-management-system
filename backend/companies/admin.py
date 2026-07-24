from django.contrib import admin
from .models import Company


@admin.register(Company)
class CompanyAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "email",
        "phone",
        "gst_number",
        "currency",
    )

    search_fields = (
        "name",
        "email",
        "gst_number",
    )

    list_filter = (
        "currency",
        "country",
    )