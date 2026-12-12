from django.http import JsonResponse
from django.contrib.auth import get_user_model
from rest_framework_simplejwt.tokens import AccessToken
from rest_framework_simplejwt.exceptions import TokenError

User = get_user_model()


class JWTMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):

        # Пропускаем Django Admin
        if request.path.startswith("/admin/") or request.path.startswith("/admin"):
            return self.get_response(request)

        public_paths = [
            "/api/user/get/",
            "/api/user/post/",
            "/api/get/"
        ]

        # Пропускаем публичные маршруты
        if request.path.startswith(tuple(public_paths)):
            return self.get_response(request)

        # Получаем Authorization
        authorization = request.headers.get("Authorization")

        if not authorization:
            return JsonResponse(
                {"message": "Token required"},
                status=401
            )

        try:
            # Разделяем Bearer и сам токен
            parts = authorization.split()

            if len(parts) != 2:
                raise ValueError("Invalid authorization format")

            token_type, token = parts

            if token_type.lower() != "bearer":
                raise ValueError("Invalid token type")

            # Проверяем JWT
            access_token = AccessToken(token)

            # Получаем ID пользователя
            user_id = access_token["user_id"]

            # Ищем активного пользователя
            user = User.objects.filter(
                id=user_id,
                is_active=True
            ).first()

            if user is None:
                return JsonResponse(
                    {"message": "User not found"},
                    status=401
                )

            # Сохраняем пользователя в request
            request.jwt_user = user

        except (TokenError, ValueError, KeyError):
            return JsonResponse(
                {"message": "Invalid token"},
                status=401
            )

        # Передаём запрос дальше
        return self.get_response(request)