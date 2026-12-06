from django.db import models
from uuid import uuid4

# Create your models here.
class Book(models.Model):
    id = models.UUIDField(
        primary_key=True,
        editable=False,
        default=uuid4
    )
    image = models.URLField()
    author = models.CharField(default="Author")
    name = models.CharField()
    description = models.CharField()
    isAvailable = models.BooleanField()
    price = models.IntegerField()
    value = models.TextField()
    category = models.CharField(default="not writed")