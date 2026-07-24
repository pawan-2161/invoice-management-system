from django.urls import path
from .views import RegisterView, ProfileView, ChangePasswordView, LogoutView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from .views import LoginView

urlpatterns = [


    path(
        "register/",
        RegisterView.as_view(),
    ),

    path(
        "refresh/",
        TokenRefreshView.as_view(),
    ),

    path(
        "profile/",
        ProfileView.as_view(),
    ),

    path(
        "change-password/",
        ChangePasswordView.as_view(),
    ),

    path(
        "logout/",
        LogoutView.as_view(),
    ),
    path(
        "login/",
        LoginView.as_view(),
        name="login",
    ),
]