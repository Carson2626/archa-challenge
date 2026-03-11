// AddExpenseCodeForm component - form to add new expense codes

import React, { useState } from 'react'
import type { ExpenseCodeCreate } from '../types'

interface AddExpenseCodeFormProps {
  categoryName: string
  onSubmit: (data: ExpenseCodeCreate) => Promise<void>
  isSubmitting: boolean
}

export const AddExpenseCodeForm: React.FC<AddExpenseCodeFormProps> = ({ categoryName, onSubmit, isSubmitting }) => {
  const [code, setCode] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!code.trim()) {
      setError('Code is required')
      return
    }

    try {
      await onSubmit({
        code: code.trim(),
        description: description.trim() || undefined
      })
      // Clear form on success
      setCode('')
      setDescription('')
    } catch (err) {
      setError('Failed to add expense code. Please try again.')
    }
  }

  return (
    <div className="add-expense-code-form">
      <h3>Add New Expense Code to {categoryName}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="code">Code *</label>
          <input
            type="text"
            id="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={`e.g., ${categoryName.substring(0, 3).toUpperCase()}-001`}
            disabled={isSubmitting}
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={`e.g., ${categoryName} expense`}
            disabled={isSubmitting}
          />
        </div>
        {error && <p className="error-message">{error}</p>}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Adding...' : 'Add Expense Code'}
        </button>
      </form>
    </div>
  )
}
