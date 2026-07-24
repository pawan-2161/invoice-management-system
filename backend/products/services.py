from .models import Product


class ProductService:

    @staticmethod
    def generate_sku():

        count = Product.objects.count() + 1

        return f"SKU-{count:05d}"