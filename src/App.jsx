import './App.css'
import Button from '../src/components/ui/Button'
import Eyebrow from './components/ui/Eyebrow'

function App() {

  return (

  <div className="p-16">
<Button size="sm" className="bg-golden-yellow-80 hover:bg-golden-yellow">
  تسجيل دخول
</Button>
<Eyebrow color="var(--secondary-blue)">
</Eyebrow>
  </div>
  )
}

export default App
