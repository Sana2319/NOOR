from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import IntegrityError
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.authtoken.models import Token


@api_view(["POST"])
def register(request):
    try:
        user = User(
            username=request.data["username"],
            email=request.data["email"]
        )
        user.full_clean(exclude=["password"])
        validate_password(request.data["password"], user)
        user.set_password(request.data["password"])
        user.save()

        token = Token.objects.create(user=user)
        return Response({
            "token": token.key,
            "username": user.username
        }, status=201)

    except (ValidationError, IntegrityError, KeyError) as e:
        return Response({"error": str(e)}, status=400)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def logout(request):
    Token.objects.filter(user=request.user).delete()
    return Response({"message": "Logged out"})