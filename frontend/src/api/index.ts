// API service for communicating with the backend

import type { Category, ExpenseCode, ExpenseCodeCreate } from '../types'

const API_BASE_URL = 'http://localhost:8000'

export const api = {
  // Fetch all categories
  async getCategories(): Promise<Category[]> {
    const response = await fetch(`${API_BASE_URL}/categories`)
    if (!response.ok) {
      throw new Error('Failed to fetch categories')
    }
    return response.json()
  },

  // Fetch expense codes for a specific category
  async getCategoryCodes(categoryId: number): Promise<ExpenseCode[]> {
    const response = await fetch(`${API_BASE_URL}/categories/${categoryId}/codes`)
    if (!response.ok) {
      throw new Error('Failed to fetch expense codes')
    }
    return response.json()
  },

  // Add a new expense code to a category
  async addExpenseCode(categoryId: number, codeData: ExpenseCodeCreate): Promise<ExpenseCode> {
    const response = await fetch(`${API_BASE_URL}/categories/${categoryId}/codes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(codeData)
    })
    if (!response.ok) {
      throw new Error('Failed to add expense code')
    }
    return response.json()
  }
}
