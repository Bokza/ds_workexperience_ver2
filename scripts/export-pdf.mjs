import puppeteer from "puppeteer";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// 사이트의 PDF 받기 단추가 내려주는 파일
const OUTPUT = path.resolve(__dirname, "../public/jaebok-lee-career.pdf");
const URL = "http://localhost:3000";

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();

await page.goto(URL, { waitUntil: "networkidle0" });

// PDF는 항상 라이트 테마로 출력
await page.evaluate(() => {
  document.documentElement.classList.remove("dark");
});

await page.emulateMediaType("print");

await page.pdf({
  path: OUTPUT,
  format: "A4",
  // 프로젝트 카드가 쪽 사이에서 잘리지 않고 5쪽에 들어가는 크기
  scale: 0.82,
  printBackground: true,
  margin: { top: "12mm", bottom: "12mm", left: "12mm", right: "12mm" },
});

await browser.close();
console.log(`PDF 저장 완료: ${OUTPUT}`);
