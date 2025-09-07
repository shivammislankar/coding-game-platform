"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Play, RotateCcw, Lightbulb, CheckCircle, XCircle } from "lucide-react"
import { executeCode, LANGUAGE_IDS, type CodeResult } from "@/lib/judge0"

interface CodeEditorProps {
  initialCode?: string
  language?: "javascript" | "python"
  expectedOutput?: string
  onSuccess?: () => void
  challenge?: {
    title: string
    description: string
    hint?: string
  }
}

export function CodeEditor({
  initialCode = "",
  language = "javascript",
  expectedOutput,
  onSuccess,
  challenge,
}: CodeEditorProps) {
  const [code, setCode] = useState(initialCode)
  const [output, setOutput] = useState<string>("")
  const [error, setError] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const runCode = async () => {
    if (!code.trim()) {
      setError("Please write some code first!")
      return
    }

    setLoading(true)
    setOutput("")
    setError("")
    setIsSuccess(false)

    try {
      const result: CodeResult = await executeCode({
        source_code: code,
        language_id: LANGUAGE_IDS[language],
      })

      if (result.stderr) {
        setError(result.stderr)
      } else if (result.compile_output) {
        setError(result.compile_output)
      } else if (result.stdout) {
        setOutput(result.stdout)

        // Check if output matches expected result
        if (expectedOutput && result.stdout.trim() === expectedOutput.trim()) {
          setIsSuccess(true)
          onSuccess?.()
        }
      } else {
        setOutput("Code ran successfully but produced no output.")
      }
    } catch (err) {
      setError("Failed to run code. Please try again!")
    } finally {
      setLoading(false)
    }
  }

  const resetCode = () => {
    setCode(initialCode)
    setOutput("")
    setError("")
    setIsSuccess(false)
    setShowHint(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      e.preventDefault()
      const textarea = textareaRef.current
      if (textarea) {
        const start = textarea.selectionStart
        const end = textarea.selectionEnd
        const newCode = code.substring(0, start) + "  " + code.substring(end)
        setCode(newCode)

        // Set cursor position after the inserted spaces
        setTimeout(() => {
          textarea.selectionStart = textarea.selectionEnd = start + 2
        }, 0)
      }
    }
  }

  return (
    <div className="space-y-4">
      {challenge && (
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              {challenge.title}
              {isSuccess && <CheckCircle className="w-5 h-5 text-primary" />}
            </CardTitle>
            <p className="text-muted-foreground">{challenge.description}</p>
          </CardHeader>
        </Card>
      )}

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Code Editor */}
        <Card className="border-2 border-secondary/20">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Code Editor</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {language === "javascript" ? "JavaScript" : "Python"}
                </Badge>
                {challenge?.hint && (
                  <Button variant="outline" size="sm" onClick={() => setShowHint(!showHint)} className="text-xs">
                    <Lightbulb className="w-3 h-3 mr-1" />
                    Hint
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {showHint && challenge?.hint && (
              <Alert className="border-accent/50 bg-accent/5">
                <Lightbulb className="h-4 w-4 text-accent" />
                <AlertDescription className="text-sm">{challenge.hint}</AlertDescription>
              </Alert>
            )}

            <div className="relative">
              <textarea
                ref={textareaRef}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full h-64 p-4 bg-input border border-border rounded-xl font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={`Write your ${language} code here...`}
                spellCheck={false}
              />
              <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">Press Tab for indentation</div>
            </div>

            <div className="flex gap-2">
              <Button onClick={runCode} disabled={loading} className="flex-1 rounded-xl">
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Running...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Run Code
                  </>
                )}
              </Button>
              <Button variant="outline" onClick={resetCode} className="rounded-xl bg-transparent">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Output Panel */}
        <Card className="border-2 border-accent/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              Output
              {isSuccess && <CheckCircle className="w-5 h-5 text-primary" />}
              {error && <XCircle className="w-5 h-5 text-destructive" />}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="min-h-64 p-4 bg-input border border-border rounded-xl font-mono text-sm">
              {loading ? (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <Loader2 className="w-6 h-6 animate-spin mr-2" />
                  Running your code...
                </div>
              ) : error ? (
                <div className="text-destructive whitespace-pre-wrap">{error}</div>
              ) : output ? (
                <div className="whitespace-pre-wrap">
                  {output}
                  {isSuccess && (
                    <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-lg text-primary">
                      🎉 Great job! Your code works perfectly!
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-muted-foreground italic">Click "Run Code" to see the output here...</div>
              )}
            </div>

            {expectedOutput && (
              <div className="mt-4 p-3 bg-muted/50 rounded-xl">
                <p className="text-sm font-medium mb-2">Expected Output:</p>
                <code className="text-sm font-mono">{expectedOutput}</code>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
