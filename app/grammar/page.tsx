"use client"

import { useEffect, useState } from "react"
import { fetchCategory } from "@/lib/api"
import type { GrammarTopic } from "@/lib/api"
import Link from "next/link"
import { GrammarTopicCard } from "@/components/grammar-topic-card"
import { HelpCircle, Volume2 } from "lucide-react"

export default function GrammarPage() {
  const [grammar, setGrammar] = useState<GrammarTopic[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadGrammar = async () => {
      try {
        const data = await fetchCategory("grammar")
        setGrammar(data)
      } catch (error) {
        console.error("Failed to load grammar:", error)
      } finally {
        setLoading(false)
      }
    }

    loadGrammar()
  }, [])

  const grammarTopics = [
    {
      title: "Pronouns",
      articleCount: 17,
      description:
        "Pronouns are an essential part of how we talk about people and things. They help us to refer to people and objects without repeating their names.",
      bgColor: "bg-purple-50",
      imageSrc: "/person-walking-a-dog-with-artist-painting-watercol.jpg",
      imageAlt: "Person walking a dog with artist painting illustration",
    },
    {
      title: "Tenses",
      articleCount: 19,
      description:
        "Tenses in English indicate when an action occurs—past, present, or future. They help clarify the timing of events, making communication clear and precise.",
      bgColor: "bg-gray-50",
      imageSrc: "/clock-and-calendar-illustration.jpg",
      imageAlt: "Clock and calendar illustration",
    },
    {
      title: "Nouns",
      articleCount: 16,
      description:
        "Nouns are words that name people, places, things, or ideas. They form the foundation of sentences and are essential for communication.",
      bgColor: "bg-purple-50",
      imageSrc: "/apple-book-person-illustration-with-blocks.jpg",
      imageAlt: "Apple, book, and person illustration with blocks",
    },
    {
      title: "Verbs and Voices",
      articleCount: 22,
      description:
        "Verbs are action words that describe what a subject does, is, or feels. Voice indicates the relationship between the action of a verb and its participants.",
      bgColor: "bg-gray-50",
      imageSrc: "/person-running-and-jumping-action-illustration.jpg",
      imageAlt: "Person running and jumping illustration",
    },
    {
      title: "Moods",
      articleCount: 12,
      description:
        "Grammatical mood is a special feature of the verbs that is used to indicate a modality. Modality represents the attitude of the speaker.",
      bgColor: "bg-purple-50",
      imageSrc: "/three-faces-showing-different-moods-and-emotions.jpg",
      imageAlt: "Faces showing different moods illustration",
    },
    {
      title: "Modals and Semi-modals",
      articleCount: 25,
      description:
        "Modals and semi-modals are special verbs that express ability, necessity, possibility, and more. They help convey mood and nuance in English sentences.",
      bgColor: "bg-gray-50",
      imageSrc: "/traffic-light-and-city-street-intersection.jpg",
      imageAlt: "Traffic light and city illustration",
    },
    {
      title: "Adjectives",
      articleCount: 14,
      description:
        "Adjectives are descriptive words that modify nouns and pronouns. They add detail, color, and specificity to your writing and speech.",
      bgColor: "bg-purple-50",
      imageSrc: "/colorful-shapes-and-descriptive-elements.jpg",
      imageAlt: "Colorful shapes and descriptive elements",
    },
    {
      title: "Adverbs",
      articleCount: 18,
      description:
        "Adverbs modify verbs, adjectives, or other adverbs, describing how, when, where, or to what extent something happens.",
      bgColor: "bg-gray-50",
      imageSrc: "/quickly-slowly-movement-speed-illustration.jpg",
      imageAlt: "Movement and speed illustration",
    },
    {
      title: "Prepositions",
      articleCount: 21,
      description:
        "Prepositions show relationships between nouns, pronouns, and other words in a sentence, often indicating location, time, or direction.",
      bgColor: "bg-purple-50",
      imageSrc: "/objects-in-spatial-relationships-on-under-beside.jpg",
      imageAlt: "Objects showing spatial relationships",
    },
    {
      title: "Conjunctions",
      articleCount: 15,
      description:
        "Conjunctions connect words, phrases, or clauses together, helping to create complex and compound sentences for better flow.",
      bgColor: "bg-gray-50",
      imageSrc: "/chain-links-connecting-puzzle-pieces-together.jpg",
      imageAlt: "Connected elements illustration",
    },
    {
      title: "Articles",
      articleCount: 10,
      description:
        "Articles (a, an, the) are special adjectives used before nouns to specify whether we're talking about something specific or general.",
      bgColor: "bg-purple-50",
      imageSrc: "/the-a-an-letters-with-magnifying-glass.jpg",
      imageAlt: "Articles a an the illustration",
    },
    {
      title: "Determiners",
      articleCount: 13,
      description:
        "Determiners are words placed before nouns to clarify what the noun refers to, including articles, demonstratives, and quantifiers.",
      bgColor: "bg-gray-50",
      imageSrc: "/pointing-fingers-and-selection-indicators.jpg",
      imageAlt: "Pointing and selecting illustration",
    },
    {
      title: "Sentence Structure",
      articleCount: 20,
      description:
        "Sentence structure refers to how words, phrases, and clauses are arranged to create meaningful sentences with proper grammar.",
      bgColor: "bg-purple-50",
      imageSrc: "/building-blocks-stacking-to-form-structure.jpg",
      imageAlt: "Building sentence structure illustration",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        {/* Left decorative plus signs */}
        <div className="absolute left-6 top-12 space-y-4">
          {[...Array(7)].map((_, i) => (
            <div key={`left-${i}`} className="text-blue-400 text-sm">
              +
            </div>
          ))}
        </div>

        {/* Right decorative plus signs */}
        <div className="absolute right-6 top-12 space-y-4">
          {[...Array(7)].map((_, i) => (
            <div key={`right-${i}`} className="text-blue-400 text-sm">
              +
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">English Grammar Lessons</h1>

          {/* Decorative underline */}
          <div className="flex justify-center mb-6">
            <svg width="280" height="20" viewBox="0 0 280 20" fill="none" className="mx-auto">
              <path d="M5 15C70 8 140 5 275 12" stroke="#F97316" strokeWidth="8" strokeLinecap="round" />
              <path d="M5 10C70 3 140 2 275 8" stroke="#FB923C" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>

          <p className="text-lg sm:text-xl text-gray-600 mb-8">
            Start learning English grammar with categorized lessons
          </p>

          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-sm text-gray-500 px-6 py-2 border-t border-b border-gray-200">
            <Link href="/" className="text-blue-600 hover:underline">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900">Grammar</span>
          </div>
        </div>
      </section>

      {/* Grammar Topics Grid */}
      <section className="py-12 relative">
        {/* Right decorative plus signs */}
        <div className="absolute right-6 top-12 space-y-4">
          {[...Array(7)].map((_, i) => (
            <div key={`section-right-${i}`} className="text-blue-400 text-sm">
              +
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grammarTopics.map((topic, index) => (
              <GrammarTopicCard key={`topic-${index}`} {...topic} />
            ))}
          </div>
        </div>
      </section>

      {/* Further Details Section */}
      <section className="py-12 relative">
        {/* Left decorative plus signs */}
        <div className="absolute left-6 top-12 space-y-4">
          {[...Array(7)].map((_, i) => (
            <div key={`cta-left-${i}`} className="text-blue-400 text-sm">
              +
            </div>
          ))}
        </div>

        {/* Right decorative plus signs */}
        <div className="absolute right-6 top-12 space-y-4">
          {[...Array(7)].map((_, i) => (
            <div key={`cta-right-${i}`} className="text-blue-400 text-sm">
              +
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 rounded-3xl p-6 sm:p-12 overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-200/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl" />

            <div className="relative text-center space-y-4 sm:space-y-6">
              <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
                Get further details regarding how the <span className="text-orange-700">English grammar</span> works.
              </h2>

              <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
                Learn about pronunciation concepts and explore frequently asked questions related to grammar and usage.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2 sm:pt-4">
                <Link
                  href="/grammar-faqs"
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-full font-medium hover:bg-blue-50 transition-colors"
                >
                  <HelpCircle className="w-5 h-5" />
                  Grammar FAQs
                </Link>

                <Link
                  href="/pronunciation"
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-full font-medium hover:bg-blue-50 transition-colors"
                >
                  <Volume2 className="w-5 h-5" />
                  Pronunciation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
