from django.urls import path, include
from django.contrib import admin
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path("admin/", admin.site.urls),

    path(

        "api/v1/accounts/",

        include("accounts.urls")

    ),

    path(

        "api/v1/companies/",

        include("companies.urls")

    ),

    path(

        "api/v1/customers/",

        include("customers.urls")

    ),

    path(
        "api/v1/",
        include("products.urls"),
    ),
    # path(
    #     "dashboard/",
    #     include("dashboard.urls"),
    # ),

    path("api/v1/invoices/", include("invoices.urls")),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )