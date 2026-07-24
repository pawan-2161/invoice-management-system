from django.db import models
from django.conf import settings
from core.models import BaseModel


class Company(BaseModel):

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="companies"
    )

    name = models.CharField(max_length=150)

    email = models.EmailField(blank=True)

    phone = models.CharField(
        max_length=20,
        blank=True
    )

    address = models.TextField(blank=True)

    city = models.CharField(
        max_length=100,
        blank=True
    )

    state = models.CharField(
        max_length=100,
        blank=True
    )

    country = models.CharField(
        max_length=100,
        default="India"
    )

    postal_code = models.CharField(
        max_length=20,
        blank=True
    )

    gst_number = models.CharField(
        max_length=30,
        blank=True
    )

    website = models.URLField(blank=True)

    logo = models.ImageField(
        upload_to="company_logos/",
        blank=True,
        null=True
    )

    invoice_prefix = models.CharField(
        max_length=10,
        default="INV"
    )

    invoice_start_number = models.PositiveIntegerField(
        default=1001
    )

    currency = models.CharField(
        max_length=10,
        default="INR"
    )

    bank_name = models.CharField(
        max_length=150,
        blank=True
    )

    account_name = models.CharField(
        max_length=150,
        blank=True
    )

    account_number = models.CharField(
        max_length=50,
        blank=True
    )

    ifsc_code = models.CharField(
        max_length=20,
        blank=True
    )

    upi_id = models.CharField(
        max_length=100,
        blank=True
    )
    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name
    