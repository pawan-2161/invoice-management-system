from django.db import models
from companies.models import Company
from core.models import BaseModel


class Category(BaseModel):

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name="categories"
    )

    name = models.CharField(
        max_length=100
    )

    description = models.TextField(
        blank=True
    )

    is_active = models.BooleanField(
        default=True
    )

    class Meta:

        ordering = ["name"]

        unique_together = (
            "company",
            "name",
        )

    def __str__(self):

        return self.name

class Unit(BaseModel):

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name="units"
    )

    name = models.CharField(
        max_length=50
    )

    short_name = models.CharField(
        max_length=20
    )

    description = models.TextField(
        blank=True
    )

    is_active = models.BooleanField(
        default=True
    )

    class Meta:

        ordering = ["name"]

        unique_together = (
            "company",
            "name",
        )

    def __str__(self):

        return self.short_name

class Tax(BaseModel):

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name="taxes"
    )

    name = models.CharField(
        max_length=50
    )

    percentage = models.DecimalField(
        max_digits=5,
        decimal_places=2
    )

    description = models.TextField(
        blank=True
    )

    is_active = models.BooleanField(
        default=True
    )

    class Meta:

        ordering = ["percentage"]

        unique_together = (
            "company",
            "name",
        )

    def __str__(self):

        return f"{self.name} ({self.percentage}%)"

class Product(BaseModel):

    STATUS = (

        ("active","Active"),

        ("inactive","Inactive"),
    )

    company = models.ForeignKey(

        Company,

        on_delete=models.CASCADE,

        related_name="products"
    )

    category = models.ForeignKey(

        Category,

        on_delete=models.SET_NULL,

        null=True,

        related_name="products"
    )

    unit = models.ForeignKey(
    Unit,
    on_delete=models.SET_NULL,
    null=True,
    blank=True,
    related_name="products"
    )

    tax = models.ForeignKey(
    Tax,
    on_delete=models.SET_NULL,
    null=True,
    blank=True,
    related_name="products"
    )

    sku = models.CharField(

        max_length=30,

        unique=True,

        editable=False
    )

    barcode = models.CharField(

        max_length=100,

        blank=True
    )

    name = models.CharField(

        max_length=200
    )

    description = models.TextField(

        blank=True
    )

    purchase_price = models.DecimalField(

        max_digits=10,

        decimal_places=2,

        default=0
    )

    selling_price = models.DecimalField(

        max_digits=10,

        decimal_places=2
    )

    stock = models.PositiveIntegerField(

        default=0
    )

    minimum_stock = models.PositiveIntegerField(

        default=0
    )

    image = models.ImageField(

        upload_to="products/",

        blank=True,

        null=True
    )

    status = models.CharField(

        max_length=20,

        choices=STATUS,

        default="active"
    )

    class Meta:

        ordering = [

            "name"
        ]

    def save(self, *args, **kwargs):
        if not self.sku:
            from .services import ProductService
            self.sku = ProductService.generate_sku()

        super().save(*args, **kwargs)

    def __str__(self):

         return self.name

class ProductImage(BaseModel):

    product = models.ForeignKey(

        Product,

        on_delete=models.CASCADE,

        related_name="images"
    )

    image = models.ImageField(

        upload_to="products/"
    )

    def __str__(self):

        return self.product.name