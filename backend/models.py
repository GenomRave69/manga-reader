from django.db import models

class Genre(models.Model):
    name = models.CharField(max_length=50, unique=True)

class Manga(models.Model):
    title = models.CharField(max_length=255)
    author = models.CharField(max_length=255)
    artist = models.CharField(max_length=255)
    description = models.TextField()
    cover_image = models.URLField()
    genres = models.ManyToManyField(Genre)

class Chapter(models.Model):
    manga = models.ForeignKey(Manga, related_name='chapters', on_delete=models.CASCADE)
    chapter_number = models.CharField(max_length=10)
    title = models.CharField(max_length=255)
    # pages field can be expanded as needed
