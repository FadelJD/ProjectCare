from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status


@api_view(['GET'])
def health_check(request):
    """Health check endpoint"""
    return Response({
        'status': 'ok',
        'message': 'Backend is running'
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
def sample_data(request):
    """Sample data endpoint"""
    return Response({
        'data': [
            {'id': 1, 'name': 'Sample Item 1', 'description': 'This is a sample item'},
            {'id': 2, 'name': 'Sample Item 2', 'description': 'Another sample item'},
            {'id': 3, 'name': 'Sample Item 3', 'description': 'Yet another sample item'},
        ]
    }, status=status.HTTP_200_OK)

