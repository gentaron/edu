import { notFound, permanentRedirect } from "next/navigation"
import {
  ALL_STORIES,
  CHAPTERS,
  EDUTEXT_DOCUMENTS,
  getStoryBySlug,
  getStoryTextAsync,
  getStoriesByChapter,
  getAdjacentStories,
} from "@/domains/stories/stories.meta"
import snapshot from "@/domains/stories/edutext-snapshot.json"
import { ALL_ENTRIES } from "@/domains/wiki/wiki.data"
import { pageOf, portraitForPage } from "@/app/api/characters/graph"
import { isStorageAvailable } from "@/platform/storage"
import { ReferenceReader, StoryReaderUI } from "./_components/story-reader-ui"

export function generateStaticParams() {
  return [...ALL_STORIES, ...EDUTEXT_DOCUMENTS].map(({ slug }) => ({ slug }))
}

const guides: Readonly<Record<string, string[] | undefined>> = snapshot.storyGuides

async function loadStory(slug: string, lang: "ja" | "en") {
  if (!isStorageAvailable) return []
  try {
    const text = await getStoryTextAsync(slug, lang)
    return text.split(/\r?\n/).filter((line) => line.trim().length > 0)
  } catch {
    return []
  }
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const document = EDUTEXT_DOCUMENTS.find((item) => item.slug === slug)
  if (document) {
    return <ReferenceReader document={document} text={snapshot.documents[document.slug]} />
  }

  const story = getStoryBySlug(slug)
  if (!story) {
    const legacy = ALL_STORIES.find(({ fileName, fileNameAlt }) =>
      [fileName, fileNameAlt].some(
        (file) =>
          file.toLowerCase().replace(/\.txt$/, "") === slug.toLowerCase().replace(/\.txt$/, "")
      )
    )
    if (legacy) permanentRedirect(`/story/${legacy.slug}`)
    notFound()
  }

  const [paragraphsJa, paragraphsEn] = await Promise.all([
    loadStory(slug, "ja"),
    loadStory(slug, "en"),
  ])
  const relatedIds = new Set(story.relatedEntries.map(pageOf))
  const relatedEntries = ALL_ENTRIES.filter((e) => relatedIds.has(e.id)).map(({ id, name }) => ({
    id,
    name,
    portrait: portraitForPage(id),
  }))
  const chapter = CHAPTERS.find((item) => item.id === story.chapter)
  const chapterStories = getStoriesByChapter(story.chapter)
  const { prev, next } = getAdjacentStories(story)

  const guide = guides[slug]

  return (
    <StoryReaderUI
      story={story}
      paragraphsJa={paragraphsJa}
      paragraphsEn={paragraphsEn}
      guide={guide?.[0] && guide[1] ? [guide[0], guide[1]] : undefined}
      sourceBase={`https://github.com/gentaron/edutext/blob/${snapshot.sourceCommit}/`}
      chapter={chapter}
      chapterStories={chapterStories}
      storyIndex={chapterStories.findIndex((item) => item.slug === slug)}
      prev={prev ?? null}
      next={next ?? null}
      relatedEntries={relatedEntries}
    />
  )
}
