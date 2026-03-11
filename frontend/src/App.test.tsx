/**
 * Frontend Tests for Archa Expense Management
 */

import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { CategoryList } from './components/CategoryList'

// Mock data
const mockCategories = [
  { id: 1, name: 'Travel' },
  { id: 2, name: 'Office Supplies' },
  { id: 3, name: 'Software & Subscriptions' }
]

describe('CategoryList Component', () => {
  /**
   * Basic test to verify that the CategoryList component renders correctly.
   * This tests that the title and category names are displayed.
   */
  it('renders the title and category names', () => {
    const mockOnSelect = vi.fn()

    render(<CategoryList categories={mockCategories} selectedCategoryId={null} onSelectCategory={mockOnSelect} />)

    // Check that the title renders
    expect(screen.getByText('Expense Categories')).toBeInTheDocument()

    // Check that all category names are rendered
    expect(screen.getByText('Travel')).toBeInTheDocument()
    expect(screen.getByText('Office Supplies')).toBeInTheDocument()
    expect(screen.getByText('Software & Subscriptions')).toBeInTheDocument()
  })

  it('highlights the selected category', () => {
    const mockOnSelect = vi.fn()

    render(<CategoryList categories={mockCategories} selectedCategoryId={2} onSelectCategory={mockOnSelect} />)

    // The selected category should have the 'selected' class
    const selectedItem = screen.getByTestId('category-2')
    expect(selectedItem).toHaveClass('selected')

    // Other categories should not have the 'selected' class
    const unselectedItem = screen.getByTestId('category-1')
    expect(unselectedItem).not.toHaveClass('selected')
  })

  it('calls onSelectCategory when a category is clicked', () => {
    const mockOnSelect = vi.fn()

    render(<CategoryList categories={mockCategories} selectedCategoryId={null} onSelectCategory={mockOnSelect} />)

    // Click on a category
    screen.getByText('Travel').click()

    // Verify the callback was called with the correct category
    expect(mockOnSelect).toHaveBeenCalledTimes(1)
    expect(mockOnSelect).toHaveBeenCalledWith({ id: 1, name: 'Travel' })
  })
})
