// Vercel은 PDF에 파일 이름을 붙여 보내고, 브라우저는 단추에 적은 이름보다 그 이름을 먼저 쓴다. 그래서 한글 이름을 여기서 보낸다
const pdfName = encodeURIComponent('이재복_경력기술서.pdf')

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/jaebok-lee-career.pdf',
        headers: [
          {
            key: 'Content-Disposition',
            value: `attachment; filename="jaebok-lee-career.pdf"; filename*=UTF-8''${pdfName}`,
          },
        ],
      },
    ]
  },
}
module.exports = nextConfig
