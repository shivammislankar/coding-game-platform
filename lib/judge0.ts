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

export const LANGUAGE_IDS = {
  javascript: 63,
  python: 71,
  scratch: 63, // We'll use JavaScript for Scratch-like blocks
} as const

export async function executeCode(submission: CodeSubmission): Promise<CodeResult> {
  try {
    const response = await fetch("/api/execute-code", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(submission),
    })

    if (!response.ok) {
      throw new Error("Failed to submit code")
    }

    const result = await response.json()
    return result
  } catch (error) {
    console.error("Code execution error:", error)
    throw error
  }
}
