from django.db import models


class Banner(models.Model):
    title = models.CharField(max_length=200)
    subtitle = models.TextField(blank=True, default='')
    badge = models.CharField(max_length=100, blank=True, default='Royal Experience')
    image = models.ImageField(upload_to='banners/', blank=True, null=True)
    cta_text = models.CharField(max_length=50, default='Order Now')
    cta_link = models.CharField(max_length=200, default='/menu')
    display_order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['display_order', '-created_at']

    def __str__(self):
        return self.title


class GalleryImage(models.Model):
    title = models.CharField(max_length=150, blank=True, default='')
    image = models.ImageField(upload_to='gallery/', blank=True, null=True)
    tag = models.CharField(max_length=50, default='Dining')  # e.g., Dining, Dishes, Ambiance
    display_order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['display_order', '-created_at']

    def __str__(self):
        return self.title or f"Gallery image {self.id}"


class RestaurantInfo(models.Model):
    name = models.CharField(max_length=150, default='Royal Lounge Restaurant')
    tagline = models.CharField(max_length=255, default='Premium Dining & Exquisite Cuisine in Noakhali')
    about_story = models.TextField(default='At Royal Lounge, we bring culinary artistry, the finest local ingredients, and world-class hospitality together in the heart of Noakhali. Enjoy royal hospitality, cozy ambiance, and dishes crafted by master chefs.')
    address = models.CharField(max_length=255, default='Public Library Bhavan (4th Floor & Rooftop), Town Hall More, Maizdee Court, Noakhali')
    phone = models.CharField(max_length=100, default='+880 1711-654678, +880 1829-977113, 09655-665566')
    email = models.EmailField(default='royalloungethe@gmail.com')
    opening_hours = models.CharField(max_length=100, default='Everyday: 11:00 AM - 11:30 PM')
    whatsapp_number = models.CharField(max_length=30, default='+8801711654678')
    facebook_url = models.URLField(blank=True, default='https://facebook.com')
    instagram_url = models.URLField(blank=True, default='https://www.instagram.com/theroyallounge.maizdee')
    tiktok_url = models.URLField(blank=True, default='https://www.tiktok.com/@theroyallounge.maizdee')
    linkedin_url = models.URLField(blank=True, default='https://www.linkedin.com/in/theroyalloungemaizdee')
    google_maps_iframe = models.TextField(blank=True, default='')

    def __str__(self):
        return self.name

    @classmethod
    def get_info(cls):
        obj, _ = cls.objects.get_or_create(id=1)
        return obj
