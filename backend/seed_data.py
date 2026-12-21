import os
import sys
import django

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from decimal import Decimal
from django.contrib.auth import get_user_model
from apps.categories.models import Category
from apps.products.models import FoodItem
from apps.coupons.models import Coupon
from apps.deliveries.models import DeliveryArea, DeliverySetting
from apps.content.models import Banner, GalleryImage, RestaurantInfo
from apps.accounts.models import CustomerAddress

User = get_user_model()


def seed():
    print("🌱 Starting Royal Lounge database seeding...")

    # 1. Admin & Test Customer
    admin_user, created = User.objects.get_or_create(
        email='admin@royallounge.com',
        defaults={
            'username': 'admin',
            'first_name': 'Royal',
            'last_name': 'Admin',
            'role': 'admin',
            'phone': '+8801812345678',
            'is_staff': True,
            'is_superuser': True
        }
    )
    if created:
        admin_user.set_password('admin123')
        admin_user.save()
        print("✅ Created Superuser: admin@royallounge.com / admin123")
    else:
        admin_user.set_password('admin123')
        admin_user.save()
        print("ℹ️ Admin already exists, password updated to admin123")

    customer_user, created = User.objects.get_or_create(
        email='customer@royallounge.com',
        defaults={
            'username': 'tanjil',
            'first_name': 'Tanjil',
            'last_name': 'Ahmed',
            'role': 'customer',
            'phone': '+8801712987654'
        }
    )
    if created:
        customer_user.set_password('customer123')
        customer_user.save()
        print("✅ Created Sample Customer: customer@royallounge.com / customer123")

        CustomerAddress.objects.create(
            user=customer_user,
            title='Home',
            recipient_name='Tanjil Ahmed',
            phone='+8801712987654',
            address_line='House 14, Road 3, Housing Estate, Maijdee',
            area='Housing Estate',
            delivery_instructions='Ring the doorbell on 2nd floor',
            is_default=True
        )

    # 2. Delivery Settings & Areas
    setting = DeliverySetting.get_settings()
    setting.default_delivery_charge = Decimal('60.00')
    setting.free_delivery_threshold = Decimal('1200.00')
    setting.is_delivery_enabled = True
    setting.estimated_delivery_time = '30-45 mins'
    setting.delivery_notice = 'Fast delivery across Noakhali town and surrounding areas!'
    setting.save()
    print("✅ Configured Delivery Settings")

    areas = [
        {'name': 'Maijdee Court', 'charge': Decimal('50.00'), 'estimated_minutes': 25},
        {'name': 'Hospital Road', 'charge': Decimal('40.00'), 'estimated_minutes': 20},
        {'name': 'Housing Estate', 'charge': Decimal('50.00'), 'estimated_minutes': 30},
        {'name': 'Town Hall & Zilla School', 'charge': Decimal('45.00'), 'estimated_minutes': 25},
        {'name': 'Sonapur', 'charge': Decimal('65.00'), 'estimated_minutes': 35},
        {'name': 'Chaumuhani', 'charge': Decimal('90.00'), 'estimated_minutes': 45},
        {'name': 'Kabirhat Road', 'charge': Decimal('80.00'), 'estimated_minutes': 40},
        {'name': 'Subarnachar Link Road', 'charge': Decimal('110.00'), 'estimated_minutes': 50},
    ]
    for a in areas:
        DeliveryArea.objects.update_or_create(
            name=a['name'],
            defaults={'charge': a['charge'], 'estimated_minutes': a['estimated_minutes'], 'is_active': True}
        )
    print(f"✅ Seeded {len(areas)} Delivery Areas in Noakhali")

    # 3. Coupons
    coupons = [
        {
            'code': 'ROYAL10',
            'discount_type': 'percentage',
            'discount_amount': Decimal('10.00'),
            'min_purchase': Decimal('500.00'),
            'max_discount': Decimal('200.00'),
            'usage_limit': 500,
        },
        {
            'code': 'WELCOME50',
            'discount_type': 'fixed',
            'discount_amount': Decimal('50.00'),
            'min_purchase': Decimal('400.00'),
            'max_discount': Decimal('50.00'),
            'usage_limit': 1000,
        },
        {
            'code': 'FEAST20',
            'discount_type': 'percentage',
            'discount_amount': Decimal('20.00'),
            'min_purchase': Decimal('1200.00'),
            'max_discount': Decimal('400.00'),
            'usage_limit': 200,
        },
    ]
    for c in coupons:
        Coupon.objects.update_or_create(code=c['code'], defaults={**c, 'is_active': True})
    print(f"✅ Seeded {len(coupons)} promotional coupons")

    # 4. Categories & Food Items
    categories_data = [
        {
            'name': 'Royal Biryani & Kacchi',
            'slug': 'royal-biryani-kacchi',
            'description': 'Aromatic long-grain basmati cooked with tender marinated cuts and saffron aroma.',
            'display_order': 1,
            'items': [
                {
                    'name': 'Royal Special Mutton Kacchi Biryani',
                    'description': 'Traditional slow-cooked layered basmati rice with tender succulent baby mutton, infused with saffron, ghee, and golden potatoes. Served with boiled egg and chutney.',
                    'price': Decimal('450.00'),
                    'discount_price': Decimal('420.00'),
                    'is_featured': True,
                    'is_chef_special': True,
                    'calories': 850,
                    'prep_time': 25,
                    'tags': 'bestseller, mutton, authentic, kacchi'
                },
                {
                    'name': 'Chicken Dum Biryani (Royal Pot)',
                    'description': 'Fragrant dum pukht biryani with marinated quarter chicken, fried onions, dried plums, and chef spice blend.',
                    'price': Decimal('320.00'),
                    'discount_price': None,
                    'is_featured': True,
                    'is_chef_special': False,
                    'calories': 720,
                    'prep_time': 20,
                    'tags': 'popular, chicken, dum biryani'
                },
                {
                    'name': 'Beef Tehari (Old Dhaka Style)',
                    'description': 'Mustard oil infused chinigura rice tossed with tender beef cubes, green chilies, and aromatic spices.',
                    'price': Decimal('290.00'),
                    'discount_price': Decimal('270.00'),
                    'is_featured': False,
                    'is_chef_special': True,
                    'calories': 780,
                    'prep_time': 20,
                    'tags': 'traditional, spicy, beef tehari'
                }
            ]
        },
        {
            'name': 'Starters & Appetizers',
            'slug': 'starters-appetizers',
            'description': 'Crispy, tantalizing appetizers to awaken your appetite.',
            'display_order': 2,
            'items': [
                {
                    'name': 'Crispy Golden Prawn Tempura',
                    'description': 'Jumbo tiger prawns batter-fried to golden perfection, served with sweet chili dip and wasabi mayo.',
                    'price': Decimal('380.00'),
                    'discount_price': None,
                    'is_featured': True,
                    'is_chef_special': True,
                    'calories': 420,
                    'prep_time': 15,
                    'tags': 'crispy, seafood, prawn'
                },
                {
                    'name': 'Buffalo Hot Wings (6 Pcs)',
                    'description': 'Crispy chicken wings glazed in our fiery spicy buffalo sauce, served with cool garlic dip.',
                    'price': Decimal('260.00'),
                    'discount_price': Decimal('240.00'),
                    'is_featured': False,
                    'is_spicy': True,
                    'calories': 490,
                    'prep_time': 15,
                    'tags': 'spicy, wings, chicken'
                },
                {
                    'name': 'Chicken Corn Soup (Bowl)',
                    'description': 'Hearty thick chicken soup with sweet golden corn kernels, egg ribbons, and cracked black pepper.',
                    'price': Decimal('180.00'),
                    'discount_price': None,
                    'is_featured': False,
                    'is_chef_special': False,
                    'calories': 210,
                    'prep_time': 12,
                    'tags': 'soup, warm, comfort'
                }
            ]
        },
        {
            'name': 'Gourmet Burgers & Sandwiches',
            'slug': 'burgers-sandwiches',
            'description': 'Smoky charbroiled patties, artisan brioche buns, and house sauces.',
            'display_order': 3,
            'items': [
                {
                    'name': 'The Royal Crown Beef Burger',
                    'description': '200g double smashed beef patty, molten cheddar cheese, caramelized onions, beef bacon strip, and signature truffle burger sauce in toasted brioche.',
                    'price': Decimal('390.00'),
                    'discount_price': Decimal('360.00'),
                    'is_featured': True,
                    'is_chef_special': True,
                    'calories': 780,
                    'prep_time': 20,
                    'tags': 'bestseller, beef burger, cheese'
                },
                {
                    'name': 'Smoky Crunchy Chicken Burger',
                    'description': 'Ultra-crispy buttermilk chicken breast fillet topped with spicy slaw, pickled jalapenos, and smoked chipotle mayo.',
                    'price': Decimal('310.00'),
                    'discount_price': None,
                    'is_featured': True,
                    'is_spicy': True,
                    'calories': 680,
                    'prep_time': 18,
                    'tags': 'crispy, chicken burger'
                },
                {
                    'name': 'Triple Decker Club Sandwich',
                    'description': 'Toasted bread loaded with sliced roast chicken, fried egg, cheese slice, lettuce, fresh tomato, served with crispy french fries.',
                    'price': Decimal('280.00'),
                    'discount_price': None,
                    'is_featured': False,
                    'calories': 560,
                    'prep_time': 15,
                    'tags': 'sandwich, fries, snack'
                }
            ]
        },
        {
            'name': 'Sizzlers & Steaks',
            'slug': 'sizzlers-steaks',
            'description': 'Smoking hot sizzling platters with grilled meats, buttered veggies, and fries.',
            'display_order': 4,
            'items': [
                {
                    'name': 'Royal Sizzling Chicken Steak Platter',
                    'description': 'Tender grilled chicken breast served sizzling on an iron platter with mushroom pepper sauce, sautéed butter vegetables, and garlic fried rice or fries.',
                    'price': Decimal('480.00'),
                    'discount_price': Decimal('450.00'),
                    'is_featured': True,
                    'is_chef_special': True,
                    'calories': 750,
                    'prep_time': 25,
                    'tags': 'signature, steak, sizzler'
                },
                {
                    'name': 'Sizzling Beef Tenderloin Medallion',
                    'description': 'Marinated tenderloin steak cuts served sizzling with garlic herb butter, grilled onions, and roasted baby potatoes.',
                    'price': Decimal('580.00'),
                    'discount_price': None,
                    'is_featured': True,
                    'is_chef_special': True,
                    'calories': 810,
                    'prep_time': 25,
                    'tags': 'beef, luxury, sizzler'
                }
            ]
        },
        {
            'name': 'Tandoori & Kebabs',
            'slug': 'tandoori-kebabs',
            'description': 'Clay oven roasted kebabs marinated in yogurt and aromatic spices.',
            'display_order': 5,
            'items': [
                {
                    'name': 'Charcoal Tandoori Chicken (Full)',
                    'description': 'Whole spring chicken marinated overnight in spiced Greek yogurt and mustard oil, roasted in clay oven.',
                    'price': Decimal('460.00'),
                    'discount_price': Decimal('420.00'),
                    'is_featured': True,
                    'is_chef_special': False,
                    'is_spicy': True,
                    'calories': 880,
                    'prep_time': 25,
                    'tags': 'tandoori, chicken, charcoal'
                },
                {
                    'name': 'Mutton Reshmi Seekh Kebab (4 Pcs)',
                    'description': 'Melt-in-mouth minced mutton blended with cream, cashew paste, mint, and cardamom, char-grilled on skewers.',
                    'price': Decimal('380.00'),
                    'discount_price': None,
                    'is_featured': False,
                    'is_chef_special': True,
                    'calories': 520,
                    'prep_time': 20,
                    'tags': 'kebab, mutton, tender'
                },
                {
                    'name': 'Butter Garlic Naan (2 Pcs)',
                    'description': 'Freshly baked tandoor flatbread brushed generously with salted butter and roasted garlic.',
                    'price': Decimal('90.00'),
                    'discount_price': None,
                    'is_featured': False,
                    'calories': 280,
                    'prep_time': 10,
                    'tags': 'bread, naan, tandoor'
                }
            ]
        },
        {
            'name': 'Desserts & Mocktails',
            'slug': 'desserts-mocktails',
            'description': 'Sweet creations and refreshing handcrafted drinks.',
            'display_order': 6,
            'items': [
                {
                    'name': 'Royal Sizzling Brownie with Ice Cream',
                    'description': 'Warm dark chocolate fudge brownie served sizzling with Belgian chocolate ganache and a scoop of vanilla ice cream.',
                    'price': Decimal('240.00'),
                    'discount_price': None,
                    'is_featured': True,
                    'is_chef_special': True,
                    'calories': 540,
                    'prep_time': 12,
                    'tags': 'dessert, brownie, chocolate'
                },
                {
                    'name': 'Royal Blue Ocean Mocktail',
                    'description': 'Refreshing curaçao citrus blend with mint leaves, sparkling lime soda, and crushed ice.',
                    'price': Decimal('160.00'),
                    'discount_price': None,
                    'is_featured': False,
                    'calories': 130,
                    'prep_time': 8,
                    'tags': 'drink, refreshing, mocktail'
                },
                {
                    'name': 'Shahi Firni in Clay Pot',
                    'description': 'Traditional slow cooked ground rice pudding enriched with milk, saffron, kewra water, and toasted pistachios.',
                    'price': Decimal('120.00'),
                    'discount_price': None,
                    'is_featured': False,
                    'is_chef_special': False,
                    'calories': 290,
                    'prep_time': 5,
                    'tags': 'traditional, firni, sweet'
                }
            ]
        }
    ]

    for cat_data in categories_data:
        items_data = cat_data.pop('items')
        category, _ = Category.objects.update_or_create(
            slug=cat_data['slug'],
            defaults=cat_data
        )
        for item in items_data:
            FoodItem.objects.update_or_create(
                name=item['name'],
                category=category,
                defaults={
                    'description': item['description'],
                    'price': item['price'],
                    'discount_price': item.get('discount_price'),
                    'is_available': True,
                    'is_featured': item.get('is_featured', False),
                    'is_chef_special': item.get('is_chef_special', False),
                    'is_spicy': item.get('is_spicy', False),
                    'calories': item.get('calories'),
                    'preparation_time': item.get('prep_time', 20),
                    'tags': item.get('tags', '')
                }
            )
    print("✅ Seeded Food Categories & 16+ signature Food Items")

    # 5. Homepage Banners
    banners = [
        {
            'title': 'Exquisite Dining & Authentic Flavors',
            'subtitle': 'Experience royal hospitality and masterfully crafted dishes in Noakhali.',
            'badge': 'Welcome to Royal Lounge',
            'cta_text': 'Explore Menu',
            'cta_link': '/menu',
            'display_order': 1,
            'is_active': True
        },
        {
            'title': 'Royal Special Mutton Kacchi Biryani',
            'subtitle': 'Slow cooked in sealed pots with saffron, pure ghee, and tender baby mutton.',
            'badge': 'Chef Special',
            'cta_text': 'Order Now',
            'cta_link': '/menu?category=royal-biryani-kacchi',
            'display_order': 2,
            'is_active': True
        },
        {
            'title': 'Weekend Family Feasts & Sizzlers',
            'subtitle': 'Enjoy flat 10% off with coupon code ROYAL10 on orders above ৳500.',
            'badge': 'Limited Offer',
            'cta_text': 'View Offers',
            'cta_link': '/menu',
            'display_order': 3,
            'is_active': True
        }
    ]
    for b in banners:
        Banner.objects.update_or_create(title=b['title'], defaults=b)
    print("✅ Seeded Homepage Banners")

    # 6. Gallery Images
    gallery = [
        {'title': 'Main Dining Hall & VIP Lounge', 'tag': 'Ambiance', 'display_order': 1},
        {'title': 'Royal Sizzling Steak Presentation', 'tag': 'Dishes', 'display_order': 2},
        {'title': 'Artisan Barista & Mocktail Bar', 'tag': 'Drinks', 'display_order': 3},
        {'title': 'Dum Biryani Clay Pot Feast', 'tag': 'Dishes', 'display_order': 4},
        {'title': 'Cozy Family Dining Alcove', 'tag': 'Ambiance', 'display_order': 5},
        {'title': 'Sizzling Brownie Dessert Bar', 'tag': 'Desserts', 'display_order': 6},
    ]
    for g in gallery:
        GalleryImage.objects.update_or_create(title=g['title'], defaults={**g, 'is_active': True})
    print("✅ Seeded Gallery items")

    # 7. Restaurant Info
    info = RestaurantInfo.get_info()
    info.name = 'Royal Lounge Restaurant'
    info.tagline = 'Where Culinary Artistry Meets Royal Hospitality'
    info.about_story = (
        'Founded with a passion for world-class gastronomy and warm hospitality, Royal Lounge is Noakhali’s premier destination '
        'for fine dining and celebration. From slow-cooked aromatic Dum Kacchi Biryani to smoking sizzlers, crispy gourmet burgers, '
        'and authentic tandoori kebabs, each dish is handcrafted by master chefs using premium cuts, pure ghee, and fresh local produce.'
    )
    info.address = 'Public Library Bhavan (4th Floor & Rooftop), Town Hall More, Maizdee Court, Noakhali'
    info.phone = '+880 1711-654678, +880 1829-977113, 09655-665566'
    info.email = 'royalloungethe@gmail.com'
    info.opening_hours = 'Saturday – Friday: 11:00 AM – 11:30 PM'
    info.whatsapp_number = '+8801711654678'
    info.facebook_url = 'https://facebook.com/royalloungenoakhali'
    info.instagram_url = 'https://www.instagram.com/theroyallounge.maizdee'
    info.tiktok_url = 'https://www.tiktok.com/@theroyallounge.maizdee'
    info.linkedin_url = 'https://www.linkedin.com/in/theroyalloungemaizdee'
    info.google_maps_iframe = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117366.19176378401!2d91.0305886!3d22.8711142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3754a5a54db5204b%3A0xe543b3d1796dcf9f!2sMaijdee%20Court%2C%20Noakhali!5e0!3m2!1sen!2sbd!4v1710000000000!5m2!1sen!2sbd'
    info.save()
    print("✅ Seeded Restaurant Info")

    print("\n✨ Royal Lounge Database Seeding Complete!")
    print("--------------------------------------------------")
    print("Admin Email:    admin@royallounge.com")
    print("Admin Password: admin123")
    print("Customer:       customer@royallounge.com / customer123")
    print("--------------------------------------------------")


if __name__ == '__main__':
    seed()
