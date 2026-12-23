import {useField} from '../hooks/index.js'
import { useNavigate } from "react-router"

const CreateNew = ({ addAnecdote }) => {
  const content = useField('text') //default is text
  const author = useField()
  const info = useField()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    addAnecdote({ content: content.value, author: author.value, info: info.value, votes: 0 })
    navigate("/")
  }

  return (
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handleSubmit}>
        <div>
          content
          <input {...content}/>
        </div>
        <div>
          author
          <input {...author}/>
        </div>
        <div>
          url for more info
          <input {...info}/>
        </div>
        <button>create</button>
      </form>
    </div>
  )
}

export default CreateNew
