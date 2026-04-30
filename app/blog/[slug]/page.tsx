import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Calendar, User, Share2, ArrowLeft, Clock } from 'lucide-react'
import Link from 'next/link'
import { blogPosts } from '@/lib/blog-data'
import { whatsappUrl } from '@/lib/config'

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 175.216 175.552" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="wa-blog-cta" x1="85.915" x2="86.535" y1="32.567" y2="137.092" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#57d163" />
          <stop offset="1" stopColor="#23b33a" />
        </linearGradient>
      </defs>
      <path d="M87.184 25c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535L26 148.17l30.498-7.999a61.1 61.1 0 0 0 30.666 8.21h.024c33.733 0 61.166-27.423 61.178-61.13.012-16.328-6.349-31.666-17.895-43.21S103.517 25 87.184 25" fill="url(#wa-blog-cta)" />
      <path d="M122.098 104.705c-1.624-2.083-3.497-2.083-4.06-2.083-1.054 0-2.083.04-3.173.04-1.09 0-2.866-.41-4.368-2.083-1.502-1.673-5.723-5.59-5.723-13.45s5.86-9.854 6.68-11.12c.82-1.265 1.09-2.083.546-3.173-.546-1.09-4.914-11.847-6.734-16.215-1.773-4.26-3.587-3.68-4.914-3.75-1.273-.065-2.73-.079-4.187-.079-1.456 0-3.82.546-5.82 2.73-2 2.183-7.634 7.46-7.634 18.19s7.814 21.1 8.906 22.556c1.09 1.456 15.338 24.38 37.726 33.22 5.27 2.083 9.38 3.33 12.583 4.26 5.29 1.54 10.107 1.323 13.913.8 4.245-.585 13.07-5.34 14.916-10.5 1.845-5.16 1.845-9.58 1.3-10.5-.546-.92-2-1.456-4.187-2.546-2.186-1.09-12.943-6.367-14.94-7.093-1.998-.726-3.45-.546-4.74 1.09" fill="#fff" />
    </svg>
  )
}

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  return {
    title: post ? `${post.title} | MS Autos Blog` : 'Blog | MS Autos',
    description: post?.excerpt ?? '',
  }
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3)

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-24 text-center">
          <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
          <Button asChild><Link href="/blog">Back to Blog</Link></Button>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <article className="max-w-3xl mx-auto">
          {/* Back */}
          <div className="container mx-auto px-4 pt-8">
            <Link href="/blog" className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>

          {/* Hero Image */}
          <div className="w-full h-72 md:h-96 overflow-hidden">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          {/* Content */}
          <div className="container mx-auto px-4 py-12">
            <span className="inline-block text-xs bg-primary/15 text-primary px-3 py-1 rounded-full mb-4">
              {post.category}
            </span>

            <h1 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-6 text-muted-foreground border-b border-border pb-8 mb-8">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {post.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </div>
              <Button variant="ghost" size="sm" className="ml-auto">
                <Share2 className="w-4 h-4" />
              </Button>
            </div>

            {/* Article Body */}
            <div className="space-y-4">
              {post.content.split('\n\n').map((block, i) => {
                if (block.startsWith('## ')) {
                  return (
                    <h2 key={i} className="text-2xl font-bold mt-8 mb-2 text-foreground">
                      {block.replace('## ', '')}
                    </h2>
                  )
                }
                if (block.startsWith('- ')) {
                  return (
                    <ul key={i} className="list-disc list-inside space-y-1 pl-2">
                      {block.split('\n').map((item, j) => (
                        <li key={j} className="text-muted-foreground">{item.replace('- ', '')}</li>
                      ))}
                    </ul>
                  )
                }
                return (
                  <p key={i} className="text-muted-foreground leading-relaxed">{block}</p>
                )
              })}
            </div>

            {/* CTA */}
            <div className="bg-primary/10 rounded-xl p-8 mt-16 text-center">
              <h3 className="text-2xl font-bold mb-3">Have Questions?</h3>
              <p className="text-muted-foreground mb-6">
                Chat with our team for personalized advice and expert guidance.
              </p>
              <Button asChild className="bg-[#25D366] hover:bg-[#20ba5a] text-white">
                <a
                  href={whatsappUrl(`Hi MS Autos, I read your article on "${post.title}" and have a question`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  Chat with Our Experts
                </a>
              </Button>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        <section className="bg-muted/30 py-16 mt-8">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-8 text-center">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link key={r.id} href={`/blog/${r.slug}`} className="group">
                  <div className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary transition hover:shadow-md">
                    <div className="h-44 overflow-hidden">
                      <img
                        src={r.image}
                        alt={r.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-xs bg-primary/15 text-primary px-2 py-0.5 rounded-full">{r.category}</span>
                      <h3 className="font-bold mt-2 mb-1 group-hover:text-primary transition line-clamp-2">{r.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{r.excerpt}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
