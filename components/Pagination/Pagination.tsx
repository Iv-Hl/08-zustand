'use client'

import type { ComponentType } from 'react'
import ReactPaginateModule from 'react-paginate'
import type { ReactPaginateProps } from 'react-paginate'
import css from './Pagination.module.css'

type ReactPaginateComponent = ComponentType<ReactPaginateProps>
type ModuleWithOptionalDefault = { default?: ReactPaginateComponent }

// Supports both react-paginate CommonJS interop shapes in Turbopack.
const ReactPaginate =
  (ReactPaginateModule as unknown as ModuleWithOptionalDefault).default ??
  (ReactPaginateModule as unknown as ReactPaginateComponent)

interface PaginationProps {
  pageCount: number
  currentPage: number
  onPageChange: (page: number) => void
}

export default function Pagination({
  pageCount,
  currentPage,
  onPageChange,
}: PaginationProps) {
  const handlePageChange: ReactPaginateProps['onPageChange'] = ({
    selected,
  }) => {
    onPageChange(selected + 1)
  }

  return (
    <ReactPaginate
      pageCount={pageCount}
      forcePage={currentPage - 1}
      onPageChange={handlePageChange}
      previousLabel="←"
      nextLabel="→"
      breakLabel="..."
      pageRangeDisplayed={3}
      marginPagesDisplayed={1}
      containerClassName={css.pagination}
      activeClassName={css.active}
    />
  )
}
