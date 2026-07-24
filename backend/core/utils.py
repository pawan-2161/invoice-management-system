import random
import string


def generate_invoice_number():

    prefix = "INV"

    number = random.randint(
        100000,
        999999
    )

    return f"{prefix}-{number}"