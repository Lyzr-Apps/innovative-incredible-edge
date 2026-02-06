'use client'

import { useState, useEffect, useRef } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FaHandSparkles } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import { AiOutlineLoading3Quarters } from 'react-icons/ai'

// TypeScript interfaces based on expected agent response structure
interface GreetingResult {
  greeting_message: string
  salutation: string
  user_name: string
  time_of_day: string
}

interface GreetingResponse {
  status: 'success' | 'error'
  result: GreetingResult
  metadata?: {
    agent_name?: string
    timestamp?: string
  }
}

// Agent configuration
const GREETING_AGENT_ID = '6985f97c276124fcff3c3405'

export default function Home() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState<GreetingResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showGreeting, setShowGreeting] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-focus on input field on load
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleGetGreeting = async () => {
    if (!name.trim()) {
      setError('Please enter your name')
      return
    }

    setLoading(true)
    setError(null)
    setShowGreeting(false)

    try {
      const result = await callAIAgent(
        `Generate a personalized greeting for ${name.trim()}`,
        GREETING_AGENT_ID
      )

      if (result.success && result.response.status === 'success') {
        const greetingData = result.response.result as GreetingResult
        setGreeting(greetingData)
        setShowGreeting(true)
      } else {
        setError(result.response.message || 'Failed to generate greeting')
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setName('')
    setGreeting(null)
    setShowGreeting(false)
    setError(null)
    inputRef.current?.focus()
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !loading) {
      handleGetGreeting()
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Gradient Background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(135deg, hsl(230 50% 95%) 0%, hsl(260 45% 94%) 40%, hsl(220 50% 95%) 70%, hsl(200 45% 94%) 100%)',
        }}
      />

      {/* Main Content Container */}
      <div className="flex items-center justify-center min-h-screen px-4 py-12">
        <div className="w-full max-w-xl">
          {/* Header Section */}
          <div className="text-center mb-8 space-y-3">
            <div className="flex items-center justify-center gap-3 mb-2">
              <FaHandSparkles className="text-5xl" style={{ color: 'hsl(230 85% 55%)' }} />
              <h1
                className="text-5xl font-bold"
                style={{
                  color: 'hsl(222 84% 5%)',
                  letterSpacing: '-0.01em',
                  lineHeight: '1.55',
                }}
              >
                GreetBot
              </h1>
            </div>
            <p
              className="text-lg"
              style={{
                color: 'hsl(220 30% 45%)',
                letterSpacing: '-0.01em',
              }}
            >
              Your personal greeting companion
            </p>
          </div>

          {/* Glass Card Container */}
          <Card
            className="border overflow-hidden shadow-2xl"
            style={{
              backgroundColor: 'hsla(220 40% 99% / 0.75)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              borderRadius: '0.875rem',
              border: '1px solid rgba(255, 255, 255, 0.18)',
            }}
          >
            <CardHeader className="pb-4">
              <CardTitle
                className="text-2xl font-semibold text-center"
                style={{
                  color: 'hsl(222 84% 5%)',
                  letterSpacing: '-0.01em',
                }}
              >
                Get Your Personalized Greeting
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Name Input Field */}
              <div className="space-y-2">
                <Input
                  ref={inputRef}
                  type="text"
                  placeholder="Enter your name..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={loading}
                  className="h-12 text-base"
                  style={{
                    backgroundColor: 'hsl(220 40% 99%)',
                    borderColor: 'hsl(220 35% 90%)',
                    borderRadius: '0.875rem',
                    color: 'hsl(222 84% 5%)',
                  }}
                />
              </div>

              {/* Get Greeting Button */}
              <Button
                onClick={handleGetGreeting}
                disabled={loading || !name.trim()}
                className="w-full h-12 text-base font-medium shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
                style={{
                  backgroundColor: 'hsl(230 85% 55%)',
                  color: 'hsl(0 0% 100%)',
                  borderRadius: '0.875rem',
                }}
              >
                {loading ? (
                  <>
                    <AiOutlineLoading3Quarters className="animate-spin text-xl" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <HiSparkles className="text-xl" />
                    <span>Get Greeting</span>
                  </>
                )}
              </Button>

              {/* Error Message */}
              {error && (
                <div
                  className="p-4 rounded-lg text-sm"
                  style={{
                    backgroundColor: 'hsl(0 84% 95%)',
                    color: 'hsl(0 84% 40%)',
                    borderRadius: '0.875rem',
                  }}
                >
                  {error}
                </div>
              )}

              {/* Greeting Response Card */}
              {showGreeting && greeting && (
                <div
                  className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{
                    animation: 'fadeIn 500ms ease-in-out',
                  }}
                >
                  <Card
                    className="border shadow-lg"
                    style={{
                      backgroundColor: 'hsl(220 40% 99%)',
                      borderColor: 'hsl(220 35% 90%)',
                      borderRadius: '0.875rem',
                    }}
                  >
                    <CardContent className="p-6 space-y-4">
                      {/* Salutation */}
                      <div className="text-center">
                        <p
                          className="text-sm font-medium uppercase tracking-wide mb-2"
                          style={{
                            color: 'hsl(230 85% 55%)',
                            letterSpacing: '0.05em',
                          }}
                        >
                          {greeting.salutation}
                        </p>
                        <div
                          className="w-16 h-1 mx-auto rounded-full"
                          style={{
                            backgroundColor: 'hsl(230 85% 55%)',
                          }}
                        />
                      </div>

                      {/* Greeting Message */}
                      <p
                        className="text-xl font-medium text-center leading-relaxed"
                        style={{
                          color: 'hsl(222 84% 5%)',
                          letterSpacing: '-0.01em',
                          lineHeight: '1.55',
                        }}
                      >
                        {greeting.greeting_message}
                      </p>

                      {/* User Info */}
                      <div
                        className="flex items-center justify-center gap-3 pt-2 text-sm"
                        style={{
                          color: 'hsl(220 30% 45%)',
                        }}
                      >
                        <span>
                          Greeted: <strong>{greeting.user_name}</strong>
                        </span>
                        <span>•</span>
                        <span>Time: {greeting.time_of_day}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Reset Link */}
              {greeting && (
                <div className="text-center pt-2">
                  <button
                    onClick={handleReset}
                    className="text-sm font-medium hover:underline transition-all duration-200"
                    style={{
                      color: 'hsl(230 85% 55%)',
                    }}
                  >
                    Try another name
                  </button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Footer Info */}
          <div className="text-center mt-6">
            <p
              className="text-xs"
              style={{
                color: 'hsl(220 30% 45%)',
              }}
            >
              Powered by Greeting Agent • Time-aware greetings
            </p>
          </div>
        </div>
      </div>

      {/* Fade-in animation keyframes */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
