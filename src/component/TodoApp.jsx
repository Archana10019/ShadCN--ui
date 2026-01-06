import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

export default function TodoApp() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Todo App</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex gap-2">
          <Input
            placeholder="New todo"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          <Button
            onClick={() => {
              if (!todo) return
              setTodos([...todos, { text: todo, done: false }])
              setTodo("")
            }}
          >
            Add
          </Button>
        </div>

        {todos.map((t, i) => (
          <div key={i} className="flex items-center gap-2">
            <Checkbox
              checked={t.done}
              onCheckedChange={() => {
                const copy = [...todos]
                copy[i].done = !copy[i].done
                setTodos(copy)
              }}
            />
            <span className={t.done ? "line-through text-muted-foreground" : ""}>
              {t.text}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
