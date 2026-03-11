// Type definitions for the Expense Management application

export interface Category {
  id: number
  name: string
}

export interface ExpenseCode {
  id: number
  category_id: number
  code: string
  description: string | null
}

export interface ExpenseCodeCreate {
  code: string
  description?: string
}
