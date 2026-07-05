// ===== ชั้นข้อมูล: ค้นหาสินค้าอาหารจาก OpenFoodFacts =====
// จุดที่ล็อกไว้ให้เหมือนกันทุกเครื่อง:
//   - ใช้ endpoint ค้นหาแบบข้อความ (v1): /cgi/search.pl ของฐาน world
//   - ขอเฉพาะ field ที่ใช้จริง (fields=...) ให้ response เล็กและนิ่ง
//   - normalize ข้อมูลทันทีหลัง fetch: field ไหนหายให้ใส่ค่า default
//     เพื่อไม่ให้การ์ดพังเพราะข้อมูลไม่ครบ (ข้อมูลใน OFF ไม่สมบูรณ์เป็นเรื่องปกติ)
//   - ถ้าเรียก API ไม่สำเร็จ (เน็ตล่ม/โดน 503) จะสลับไปใช้ข้อมูลสำรอง
//     ใน public/mock-results.json อัตโนมัติ เพื่อให้ห้องเรียนไปต่อได้

const FIELDS = [
  'code',
  'product_name',
  'brands',
  'image_front_url',
  'ingredients_text',
  'nutriscore_grade',
].join(',')

// แปลงสินค้าดิบจาก API ให้เป็นรูปร่างคงที่ที่การ์ดใช้
// นี่คือหัวใจของความนิ่ง: UI ไม่ต้องเจอ undefined เลย
function normalizeProduct(p) {
  return {
    code: p.code || '',
    name: (p.product_name || '').trim() || '(ไม่มีชื่อสินค้า)',
    brand: (p.brands || '').split(',')[0].trim(),
    image: p.image_front_url || '',            // ว่าง = ให้การ์ดแสดงกล่อง "ไม่มีรูป"
    ingredients: (p.ingredients_text || '').trim() || 'ไม่มีข้อมูลส่วนผสม',
    grade: (p.nutriscore_grade || '').toLowerCase(), // a-e หรือ '' = ไม่ทราบ
  }
}

// ค้นหาสินค้า — คืน { products, count, fromMock }
export async function searchFoods(term) {
  const url =
    'https://world.openfoodfacts.org/cgi/search.pl' +
    '?search_terms=' + encodeURIComponent(term) +
    '&search_simple=1&action=process&json=1' +
    '&page_size=24' +
    '&fields=' + FIELDS

  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const data = await res.json()
    return {
      products: (data.products || []).map(normalizeProduct),
      count: data.count || 0,
      fromMock: false,
    }
  } catch (err) {
    // แผนสำรองของห้องเรียน: ใช้ข้อมูลตัวอย่างในเครื่องแทน
    // (เกิดได้เมื่อเน็ตมีปัญหา หรือทั้งห้องยิงพร้อมกันจนติด rate limit ชั่วคราว)
    console.warn('เรียก OpenFoodFacts ไม่สำเร็จ ใช้ข้อมูลสำรองแทน:', err.message)
    const res = await fetch('/mock-results.json')
    const data = await res.json()
    return {
      products: (data.products || []).map(normalizeProduct),
      count: data.count || 0,
      fromMock: true,
    }
  }
}
