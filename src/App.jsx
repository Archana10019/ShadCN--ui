
import { Button } from "./components/ui/button"
import ImageSlideshow from "./component/ImgSlideShow"
import FeedbackForm from "./component/FeebackFrom"
import TodoApp from "./component/TodoApp"
function App(){
 return(<>

 <div className="min-h-screen bg-muted p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-center">
          Shadcn UI Practice Apps
        </h1>

        <FeedbackForm />
        <ImageSlideshow />
        <TodoApp />
      </div>
    </div>

  </>
 )
}
export default App
