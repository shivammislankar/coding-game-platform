import { type NextRequest, NextResponse } from "next/server"

const JUDGE0_API_URL =
  process.env.NEXT_PUBLIC_JUDGE0_API_URL || "https://judge0-ce.p.rapidapi.com"
const JUDGE0_API_KEY = process.env.NEXT_PUBLIC_JUDGE0_API_KEY

export interface CodeSubmission {
  source_code: string
  language_id: number
  stdin?: string
  expected_output?: string
}

export interface CodeResult {
  stdout: string | null
  stderr: string | null
  compile_output: string | null
  status: {
    id: number
    description: string
  }
  time: string | null
  memory: number | null
}

export async function POST(request: NextRequest) {
  try {
    if (!JUDGE0_API_KEY) {
      return NextResponse.json(
        { error: "Judge0 API key not configured" },
        { status: 500 }
      )
    }

    const submission: CodeSubmission = await request.json()

    // Submit code to Judge0 API
    const submitResponse = await fetch(
      `${JUDGE0_API_URL}/submissions?base64_encoded=false&wait=true`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-RapidAPI-Key": JUDGE0_API_KEY,
          "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
        },
        body: JSON.stringify(submission),
      }
    )

    if (!submitResponse.ok) {
      const errorText = await submitResponse.text()
      return NextResponse.json({ error: errorText }, { status: submitResponse.status })
    }

    const result: CodeResult = await submitResponse.json()
    return NextResponse.json(result)
  } catch (error) {
    console.error("Code execution error:", error)
    return NextResponse.json(
      { error: "Failed to execute code" },
      { status: 500 }
    )
  }
}
