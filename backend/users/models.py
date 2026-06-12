from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    avatar = models.ImageField(upload_to='avatars/', null=True, blank=True)
    description = models.TextField(max_length=500, blank=True)
    badges = models.JSONField(default=list, blank=True)

    def __str__(self):
        return self.username
