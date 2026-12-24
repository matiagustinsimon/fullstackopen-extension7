import {useField} from '../hooks/index.js'
import { useNavigate } from "react-router"

const CreateNew = ({ addAnecdote }) => {
  const content = useField('text') //default is text
  const author = useField('text')
  const info = useField('text')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    addAnecdote({ content: content.value, author: author.value, info: info.value, votes: 0 })
    navigate("/")
  }

  const {reset: contentReset, ...inputContent} = content
  const {reset: authorReset, ...inputAuthor} = author
  const {reset: infoReset, ...inputInfo } = info

  const handleReset = () => {
    contentReset()
    authorReset()
    infoReset()
  }

  return (
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handleSubmit}>
        <div>
          content
          <input {...inputContent}/>
        </div>
        <div>
          author
          <input {...inputAuthor}/>
        </div>
        <div>
          url for more info
          <input {...inputInfo}/>
        </div>
        <button>create</button>
        <button type='button' onClick={handleReset}>reset</button>
      </form>
    </div>
  )
}

export default CreateNew
