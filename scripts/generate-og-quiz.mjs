// /quiz/juken-sports 用 OGP 画像（1200×630, 200KB以下）を生成する。
// 使い方: node scripts/generate-og-quiz.mjs   （日本語フォントが入った環境で実行すること）
import sharp from 'sharp'

const W = 1200
const H = 630
const sans = "'Noto Sans JP','Yu Gothic','Meiryo',sans-serif"
const serif = "'Noto Serif JP','Yu Mincho',serif"

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFF9F9"/>
      <stop offset="1" stop-color="#F5EAEA"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect x="0" y="0" width="${W}" height="16" fill="#8C5E5E"/>
  <circle cx="1090" cy="120" r="210" fill="#C89B9B" opacity="0.22"/>
  <circle cx="1130" cy="560" r="120" fill="#3D6B4F" opacity="0.12"/>

  <text x="80" y="108" font-family="${sans}" font-size="30" font-weight="700" fill="#8C5E5E" letter-spacing="2">管理栄養士・食の常識 1分クイズ</text>

  <text x="80" y="232" font-family="${serif}" font-size="76" font-weight="900" fill="#4A3F3F">受験生・部活生のための</text>
  <text x="80" y="332" font-family="${serif}" font-size="76" font-weight="900" fill="#4A3F3F">「食と栄養」1分クイズ</text>

  <rect x="80" y="388" width="372" height="84" rx="42" fill="#8C5E5E"/>
  <text x="266" y="446" text-anchor="middle" font-family="${sans}" font-size="44" font-weight="700" fill="#FFFFFF">全5問・1分クイズ</text>

  <text x="80" y="548" font-family="${sans}" font-size="34" font-weight="700" fill="#4A3F3F">十文字学園女子大学 食物栄養学科</text>
  <text x="80" y="590" font-family="${sans}" font-size="24" fill="#6A5959">スマホでタップするだけ ／ 結果はLINEやインスタで共有できます</text>
</svg>`

const out = new URL('../public/og-quiz-juken-sports.jpg', import.meta.url)
let quality = 86
let buf
do {
  buf = await sharp(Buffer.from(svg)).jpeg({ quality, mozjpeg: true }).toBuffer()
  quality -= 6
} while (buf.length > 190 * 1024 && quality > 40)
await sharp(buf).toFile(out.pathname.replace(/^\/([A-Za-z]:)/, '$1'))
const meta = await sharp(buf).metadata()
console.log(`${meta.width}x${meta.height} ${(buf.length / 1024).toFixed(1)}KB`)
