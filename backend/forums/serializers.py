from rest_framework import serializers
from .models import Forum, Comment, Tag
from users.serializers import UserProfileSerializer

class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = '__all__'

class CommentSerializer(serializers.ModelSerializer):
    author = UserProfileSerializer(read_only=True)

    class Meta:
        model = Comment
        fields = ('id', 'forum', 'author', 'content', 'created_at')

class ForumSerializer(serializers.ModelSerializer):
    author = UserProfileSerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    tag_ids = serializers.PrimaryKeyRelatedField(
        queryset=Tag.objects.all(),
        many=True,
        write_only=True,
        source='tags',
        required=False
    )
    comments = CommentSerializer(many=True, read_only=True)

    class Meta:
        model = Forum
        fields = ('id', 'title', 'description', 'author', 'tags', 'tag_ids', 'image', 'rating', 'created_at', 'comments')
