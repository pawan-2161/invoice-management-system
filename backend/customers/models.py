from django.db import models
from companies.models import Company
from core.models import BaseModel

class Customer(BaseModel):

    STATUS_CHOICES = (
        ("active", "Active"),
        ("inactive", "Inactive"),
    )
    
    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name="customers"
    )

    customer_code = models.CharField(
        max_length=20,
        unique=True,
        editable=False
    )

    name = models.CharField(max_length=150)

    company_name = models.CharField(
        max_length=150,
        blank=True
    )

    email = models.EmailField(blank=True)

    phone = models.CharField(
        max_length=20,
        blank=True
    )

    gst_number = models.CharField(
        max_length=30,
        blank=True
    )

    billing_address = models.TextField()

    shipping_address = models.TextField(
        blank=True
    )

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

    notes = models.TextField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="active"
    )



    def save(self, *args, **kwargs):

        if not self.customer_code:
            last = Customer.objects.count() + 1
            self.customer_code = f"CUST-{last:05d}"

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name