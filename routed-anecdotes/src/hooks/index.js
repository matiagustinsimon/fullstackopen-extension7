import { useState, useEffect } from 'react'
import anecdoteService from '../services/anecdotes.js'

export const useField = (type='text') => {
  const [value, setValue] = useState('')

  const onChange = (event) => {
    setValue(event.target.value)
  }
  const reset = () => {
    setValue('')
  }

  return {
    type,
    value,
    onChange,
    reset
  }
}

export const useAnecdotes = () => {
  const [anecdotes, setAnecdotes] = useState([])
  useEffect(() => {
    anecdoteService.getAll().then(data => setAnecdotes(data))
  }, [])
  const addAnecdote = async (anecdote) => {
    const newAnecdote = await anecdoteService.createNew(anecdote)
    setAnecdotes(anecdotes.concat(newAnecdote))
  }

  return {
    anecdotes,
    addAnecdote,
  }
}