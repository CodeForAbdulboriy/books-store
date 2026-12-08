from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.decorators import api_view

from .models import Book
from .serializers import BookSerializer

from django.contrib.auth.models import User
from .serializers import userSerializer

from rest_framework_simplejwt.tokens import RefreshToken

# User view
class userView(APIView):
    def get(self, request, username=None, password=None):
        if username is None and password is None:
            data = User.objects.all()

            serializer = userSerializer(data, many=True)

            return Response(serializer.data, status=200)

        if username is not None and password is not None:
            try:
                user = User.objects.get(username=username)

                if not user.check_password(password):
                    return Response("Неправильный пароль", status=404)

                token = RefreshToken.for_user(user)

                return Response({
                    "token": str(token.access_token)                    
                }, status=200)
            
            except User.DoesNotExist:
                return Response("Данного пользователя не существует", status=404)

    def post(self, request):
        data = request.data

        if not data:
            return Response("Данные не вписаны", status=404)

        User.objects.create_user(
            username=data["username"],
            password=data["password"]
        )

        return Response("Пользователь успешно добавлен", status=200)

    def patch(self, request, id):
        data = User.objects.filter(id=id)

        if not data.exists():
            return Response("Пользователь не сущесвует", status=400)

        newData = request.data

        allowedFields = [
            "username",
            "password"
        ]

        updatedData = {
            field: newData[field]
            for field in allowedFields
            if field in newData
        }

        if not updatedData:
            return Response("Нет данных для обновления", status=400)

        data.update(**updatedData)

        updatedUser = User.objects.get(id=id)

        serializer = userSerializer(updatedUser)

        return Response(serializer.data, status=201)

    def delete(self, request, id):
        data = User.objects.filter(id=id)

        if not data.exists():
            return Response("Пользователь не сущесвует", status=400)

        data.delete()

        return Response("Пользователь успешно удален", status=200)

# Get profile user
@api_view(["GET"])
def profile(request):
    if not hasattr(request, "jwt_user"):
        return Response(
            {"message": "Вы не авторизованы"},
            status=401
        )

    user = request.jwt_user

    return Response({
        "id": user.id,
        "username": user.username
    })    

# Book view
class BookView(APIView):
    def get(self, request, id=None):
        if id is None:
            data = Book.objects.all()

            serializer = BookSerializer(data, many=True)

            return Response(serializer.data, status=200)
        else:
            data = Book.objects.get(id=id)

            serializer = BookSerializer(data)

            return Response(serializer.data, status=200)

    def post(self, request):
        data = request.data

        if not data["image"]:
            return Response("Добавьте изображение", status=404)
        elif not data["name"]:
            return Response("Добавьте название", status=404)
        elif not data["description"]:
            return Response("Добавьте описание", status=404)
        if "isAvailable" not in data:
            return Response("Добавьте наличие", status=404)
        elif not data["price"]:
            return Response("Добавьте цену", status=404)
        elif not data["value"]:
            return Response("Добавьте содержимое", status=404)

        Book.objects.create(
            image=data["image"],
            name=data["name"],
            description=data["description"],
            isAvailable=data["isAvailable"],
            price=data["price"],
            value=data["value"]
        )

        return Response("Книга успешно добавлена", status=200)

    def patch(self, request, id):
        data = Book.objects.filter(id=id)

        newData = request.data

        if not data.exists():
            return Response("Такой книги не существует!", status=404)

        allowedFields = [
            "image", "name", "description",
            "isAvailable", "price", "value"
        ]

        updatedData = {
            field: newData[field]
            for field in allowedFields
            if field in newData
        }

        if not updatedData:
            return Response("Нет данных для обновления", status=400)

        data.update(**updatedData)

        updatedBook = Book.objects.get(id=id)

        serializer = BookSerializer(updatedBook)

        return Response(serializer.data, status=200)

    def delete(self, request, id):
        data = Book.objects.filter(id=id)

        if not data.exists():
            return Response("Такой книги не существует!", status=404)

        data.delete()

        return Response("Книга была успешна удалена", status=200)