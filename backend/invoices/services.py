from datetime import datetime
from .models import Invoice
from decimal import Decimal

class InvoiceNumberGenerator:

    @staticmethod
    def generate():

        year = datetime.now().year

        prefix = f"INV-{year}-"

        last_invoice = (
            Invoice.objects
            .filter(invoice_number__startswith=prefix)
            .order_by("-id")
            .first()
        )

        if last_invoice:

            last_number = int(
                last_invoice.invoice_number.split("-")[-1]
            )

            new_number = last_number + 1

        else:

            new_number = 1

        return f"{prefix}{new_number:04d}"

class InvoiceCalculationService:

    GST_PERCENT = Decimal("18")

    @staticmethod
    def calculate(items, discount):

        subtotal = Decimal("0")

        tax = Decimal("0")

        invoice_items = []

        for item in items:

            product = item["product"]

            quantity = item["quantity"]

            price = product.selling_price

            line_total = price * quantity

            line_tax = (
                line_total
                * InvoiceCalculationService.GST_PERCENT
                / 100
            )

            subtotal += line_total

            tax += line_tax

            invoice_items.append({

                "product": product,

                "quantity": quantity,

                "price": price,

                "tax": line_tax,

                "total": line_total + line_tax,

            })

        grand_total = subtotal + tax - discount

        return {

            "subtotal": subtotal,

            "tax": tax,

            "grand_total": grand_total,

            "items": invoice_items,

        }