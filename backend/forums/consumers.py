import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from .models import Comment, Forum
from users.models import User

class ForumConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.forum_id = self.scope['url_route']['kwargs']['forum_id']
        self.room_group_name = f'chat_{self.forum_id}'

        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )

    async def receive(self, text_data):
        text_data_json = json.loads(text_data)
        message = text_data_json.get('message')
        user_id = text_data_json.get('user_id')

        comment = await self.save_message(user_id, self.forum_id, message)

        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'chat_message',
                'message': message,
                'user': comment.author.username,
                'avatar': comment.author.avatar.url if comment.author.avatar else None,
                'created_at': comment.created_at.isoformat(),
                'id': comment.id
            }
        )

    async def chat_message(self, event):
        await self.send(text_data=json.dumps({
            'message': event['message'],
            'user': event['user'],
            'avatar': event['avatar'],
            'created_at': event['created_at'],
            'id': event['id']
        }))

    @database_sync_to_async
    def save_message(self, user_id, forum_id, message):
        user = User.objects.get(id=user_id)
        forum = Forum.objects.get(id=forum_id)
        return Comment.objects.create(author=user, forum=forum, content=message)
