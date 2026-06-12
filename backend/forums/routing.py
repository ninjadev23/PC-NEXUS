from django.urls import re_path
from . import consumers

websocket_urlpatterns = [
    re_path(r'ws/forums/(?P<forum_id>\w+)/$', consumers.ForumConsumer.as_asgi()),
]
