from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import MangaViewSet
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from .views import RegisterView, ProfileView

router = DefaultRouter()
router.register(r'manga', MangaViewSet, basename='manga')

urlpatterns = [
    path('api/', include(router.urls)),
    # Auth endpoints
    path('api/auth/register/', RegisterView.as_view(), name='register'),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/profile/', ProfileView.as_view(), name='profile'),
]
