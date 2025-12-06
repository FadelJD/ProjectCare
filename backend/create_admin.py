#!/usr/bin/env python
"""
Script to create a Django superuser for local testing.
Run this after migrations: python create_admin.py
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'projectcare.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()

# Create admin user if it doesn't exist
username = 'admin'
email = 'admin@projectcare.com'
password = 'admin123'

if not User.objects.filter(username=username).exists():
    User.objects.create_superuser(username=username, email=email, password=password)
    print(f'✓ Superuser created successfully!')
    print(f'  Username: {username}')
    print(f'  Password: {password}')
    print(f'  Email: {email}')
else:
    print(f'✗ User "{username}" already exists.')

