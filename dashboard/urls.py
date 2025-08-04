from django.urls import path
from .views import DashboardView
from .views import index

urlpatterns = [
    path('', index, name='dashboard'),
]