from django.urls import path
from .views import BookView, userView, profile

urlpatterns = [
    # Books management
    path('get/', BookView.as_view()),
    path('get/<str:id>', BookView.as_view()),
    path('post/', BookView.as_view()),
    path('patch/<str:id>', BookView.as_view()),
    path('delete/<str:id>', BookView.as_view()),

    # Users management
    path('user/get/', userView.as_view()),
    path('user/get/<str:username>/<str:password>/', userView.as_view()),
    path('user/post/', userView.as_view()),
    path('user/patch/<int:id>', userView.as_view()),
    path('user/delete/<int:id>', userView.as_view()),
    path('user/profile/', profile)
]