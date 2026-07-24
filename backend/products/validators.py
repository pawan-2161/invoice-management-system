from rest_framework import serializers

def validate_price(price):

    if price <= 0:

        raise serializers.ValidationError(

            "Selling price must be greater than zero."

        )

    return price