from django.db import transaction

from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .serializers import InvoiceResponseSerializer
from django.shortcuts import get_object_or_404
from django.http import HttpResponse
from .pdf import InvoicePDFGenerator

from .serializers import InvoiceCreateSerializer
from .models import Invoice, InvoiceItem
from .services import (
    InvoiceNumberGenerator,
    InvoiceCalculationService,
)

class InvoiceCreateAPIView(APIView):

    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):

        serializer = InvoiceCreateSerializer(data=request.data)

        serializer.is_valid(raise_exception=True)

        validated = serializer.validated_data

        calculation = InvoiceCalculationService.calculate(
            validated["items"],
            validated["discount"]
        )

        invoice = Invoice.objects.create(

            invoice_number=InvoiceNumberGenerator.generate(),

            company=request.user.company,

            customer=validated["customer"],

            invoice_date=validated["invoice_date"],

            due_date=validated["due_date"],

            subtotal=calculation["subtotal"],

            discount=validated["discount"],

            tax=calculation["tax"],

            grand_total=calculation["grand_total"],

            notes=validated.get("notes", ""),

            created_by=request.user,
        )

        for item in calculation["items"]:

            InvoiceItem.objects.create(

                invoice=invoice,

                product=item["product"],

                quantity=item["quantity"],

                price=item["price"],

                tax=item["tax"],

                total=item["total"],
            )

        return Response(
            {
                "message": "Invoice Created Successfully",
                "invoice_number": invoice.invoice_number,
                "invoice_id": invoice.id,
            },
            status=status.HTTP_201_CREATED,
        )
class InvoiceListAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        search = request.GET.get("search")

        invoices = Invoice.objects.filter(
                    is_deleted=False
                )
        if search:
                    invoices = invoices.filter(

                        invoice_number__icontains=search

                    ).order_by("-created_at")

        customer = request.GET.get("customer")
        if customer:
            invoices = invoices.filter(
                    customer_id=customer
            )

        status_filter = request.GET.get("status")
        if status_filter:
            invoices = invoices.filter(
                payment_status=status_filter
            )

            start = request.GET.get("start")
            end = request.GET.get("end")
            if start and end:
                invoices = invoices.filter(
                    invoice_date__range=[start, end]
                )

            ordering = request.GET.get("ordering")
            if ordering:
                invoices = invoices.order_by(ordering)
            else:
                invoices = invoices.order_by("-created_at")

        

        serializer = InvoiceResponseSerializer(
            invoices,
            many=True
        )

        return Response(serializer.data)

class InvoiceDetailAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        invoice = Invoice.objects.get(
            id=pk,
            is_deleted=False
        )

        serializer = InvoiceResponseSerializer(invoice)

        return Response(serializer.data)

class InvoiceUpdateAPIView(APIView):

    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def put(self, request, pk):

        invoice = get_object_or_404(
            Invoice,
            pk=pk,
            is_deleted=False
        )

        serializer = InvoiceCreateSerializer(
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        data = serializer.validated_data

        invoice.customer = data["customer"]
        invoice.invoice_date = data["invoice_date"]
        invoice.due_date = data["due_date"]
        invoice.discount = data["discount"]
        invoice.notes = data.get("notes", "")

        calculation = InvoiceCalculationService.calculate(
            data["items"],
            data["discount"]
        )

        invoice.subtotal = calculation["subtotal"]
        invoice.tax = calculation["tax"]
        invoice.grand_total = calculation["grand_total"]

        invoice.save()

        invoice.items.all().delete()

        for item in calculation["items"]:

            InvoiceItem.objects.create(

                invoice=invoice,

                product=item["product"],

                quantity=item["quantity"],

                price=item["price"],

                tax=item["tax"],

                total=item["total"]

            )

        return Response({

            "message": "Invoice Updated Successfully"

        })

class InvoiceDeleteAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        invoice = get_object_or_404(

            Invoice,

            pk=pk,

            is_deleted=False

        )

        invoice.is_deleted = True

        invoice.save()

        return Response({

            "message": "Invoice Deleted Successfully"

        })

class InvoiceRestoreAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):

        invoice = get_object_or_404(

            Invoice,

            pk=pk,

            is_deleted=True

        )

        invoice.is_deleted = False

        invoice.save()

        return Response({

            "message": "Invoice Restored"

        })

class InvoicePDFAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        invoice = get_object_or_404(
            Invoice,
            pk=pk,
            is_deleted=False,
        )

        pdf = InvoicePDFGenerator.generate(invoice)

        response = HttpResponse(
            pdf,
            content_type="application/pdf",
        )

        response[
            "Content-Disposition"
        ] = (
            f'attachment; filename="{invoice.invoice_number}.pdf"'
        )

        return response

    