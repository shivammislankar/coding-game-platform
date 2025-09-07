"use client"

import { useState } from "react"
import { CodeEditor } from "./code-editor"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code, Sparkles, BookOpen } from "lucide-react"

const codeExamples = {
  javascript: {
    hello: 'console.log("Hello, CodeQuest!");',
    math: 'let x = 5;\nlet y = 10;\nconsole.log("Sum:", x + y);',
    loop: 'for (let i = 1; i <= 5; i++) {\n  console.log("Count:", i);\n}',
    function: 'function greet(name) {\n  return "Hello, " + name + "!";\n}\n\nconsole.log(greet("Coder"));',
  },
  python: {
    hello: 'print("Hello, CodeQuest!")',
    math: 'x = 5\ny = 10\nprint("Sum:", x + y)',
    loop: 'for i in range(1, 6):\n    print("Count:", i)',
    function: 'def greet(name):\n    return f"Hello, {name}!"\n\nprint(greet("Coder"))',
  },
}

export function CodePlayground() {
  const [language, setLanguage] = useState<"javascript" | "python">("javascript")
  const [code, setCode] = useState(codeExamples.javascript.hello)

  const loadExample = (example: keyof typeof codeExamples.javascript) => {
    setCode(codeExamples[language][example])
  }

  return (
    <div className="space-y-6">
      <Card className="border-2 border-accent/20">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
              <Code className="w-6 h-6 text-accent" />
            </div>
            <div>
              <CardTitle className="text-2xl">Code Playground</CardTitle>
              <CardDescription>
                Experiment with code and see what happens! Try different examples or write your own.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Language & Examples Sidebar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Examples
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs value={language} onValueChange={(value) => setLanguage(value as "javascript" | "python")}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                <TabsTrigger value="python">Python</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start rounded-xl bg-transparent"
                onClick={() => loadExample("hello")}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Hello World
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start rounded-xl bg-transparent"
                onClick={() => loadExample("math")}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Math Operations
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start rounded-xl bg-transparent"
                onClick={() => loadExample("loop")}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Loops
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start rounded-xl bg-transparent"
                onClick={() => loadExample("function")}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Functions
              </Button>
            </div>

            <div className="pt-4 border-t">
              <Badge variant="secondary" className="w-full justify-center">
                Free Experimentation Mode
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Code Editor */}
        <div className="lg:col-span-3">
          <CodeEditor
            initialCode={code}
            language={language}
            key={`${language}-${code}`} // Force re-render when code changes
          />
        </div>
      </div>
    </div>
  )
}
