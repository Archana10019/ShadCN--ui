import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export default function FeedbackForm() {
  const [form, setForm] = useState({ name: "", email: "", feedback: "" })
  const [data, setData] = useState(null)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Feedback Form</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <Input
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <Textarea
          placeholder="Feedback"
          onChange={(e) => setForm({ ...form, feedback: e.target.value })}
        />
        <Button onClick={() => setData(form)}>Submit</Button>

        {data && (
          <div className="text-sm">
            <p>Name: {data.name}</p>
            <p>Email: {data.email}</p>
            <p>Feedback: {data.feedback}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
