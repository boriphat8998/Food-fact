// layout ครอบทุกหน้า — หัวเรื่องร่วมของแอป
import './globals.css'

export const metadata = {
  title: 'Food Facts Search',
  description: 'ค้นหาข้อมูลส่วนผสมอาหารจาก OpenFoodFacts',
}

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>
        <header className="site-header">
          <div className="container">
            <h1 className="site-title">Food Facts Search</h1>
            <p className="site-sub">ค้นหาส่วนผสมและ Nutri-Score จากฐานข้อมูล OpenFoodFacts</p>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container">ข้อมูลจาก OpenFoodFacts (world) • โปรเจกต์ประกอบการอบรม</div>
        </footer>
      </body>
    </html>
  )
}
