// ExpenseCodeList component - displays expense codes for a selected category

import React from 'react'
import type { ExpenseCode } from '../types'

interface ExpenseCodeListProps {
  codes: ExpenseCode[]
  categoryName: string
}

export const ExpenseCodeList: React.FC<ExpenseCodeListProps> = ({ codes, categoryName }) => {
  return (
    <div className="expense-code-list">
      <h3>Expense Codes for {categoryName}</h3>
      {codes.length === 0 ? (
        <p className="no-codes">No expense codes found for this category.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {codes.map((code) => (
              <tr key={code.id} data-testid={`expense-code-${code.id}`}>
                <td>{code.code}</td>
                <td>{code.description || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
