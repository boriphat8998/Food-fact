'use client'
// หน้าค้นหาอาหาร — เป็น client component เพราะมีกล่องค้นหา + ตัวเดาคำ
// ที่ต้องโต้ตอบกับผู้ใช้ตลอดเวลา (useState)
//
// จุดออกแบบสำคัญ:
//   1. ตัวเดาคำกรองจาก "คลังคำในเครื่อง" (data/food-words.js) ไม่เรียก API ระหว่างพิมพ์
//   2. ยิง API เฉพาะตอนผู้ใช้ "ตั้งใจค้นหา" (กด Enter / กดปุ่ม / คลิกคำแนะนำ)
//      -> ลดจำนวน request ลงมหาศาล ไม่เสี่ยง rate limit เวลาใช้พร้อมกันทั้งห้อง

import { useState } from 'react'
import { foodWords } from '../data/food-words'
import { searchFoods } from '../lib/food-api'

// สี Nutri-Score ตามเกรด a-e (เขียว -> แดง)
const GRADE_COLORS = {
  a: '#038141', b: '#85BB2F', c: '#FECB02', d: '#EE8100', e: '#E63E11',
}

export default function SearchPage() {
  const [term, setTerm] = useState('')            // ข้อความในกล่องค้นหา
  const [suggestions, setSuggestions] = useState([]) // คำแนะนำที่กรองได้
  const [results, setResults] = useState(null)    // null = ยังไม่ได้ค้น
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [fromMock, setFromMock] = useState(false)
  const [selected, setSelected] = useState(null) // item selected for modal

  // พิมพ์ -> กรองคำแนะนำจากคลังคำในเครื่อง (ไม่ยิง API)
  function handleChange(e) {
    const value = e.target.value
    setTerm(value)
    const q = value.trim().toLowerCase()
    if (q.length < 2) {
      setSuggestions([])
      return
    }
    // เอาคำที่ "ขึ้นต้นด้วย" ก่อน แล้วตามด้วยคำที่ "มีอยู่ข้างใน" สูงสุด 8 คำ
    const starts = foodWords.filter((w) => w.startsWith(q))
    const contains = foodWords.filter((w) => !w.startsWith(q) && w.includes(q))
    setSuggestions([...starts, ...contains].slice(0, 8))
  }

  // ค้นหาจริง (ยิง API หนึ่งครั้งต่อการค้นหนึ่งครั้ง)
  async function runSearch(searchTerm) {
    const q = searchTerm.trim()
    if (!q) return
    setSuggestions([])
    setLoading(true)
    const data = await searchFoods(q)
    setResults(data.products)
    setCount(data.count)
    setFromMock(data.fromMock)
    setLoading(false)
  }

  function handleSuggestionClick(word) {
    setTerm(word)
    runSearch(word)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') runSearch(term)
    if (e.key === 'Escape') setSuggestions([])
  }

  return (
    <div>
      {/* ===== กล่องค้นหา + ตัวเดาคำ ===== */}
      <div className="search-box">
        <div className="search-row">
          <input
            className="search-input"
            type="text"
            value={term}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="พิมพ์ชื่ออาหารภาษาอังกฤษ เช่น chocolate, noodle, milk..."
          />
          <button className="search-btn" onClick={() => runSearch(term)}>
            ค้นหา
          </button>
        </div>

        {/* รายการคำแนะนำ — กรองจากคลังคำในเครื่อง */}
        {suggestions.length > 0 && (
          <ul className="suggest-list">
            {suggestions.map((word) => (
              <li key={word}>
                <button className="suggest-item" onClick={() => handleSuggestionClick(word)}>
                  {word}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ===== สถานะ ===== */}
      {loading && <p className="status">กำลังค้นหา...</p>}

      {fromMock && !loading && (
        <p className="status status-warn">
          ขณะนี้เชื่อมต่อ OpenFoodFacts ไม่ได้ กำลังแสดงข้อมูลตัวอย่างสำรอง
        </p>
      )}

      {results !== null && !loading && (
        <p className="status">
          พบทั้งหมด <strong>{count.toLocaleString()}</strong> รายการ
          {results.length < count && ` (แสดง ${results.length} รายการแรก)`}
        </p>
      )}

      {results !== null && results.length === 0 && !loading && (
        <p className="status">ไม่พบสินค้า ลองคำอื่นดู เช่น chocolate หรือ milk</p>
      )}

      {/* ===== ผลลัพธ์แบบการ์ด ===== */}
      {results !== null && results.length > 0 && (
        <div className="card-grid">
          {results.map((item) => (
            <article
              key={item.code}
              className="food-card"
              onClick={() => setSelected(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelected(item)}
            >
              {/* แถบสี Nutri-Score ด้านบนการ์ด */}
              <div
                className="grade-bar"
                style={{ background: GRADE_COLORS[item.grade] || '#94A3B8' }}
              >
                Nutri-Score: {item.grade ? item.grade.toUpperCase() : 'ไม่ทราบ'}
              </div>

              {/* รูปสินค้า — ถ้าไม่มีรูป แสดงกล่องแทน (ข้อมูล OFF ไม่ครบเป็นเรื่องปกติ) */}
              {item.image ? (
                <img className="food-img" src={item.image} alt={item.name} />
              ) : (
                <div className="food-img food-img-empty">ไม่มีรูป</div>
              )}

              <div className="food-body">
                <h2 className="food-name">{item.name}</h2>
                {item.brand && <p className="food-brand">{item.brand}</p>}
                <p className="food-ingredients">{item.ingredients}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Modal: แสดงรายละเอียดเมื่อเลือกการ์ด */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>
              ✕
            </button>
            <div className="modal-body">
              {selected.image ? (
                <img src={selected.image} alt={selected.name} className="modal-img" />
              ) : (
                <div className="modal-img modal-img-empty">ไม่มีรูป</div>
              )}
              <div className="modal-info">
                <h2>{selected.name}</h2>
                {selected.brand && <p className="muted">{selected.brand}</p>}
                <p><strong>Nutri-Score:</strong> {selected.grade ? selected.grade.toUpperCase() : 'ไม่ทราบ'}</p>
                {selected.ingredients && (
                  <>
                    <h3>ส่วนประกอบ</h3>
                    <p>{selected.ingredients}</p>
                  </>
                )}
                {selected.code && <p className="muted">Code: {selected.code}</p>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
