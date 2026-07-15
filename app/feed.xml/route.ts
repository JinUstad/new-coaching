import { getAllBlogs } from '@/lib/blog-service'

const BASE_URL = 'https://www.devfordevs.in'

export async function GET() {
  try {
    const blogs = await getAllBlogs()

    const rssItems = blogs
      .map((blog) => {
        const pubDate = blog.published_at
          ? new Date(blog.published_at).toUTCString()
          : blog.created_at
          ? new Date(blog.created_at).toUTCString()
          : new Date().toUTCString()

        return `
    <item>
      <title><![CDATA[${blog.title}]]></title>
      <link>${BASE_URL}/blog/${blog.slug}</link>
      <guid isPermaLink="true">${BASE_URL}/blog/${blog.slug}</guid>
      <description><![CDATA[${blog.excerpt}]]></description>
      <pubDate>${pubDate}</pubDate>
      <author>support.devfordevs@gmail.com (${blog.author})</author>
      <category><![CDATA[${blog.category}]]></category>
    </item>`
      })
      .join('')

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>DevForDevs Blog</title>
    <link>${BASE_URL}/blog</link>
    <description>Technical tutorials, software architecture, and modern web development by DevForDevs.</description>
    <language>en-US</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    <image>
      <url>${BASE_URL}/logo-image.jpg</url>
      <title>DevForDevs Blog</title>
      <link>${BASE_URL}/blog</link>
    </image>
    ${rssItems}
  </channel>
</rss>`

    return new Response(xml, {
      headers: {
        'Content-Type': 'application/rss+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      },
    })
  } catch (err: any) {
    console.error('[RSS] Failed to generate feed:', err.message)
    return new Response('Failed to generate RSS feed', { status: 500 })
  }
}
