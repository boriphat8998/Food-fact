// คลังคำอาหารสำหรับ "ตัวเดาคำ" ในกล่องค้นหา
// จงใจเก็บเป็นไฟล์ในเครื่อง (ไม่เรียก API) เพื่อให้:
//   1. เดาคำได้ทันทีไม่ต้องรอเน็ต  2. ไม่กิน rate limit ของ OpenFoodFacts
//   3. ผลเหมือนกันทุกเครื่องใน workshop
// เป็นภาษาอังกฤษเพราะฐานข้อมูล world ของ OpenFoodFacts ค้นด้วยคำอังกฤษได้ผลดีที่สุด
export const foodWords = [
  'almond', 'apple', 'apple juice', 'avocado', 'bacon', 'bagel', 'banana',
  'barbecue sauce', 'basil', 'beans', 'beef', 'beer', 'biscuit', 'bread',
  'broccoli', 'brownie', 'burger', 'butter', 'cake', 'candy', 'cappuccino',
  'caramel', 'carrot', 'cashew', 'cereal', 'cheese', 'cheesecake', 'chicken',
  'chicken soup', 'chili sauce', 'chips', 'chocolate', 'chocolate milk',
  'coconut', 'coconut milk', 'coffee', 'cola', 'cookie', 'corn', 'corn flakes',
  'crackers', 'cream', 'cream cheese', 'croissant', 'curry', 'curry paste',
  'dark chocolate', 'donut', 'dried mango', 'dumpling', 'egg', 'energy drink',
  'fish', 'fish sauce', 'flour', 'fried rice', 'fruit juice', 'granola',
  'grape', 'green curry', 'green tea', 'ham', 'hazelnut', 'honey', 'hot sauce',
  'ice cream', 'instant noodle', 'jam', 'jasmine rice', 'jelly', 'juice',
  'ketchup', 'kimchi', 'lemon', 'lemonade', 'lime', 'mango', 'margarine',
  'mayonnaise', 'milk', 'milk tea', 'mineral water', 'mint', 'muesli',
  'mushroom', 'mustard', 'noodle', 'nougat', 'nutella', 'oat milk', 'oatmeal',
  'olive oil', 'onion', 'orange', 'orange juice', 'oyster sauce', 'pad thai',
  'pancake', 'pasta', 'peanut', 'peanut butter', 'pepper', 'pineapple',
  'pizza', 'popcorn', 'pork', 'potato', 'potato chips', 'pretzel', 'pudding',
  'ramen', 'raspberry', 'red curry', 'rice', 'rice noodle', 'salad',
  'salad dressing', 'salmon', 'salt', 'sandwich', 'sardine', 'sausage',
  'seaweed', 'sesame oil', 'shrimp', 'soda', 'soy milk', 'soy sauce',
  'soybean', 'spaghetti', 'sparkling water', 'spinach', 'sports drink',
  'spring roll', 'sriracha', 'strawberry', 'sugar', 'sushi', 'sweet corn',
  'tea', 'toast', 'tofu', 'tom yum', 'tomato', 'tomato sauce', 'tortilla',
  'tuna', 'vanilla', 'vinegar', 'waffle', 'wasabi', 'water', 'watermelon',
  'whipping cream', 'white chocolate', 'yogurt',
]
