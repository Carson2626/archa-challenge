// Main App component

import { useState, useEffect } from 'react'
import type { Category, ExpenseCode, ExpenseCodeCreate } from './types'
import { api } from './api'
import { CategoryList } from './components/CategoryList'
import { ExpenseCodeList } from './components/ExpenseCodeList'
import { AddExpenseCodeForm } from './components/AddExpenseCodeForm'
import './App.css'

function App() {
  // State management
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [expenseCodes, setExpenseCodes] = useState<ExpenseCode[]>([])
  const [loadingCategories, setLoadingCategories] = useState(true)
  const [loadingCodes, setLoadingCodes] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true)
        const data = await api.getCategories()
        setCategories(data)
      } catch (err) {
        setError('Failed to load categories. Please ensure the backend is running.')
      } finally {
        setLoadingCategories(false)
      }
    }

    fetchCategories()
  }, [])

  // Fetch expense codes when category changes
  useEffect(() => {
    if (!selectedCategory) {
      setExpenseCodes([])
      return
    }

    const fetchCodes = async () => {
      try {
        setLoadingCodes(true)
        const data = await api.getCategoryCodes(selectedCategory.id)
        setExpenseCodes(data)
      } catch (err) {
        setError('Failed to load expense codes.')
      } finally {
        setLoadingCodes(false)
      }
    }

    fetchCodes()
  }, [selectedCategory])

  // Handle category selection
  const handleSelectCategory = (category: Category) => {
    setSelectedCategory(category)
    setError(null)
  }

  // Handle adding new expense code
  const handleAddExpenseCode = async (data: ExpenseCodeCreate) => {
    if (!selectedCategory) return

    setIsSubmitting(true)
    try {
      const newCode = await api.addExpenseCode(selectedCategory.id, data)
      setExpenseCodes((prev) => [...prev, newCode])
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Archa Expense Management</h1>
      </header>

      <main>
        {error && <div className="error-banner">{error}</div>}

        <div className="content">
          {/* Categories Section */}
          <section className="categories-section">
            {loadingCategories ? (
              <p className="loading">Loading...</p>
            ) : (
              <CategoryList categories={categories} selectedCategoryId={selectedCategory?.id ?? null} onSelectCategory={handleSelectCategory} />
            )}
          </section>

          {/* Detail Section */}
          <section className="detail-section">
            {selectedCategory ? (
              <>
                {loadingCodes ? (
                  <p className="loading">Loading...</p>
                ) : (
                  <>
                    <ExpenseCodeList codes={expenseCodes} categoryName={selectedCategory.name} />
                    <AddExpenseCodeForm categoryName={selectedCategory.name} onSubmit={handleAddExpenseCode} isSubmitting={isSubmitting} />
                  </>
                )}
              </>
            ) : (
              <p className="select-prompt">Select a category to view its expense codes</p>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
