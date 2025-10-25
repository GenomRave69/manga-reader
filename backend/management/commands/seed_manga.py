from django.core.management.base import BaseCommand
from backend.models import Manga, Chapter, Genre

class Command(BaseCommand):
    help = 'Seed manga data'

    def handle(self, *args, **kwargs):
        # Очищення бази
        from backend.models import Manga, Genre, Chapter
        Manga.objects.all().delete()
        Genre.objects.all().delete()
        Chapter.objects.all().delete()

        manga_data = [
            {
                "title": "Solo Leveling",
                "author": "Chugong",
                "artist": "DUBU (Redice Studio)",
                "description": "Сюжет розповідає про Сон Джіну, найслабшого хантерa, який отримує унікальну здатність безмежного розвитку.",
                "cover_image": "https://m.media-amazon.com/images/I/81i-M3oJ8-L._AC_UF1000,1000_QL80_.jpg",
                "genres": ["Action", "Fantasy", "Adventure"],
                "chapters": [
                    {"chapter_number": "1", "title": "Chapter 1"},
                    {"chapter_number": "2", "title": "Chapter 2"},
                ]
            },
            {
                "title": "Tower of God",
                "author": "SIU",
                "artist": "SIU",
                "description": "Двадцять п'ятий Баам, хлопчик, який усе своє життя провів у пастці під величезною і таємничою Вежею, женеться за своєю єдиною подругою Рахіль і потрапляє до Вежі.",
                "cover_image": "https://upload.wikimedia.org/wikipedia/en/8/82/Tower_of_God_Webtoon.png",
                "genres": ["Action", "Fantasy", "Mystery"],
                "chapters": [
                    {"chapter_number": "1", "title": "Chapter 1"},
                ]
            },
            {
                "title": "The Beginning After The End",
                "author": "TurtleMe",
                "artist": "Fuyuki23",
                "description": "Король Грей, маючи неперевершену силу, багатство і престиж у світі, де панують бойові здібності, потрапляє в новий світ, сповнений магії та монстрів.",
                "cover_image": "https://m.media-amazon.com/images/I/816b-2+j78L._AC_UF1000,1000_QL80_.jpg",
                "genres": ["Action", "Fantasy", "Isekai"],
                "chapters": []
            },
        ]

        for manga in manga_data:
            manga_obj, _ = Manga.objects.get_or_create(
                title=manga["title"],
                author=manga["author"],
                artist=manga["artist"],
                description=manga["description"],
                cover_image=manga["cover_image"]
            )
            for genre_name in manga["genres"]:
                genre_obj, _ = Genre.objects.get_or_create(name=genre_name)
                manga_obj.genres.add(genre_obj)
            for chapter in manga["chapters"]:
                Chapter.objects.get_or_create(
                    manga=manga_obj,
                    chapter_number=chapter["chapter_number"],
                    title=chapter["title"]
                )
        self.stdout.write(self.style.SUCCESS('Manga data seeded!'))
