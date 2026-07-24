from django.urls import path

from .views import (
    InvoiceCreateAPIView,
    InvoiceListAPIView,
    InvoiceDetailAPIView,
    InvoiceUpdateAPIView,
    InvoiceDeleteAPIView,
    InvoiceRestoreAPIView,
    InvoicePDFAPIView,
)

urlpatterns = [

    path("", InvoiceListAPIView.as_view()),

    path("create/", InvoiceCreateAPIView.as_view()),

    path("<int:pk>/", InvoiceDetailAPIView.as_view()),

    path("<int:pk>/update/", InvoiceUpdateAPIView.as_view()),

    path("<int:pk>/delete/", InvoiceDeleteAPIView.as_view()),

    path("<int:pk>/restore/", InvoiceRestoreAPIView.as_view()),
    
    path("<int:pk>/pdf/",InvoicePDFAPIView.as_view(),name="invoice-pdf",),

]