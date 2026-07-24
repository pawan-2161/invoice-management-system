from .models import Product

class ProductSelector:

    @staticmethod
    def get_company_products(company):

        return Product.objects.filter(

            company=company,

            is_deleted=False

        )