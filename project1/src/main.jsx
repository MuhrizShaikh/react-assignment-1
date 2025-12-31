import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

function Heading() {
  return <h1>Hello React</h1>
}

function Paragraph() {
  return <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur eum error, perferendis nihil suscipit qui molestiae incidunt? Ducimus enim libero nihil corporis cum, nesciunt nisi nostrum necessitatibus, harum veniam minus.</p>
}

function Image() {
  return <img src="https://img.freepik.com/premium-vector/blue-car-flat-style-illustration-isolated-white-background_108231-795.jpg?semt=ais_hybrid&w=740&q=80" />
}

function List() {
  return (
    <ul>
      <li>Apple</li>
      <li>Banana</li>
      <li>Orange</li>
    </ul>
  )
}

function Table() {
  return (
    <table border="1">
      <tr>
        <th>Name</th>
        <th>Age</th>
      </tr>
      <tr>
        <td>Alice</td>
        <td>24</td>
      </tr>
      <tr>
        <td>Bob</td>
        <td>28</td>
      </tr>
    </table>
  )
}

function App() {
  return (
    <div>
      <Heading />
      <Paragraph />
      <Image />
      <List />
      <Table />
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
