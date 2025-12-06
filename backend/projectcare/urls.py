"""
URL configuration for projectcare project.
"""
from django.contrib import admin
from django.urls import path, include

# Customize admin site
admin.site.site_header = 'Customer Administration'
admin.site.site_title = 'Customer Admin'
admin.site.index_title = 'Customer Management'

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
]

