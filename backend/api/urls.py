from django.urls import path
from . import views

urlpatterns = [
    path('health/', views.health_check, name='health_check'),
    path('sample/', views.sample_data, name='sample_data'),
]

