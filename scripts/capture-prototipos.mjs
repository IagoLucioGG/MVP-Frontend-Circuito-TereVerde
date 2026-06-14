import { chromium } from 'playwright'
import { mkdir } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'docs', 'prototipos')

const pages = [
  { url: 'http://localhost:5173/', file: '01-home.png', wait: 1000 },
  { url: 'http://localhost:5173/trilhas', file: '02-trilhas-e-parques.png', wait: 1000 },
  { url: 'http://localhost:5173/admin', file: '03-admin-login.png', wait: 800 }
]

async function main() {
  await mkdir(outDir, { recursive: true })

  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })

  for (const item of pages) {
    await page.goto(item.url, { waitUntil: 'networkidle' })
    await page.waitForTimeout(item.wait)
    await page.screenshot({
      path: path.join(outDir, item.file),
      fullPage: true
    })
    console.log('Salvo:', item.file)
  }

  // Admin logado
  await page.goto('http://localhost:5173/admin', { waitUntil: 'networkidle' })
  await page.fill('#email', 'admin@tereverde.com')
  await page.fill('#senha', 'admin123')
  await page.click('button[type="submit"]')
  await page.waitForTimeout(800)
  await page.screenshot({
    path: path.join(outDir, '03-admin-painel.png'),
    fullPage: true
  })
  console.log('Salvo: 03-admin-painel.png')

  await browser.close()
  console.log('Concluído! Arquivos em docs/prototipos/')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
