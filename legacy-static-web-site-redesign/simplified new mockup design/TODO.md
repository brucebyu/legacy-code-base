# To do

Things to do later, mostly when the new design goes to the live site (prod).

## Content to fill in

- [ ] **Facebook link for each article's comments.** The "Comment on this article" button on all 16 articles is a placeholder: it opens the Yuveganlife Facebook page (`https://www.facebook.com/yuveganlife`). Replace it with the link to that article's own Facebook post (an HTML comment above each button marks the place). New articles need theirs too.

## Design still to discuss (from the architecture)

These come from `architeture design discussion.html` and have no design yet. Each needs a design discussion first; `DESIGN.md` describes them only after the owner agrees on them.

- [ ] **News** on company, country and city pages, and the news pages themselves (phase 1).
- [ ] **Copy link and share poster** buttons, with a QR code for WeChat and Xiaohongshu (phase 1, both sites).
- [ ] **Chinese pages** (`zh.yuveganlife.com`): their own font stack, because Archivo and Literata have no Chinese characters; Chinese pages use the visitor's own fonts (PingFang, Microsoft YaHei, Noto Sans CJK) (phase 1).
- [ ] **Submission form** in the new setup (phase 1, English site; Chinese submissions are discussed in phase 2).
- [ ] **Heart and Saved page** for favourites (phase 2).

## When the new design is on prod

- [ ] **Redirect the 12 resource category pages to the Resources page** (Yuveganlife will add these). The category pages are not needed in the new design. Each old address goes to the same category on the Resources page:

  | Category | Old address | Redirect to |
  |---|---|---|
  | Vegan Topics and How to Start | `/resource-cats/vegan-topics-and-how-to-start` | `/resources#vegan-topics-and-how-to-start` |
  | Vegan Nutrition and Health | `/resource-cats/vegan-nutrition-and-health` | `/resources#vegan-nutrition-and-health` |
  | Food Security | `/resource-cats/food-security` | `/resources#food-security` |
  | Vegan Cuisine | `/resource-cats/vegan-cuisine` | `/resources#vegan-cuisine` |
  | Vegan Sports | `/resource-cats/vegan-sports` | `/resources#vegan-sports` |
  | Vegan Organizations | `/resource-cats/vegan-organizations` | `/resources#vegan-organizations` |
  | Vegan Business Resources | `/resource-cats/vegan-business-resources` | `/resources#vegan-business-resources` |
  | Vegan Media | `/resource-cats/vegan-media` | `/resources#vegan-media` |
  | Vegan World | `/resource-cats/vegan-world` | `/resources#vegan-world` |
  | Vegan Travel | `/resource-cats/vegan-travel` | `/resources#vegan-travel` |
  | Online IT Resources | `/resource-cats/online-it-resources` | `/resources#online-it-resources` |
  | Outdoor Resources | `/resource-cats/outdoor-resources` | `/resources#outdoor-resources` |

  The new Resources template must keep these anchor names (the `id` of each category), or the redirects will open the top of the page.

- [ ] **Leave the resource category pages out** of the new templates and the sitemap. The `resource-cats/` folder in this project can be ignored.

- [ ] **Redirect the 77 Food, Lifestyle and Services category pages to their top page** (Yuveganlife will add these). These category pages are not needed in the new design either. Each old address goes to the same category on Food, Lifestyle or Services:

  | Top page | Category | Old address | Redirect to |
  |---|---|---|---|
  | Food | Grains | `/product-cats/grains` | `/food#grains` |
  | Food | Beans and legumes | `/product-cats/beans-and-legumes` | `/food#beans-and-legumes` |
  | Food | Nuts and seeds | `/product-cats/nuts-and-seeds` | `/food#nuts-and-seeds` |
  | Food | Fruits | `/product-cats/fruits` | `/food#fruits` |
  | Food | Veggies | `/product-cats/veggies` | `/food#veggies` |
  | Food | Fungi and algae | `/product-cats/fungi-and-algae` | `/food#fungi-and-algae` |
  | Food | Herbs and teas | `/product-cats/herbs-and-teas` | `/food#herbs-and-teas` |
  | Food | Seasonings and spices | `/product-cats/seasonings-and-spices` | `/food#seasonings-and-spices` |
  | Food | Supplements and vitamins | `/product-cats/supplements-and-vitamins` | `/food#supplements-and-vitamins` |
  | Food | Vegan nutrition | `/product-cats/vegan-nutrition` | `/food#vegan-nutrition` |
  | Food | Sport nutrition | `/product-cats/sport-nutrition` | `/food#sport-nutrition` |
  | Food | Drinks | `/product-cats/drinks` | `/food#drinks` |
  | Food | Gardening seeds | `/product-cats/gardening-seeds` | `/food#gardening-seeds` |
  | Food | Soy and wheat protein | `/product-cats/soy-and-wheat-protein` | `/food#soy-and-wheat-protein` |
  | Food | Meat alternatives | `/product-cats/meat-alternatives` | `/food#meat-alternatives` |
  | Food | Seafood alternative | `/product-cats/seafood-alternative` | `/food#seafood-alternative` |
  | Food | Dairy alternatives | `/product-cats/dairy-alternatives` | `/food#dairy-alternatives` |
  | Food | Egg alternatives | `/product-cats/egg-alternatives` | `/food#egg-alternatives` |
  | Food | Baking and cooking materials | `/product-cats/baking-and-cooking-materials` | `/food#baking-and-cooking-materials` |
  | Food | Oils | `/product-cats/oils` | `/food#oils` |
  | Food | Condiments | `/product-cats/condiments` | `/food#condiments` |
  | Food | Sugar and natural sweetener | `/product-cats/sugar-and-natural-sweetener` | `/food#sugar-and-natural-sweetener` |
  | Food | Sweets and chocolates | `/product-cats/sweets-and-chocolates` | `/food#sweets-and-chocolates` |
  | Food | Breakfast cereals | `/product-cats/breakfast-cereals` | `/food#breakfast-cereals` |
  | Food | Ready-to-eat foods | `/product-cats/ready-to-eat-foods` | `/food#ready-to-eat-foods` |
  | Food | Bread | `/product-cats/bread` | `/food#bread` |
  | Food | Pasta and noodles | `/product-cats/pasta-and-noodles` | `/food#pasta-and-noodles` |
  | Food | Wraps | `/product-cats/wraps` | `/food#wraps` |
  | Food | Pizza and fries | `/product-cats/pizza-and-fries` | `/food#pizza-and-fries` |
  | Food | Soups and stews | `/product-cats/soups-and-stews` | `/food#soups-and-stews` |
  | Food | Spreads, dips, and dressings | `/product-cats/spreads-dips-and-dressings` | `/food#spreads-dips-and-dressings` |
  | Food | Desserts | `/product-cats/desserts` | `/food#desserts` |
  | Food | Snacks | `/product-cats/snacks` | `/food#snacks` |
  | Food | Vegan rations | `/product-cats/vegan-rations` | `/food#vegan-rations` |
  | Food | Pet food | `/product-cats/pet-food` | `/food#pet-food` |
  | Lifestyle | Skin care | `/product-cats/skin-care` | `/lifestyle#skin-care` |
  | Lifestyle | Hair care | `/product-cats/hair-care` | `/lifestyle#hair-care` |
  | Lifestyle | Oral care | `/product-cats/oral-care` | `/lifestyle#oral-care` |
  | Lifestyle | Body care | `/product-cats/body-care` | `/lifestyle#body-care` |
  | Lifestyle | Makeup | `/product-cats/makeup` | `/lifestyle#makeup` |
  | Lifestyle | Pet care | `/product-cats/pet-care` | `/lifestyle#pet-care` |
  | Lifestyle | Clothing | `/product-cats/clothing` | `/lifestyle#clothing` |
  | Lifestyle | Shoes | `/product-cats/shoes` | `/lifestyle#shoes` |
  | Lifestyle | Bags | `/product-cats/bags` | `/lifestyle#bags` |
  | Lifestyle | Accessories | `/product-cats/accessories` | `/lifestyle#accessories` |
  | Lifestyle | Kitchen products | `/product-cats/kitchen-products` | `/lifestyle#kitchen-products` |
  | Lifestyle | Tableware | `/product-cats/tableware` | `/lifestyle#tableware` |
  | Lifestyle | Home decor | `/product-cats/home-decor` | `/lifestyle#home-decor` |
  | Lifestyle | Home textiles | `/product-cats/home-textiles` | `/lifestyle#home-textiles` |
  | Lifestyle | Furniture | `/product-cats/furniture` | `/lifestyle#furniture` |
  | Lifestyle | Stationery | `/product-cats/stationery` | `/lifestyle#stationery` |
  | Lifestyle | Cleaning products | `/product-cats/cleaning-products` | `/lifestyle#cleaning-products` |
  | Services | Animal services | `/service-cats/animal-services` | `/services#animal-services` |
  | Services | Veganism services | `/service-cats/veganism-services` | `/services#veganism-services` |
  | Services | Environmental services | `/service-cats/environmental-services` | `/services#environmental-services` |
  | Services | Plant-based nutrition and healthcare services | `/service-cats/plant-based-nutrition-and-healthcare-services` | `/services#plant-based-nutrition-and-healthcare-services` |
  | Services | Vegan mental health services | `/service-cats/vegan-mental-health-services` | `/services#vegan-mental-health-services` |
  | Services | Organic gardening and farming | `/service-cats/organic-gardening-and-farming` | `/services#organic-gardening-and-farming` |
  | Services | Vegan manufacturing | `/service-cats/vegan-manufacturing` | `/services#vegan-manufacturing` |
  | Services | Vegan business services | `/service-cats/vegan-business-services` | `/services#vegan-business-services` |
  | Services | Vegan media and publishing | `/service-cats/vegan-media-and-publishing` | `/services#vegan-media-and-publishing` |
  | Services | Vegan personal development and wellness | `/service-cats/vegan-personal-development-and-wellness` | `/services#vegan-personal-development-and-wellness` |
  | Services | Vegan sport and fitness services | `/service-cats/vegan-sport-and-fitness-services` | `/services#vegan-sport-and-fitness-services` |
  | Services | Vegan events and conferences | `/service-cats/vegan-events-and-conferences` | `/services#vegan-events-and-conferences` |
  | Services | Vegan travel services | `/service-cats/vegan-travel-services` | `/services#vegan-travel-services` |
  | Services | Vegan accommodations | `/service-cats/vegan-accommodations` | `/services#vegan-accommodations` |
  | Services | Vegan subscription box | `/service-cats/vegan-subscription-box` | `/services#vegan-subscription-box` |
  | Services | Vegan cooking and catering services | `/service-cats/vegan-cooking-and-catering-services` | `/services#vegan-cooking-and-catering-services` |
  | Services | Meal delivery services | `/service-cats/meal-delivery-services` | `/services#meal-delivery-services` |
  | Services | Vegan food services | `/service-cats/vegan-food-services` | `/services#vegan-food-services` |
  | Services | Vegan shops and stores | `/service-cats/vegan-shops-and-stores` | `/services#vegan-shops-and-stores` |
  | Services | Vegan salons | `/service-cats/vegan-salons` | `/services#vegan-salons` |
  | Services | Vegan professional services | `/service-cats/vegan-professional-services` | `/services#vegan-professional-services` |
  | Services | Vegan creative services | `/service-cats/vegan-creative-services` | `/services#vegan-creative-services` |
  | Services | Green energy services | `/service-cats/green-energy-services` | `/services#green-energy-services` |
  | Services | Vegan personal and household services | `/service-cats/vegan-personal-and-household-services` | `/services#vegan-personal-and-household-services` |
  | Services | Vegan shopping services | `/service-cats/vegan-shopping-services` | `/services#vegan-shopping-services` |

  The new Food, Lifestyle and Services templates must keep these anchor names (the `id` of each category).

- [ ] **Leave these category pages out** of the new templates and the sitemap too. The `product-cats/` and `service-cats/` folders in this project can be ignored.
