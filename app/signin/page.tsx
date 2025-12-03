"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import AuthForm from "@/components/auth-form"

export default function SignInPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSignIn = async (email: string, password: string) => {
    setIsLoading(true)
    setError("")

    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      console.log("[v0] Sign in attempt:", { email })
      router.push("/")
    } catch (err) {
      setError("Failed to sign in. Please try again.")
      console.error("[v0] Sign in error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="flex items-center justify-center px-4 py-16 sm:px-6 lg:px-8 min-h-screen">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <Link href="/" className="flex items-center justify-center gap-2 mb-6">
              <div className="relative w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                L
              </div>
              <div>
                <div className="font-bold text-gray-900 text-sm">LanGeek</div>
                <div className="text-xs text-gray-600">English</div>
              </div>
            </Link>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to your account to continue learning</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {/* Form */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 mb-6">
            <AuthForm type="signin" onSubmit={handleSignIn} isLoading={isLoading} />
          </div>

          {/* Links */}
          <div className="space-y-4">
            <button className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
              Forgot your password?
            </button>

            <div className="text-center">
              <p className="text-gray-600 text-sm">
                Don&apos;t have an account?{" "}
                <Link href="/signup" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                  Create one
                </Link>
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue as guest</span>
            </div>
          </div>

          {/* Continue as Guest */}
          <Link
            href="/"
            className="w-full mt-6 py-2 px-4 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-center"
          >
            Continue as Guest
          </Link>
        </div>
      </div>
    </div>
  )
}
