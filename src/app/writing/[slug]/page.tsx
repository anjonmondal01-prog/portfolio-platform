import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { readBySlug } from '@/lib/cms'
import { richTextToPlainText } from '@/lib/plain-text'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import { JsonLd } from '@/components/json-ld'
export const dynamic = 'force-dynamic'
type Article = { title: string; slug: string; excerpt?: string; content?: unknown; mdx?: string; category?: string; tags?: { tag: string }[]; references?: { citation?: string; url?: string }[]; seoTitle?: string; seoDescription?: string }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const article = await readBySlug<Article>('articles', slug); return article ? { title: article.seoTitle || article.title, description: article.seoDescription || article.excerpt } : { title: 'Article' } }
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const article = await readBySlug<Article>('articles', slug); if (!article) notFound(); return <><JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: article.seoDescription || article.excerpt, mainEntityOfPage: `${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'}/writing/${slug}` }}/><header className="page-header"><Link className="eyebrow" href="/writing">Writing / {article.category || 'Field note'}</Link><h1>{article.title}</h1><p>{article.excerpt}</p><div className="detail-meta">{article.tags?.map(({ tag }) => <span key={tag}>{tag}</span>)}</div></header><article className="detail-copy">{article.mdx ? <MDXRemote source={article.mdx} options={{ mdxOptions: { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] } }}/> : <p>{richTextToPlainText(article.content)}</p>}{article.references?.map((ref, i) => <p key={i}>{ref.url ? <a href={ref.url} rel="noreferrer">{ref.citation || ref.url} ↗</a> : ref.citation}</p>)}</article></> }
