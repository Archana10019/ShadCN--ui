import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ImageSlideshow() {
  const images = [
    "https://via.placeholder.com/400x200?text=Image+1",
    "https://www.realsimple.com/thmb/1cdLCO_dinlj2kL8PwVrZtrzET4=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/PositivityQuotes_Dali-ba227764d6824b7e90b3971fcc83e7a0.png",
    "https://img.freepik.com/premium-vector/never-stop-doing-your-best-motivational-quotes_571623-12.jpg",
  ]

  const [index, setIndex] = useState(0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Image Slideshow</CardTitle>
      </CardHeader>

      <CardContent className="text-center space-y-3">
        <img src={images[index]} className="mx-auto rounded" />
        <div className="flex justify-center gap-2">
          <Button
            variant="outline"
            onClick={() =>
              setIndex((index + images.length - 1) % images.length)
            }
          >
            Previous
          </Button>
          <Button onClick={() => setIndex((index + 1) % images.length)}>
            Next
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
