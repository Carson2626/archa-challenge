// CategoryList component - displays all expense categories

import React from 'react'
import type { Category } from '../types'

interface CategoryListProps {
  categories: Category[]
  selectedCategoryId: number | null
  onSelectCategory: (category: Category) => void
}

export const CategoryList: React.FC<CategoryListProps> = ({ categories, selectedCategoryId, onSelectCategory }) => {
  return (
    <div className="category-list">
      <h2>Expense Categories</h2>
      <ul>
        {categories.map((category) => (
          <li key={category.id} className={selectedCategoryId === category.id ? 'selected' : ''} onClick={() => onSelectCategory(category)} data-testid={`category-${category.id}`}>
            {category.name}
          </li>
        ))}
      </ul>
    </div>
  )
}
