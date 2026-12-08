from rest_framework.response import Response
from django.contrib.auth import get_user_model
from rest_framework_simplejwt.tokens import AccessToken
from rest_framework_simplejwt.exceptions import TokenError

User = get_user_model()

class JWTMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):

        public_paths = [
            "/api/user/get/",
            "/api/user/post/"
        ]

        if request.path.startswith(tuple(public_paths)):
            return self.get_response(request)
        
        authorization = request.headers.get("Authorization")

        if not authorization:
            return Response(
                {"message": "Token required"},
                status=401
            )

        try:
            token_type, token = authorization.split()

            if token_type.lower() != "bearer":
                raise ValueError()

            access_token = AccessToken(token)

            user_id = access_token["user_id"]

            user = User.objects.filter(
                id=user_id,
                is_active=True
            ).first()

            if user is None:
                return Response(
                    {"message": "User not found"},
                    status=401
                )

            request.jwt_user = user

        except (TokenError, ValueError, KeyError):
            return Response(
                {"message": "Invalid token"},
                status=401
            )

        return self.get_response(request)