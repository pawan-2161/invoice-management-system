from django.db import models
from django.conf import settings

from companies.models import Company
from customers.models import Customer
from products.models import Product

class Invoice(models.Model):

    PAYMENT_STATUS = [
        ("pending", "Pending"),
        ("paid", "Paid"),
        ("partial", "Partial"),
    ]

    invoice_number = models.CharField(
        max_length=30,
        unique=True,
    )

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name="invoices",
    )

    customer = models.ForeignKey(
        Customer,
        on_delete=models.CASCADE,
        related_name="invoices",
    )

    invoice_date = models.DateField()

    due_date = models.DateField()

    subtotal = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )

    discount = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )

    tax = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )

    grand_total = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )

    payment_status = models.CharField(
        max_length=20,
        choices=PAYMENT_STATUS,
        default="pending",
    )

    notes = models.TextField(
        blank=True,
        null=True,
    )

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
    )

    is_deleted = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.invoice_number

class InvoiceItem(models.Model):

    invoice = models.ForeignKey(
        Invoice,
        on_delete=models.CASCADE,
        related_name="items",
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
    )

    quantity = models.PositiveIntegerField(default=1)

    price = models.DecimalField(
        max_digits=12,
        decimal_places=2,
    )

    tax = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )

    total = models.DecimalField(
        max_digits=12,
        decimal_places=2,
    )

    def __str__(self):
        return f"{self.invoice.invoice_number} - {self.product.name}"

    INVOICE_STATUS = [
    ("draft", "Draft"),
    ("sent", "Sent"),
    ("paid", "Paid"),
    ("cancelled", "Cancelled"),
]
    status = models.CharField(
    max_length=20,
    choices=INVOICE_STATUS,
    default="draft",
)
    currency = models.CharField(
    max_length=10,
    default="INR",
)
    customer_gstin = models.CharField(
    max_length=20,
    blank=True,
)
    company_name = models.CharField(
    max_length=255
)

company_address = models.TextField()

company_gstin = models.CharField(
    max_length=20
)

customer_name = models.CharField(
    max_length=255
)

customer_address = models.TextField()

customer_phone = models.CharField(
    max_length=20,
    blank=True
)
terms = models.TextField(
    blank=True
)
internal_notes = models.TextField(
    blank=True
)

from django.utils import timezone

@property
def is_overdue(self):
    return (
        self.payment_status != "paid"
        and self.due_date < timezone.now().date()
    )

@property
def payment_badge(self):

    if self.payment_status == "paid":
        return "success"

    if self.is_overdue:
        return "danger"

    return "warning"