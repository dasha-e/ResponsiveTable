import React, { useMemo } from 'react'
import { useTable, useSortBy, useGlobalFilter, usePagination } from 'react-table'
import MOCK_DATA from './MOCK_DATA.json'
import { IoIosArrowDropdown, IoIosArrowDropup, IoIosArrowDropupCircle, IoIosArrowDropdownCircle } from "react-icons/io";
import { LuArrowUpDown } from "react-icons/lu";
import { COLUMNS } from './columns'
import './table.css'
import GlobalFilter from './GlobalFilter'
import ControlPanel from './ControlPanel'


export const SortableTable = () => {
    const columns = useMemo(() => COLUMNS, [])
    const data = useMemo(() => MOCK_DATA, [])

    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        page,
        nextPage,
        previousPage,
        canNextPage,
        canPreviousPage,
        gotoPage,
        pageCount,
        setPageSize,
        pageOptions,
        prepareRow,
        state,
        setGlobalFilter
    } = useTable({
        columns,
        data
    }, useGlobalFilter, useSortBy, usePagination)

    const { globalFilter, pageSize, pageIndex } = state

    const paginationProps = {
        pageSize,
        setPageSize,
        previousPage,
        nextPage,
        canPreviousPage,
        canNextPage,
        gotoPage,
        pageCount,
        pageIndex,
        pageOptions
    }


    return (
        <>
            <header>
                <div class="header-inner">
                    <div class="header-title">React Table</div>
                    <div class="header-controls">
                        <GlobalFilter filter={globalFilter} setFilter={setGlobalFilter} />
                    </div>
                </div>
            </header>

            <div className="button-container">
                {headerGroups.map((headerGroup) =>
                    headerGroup.headers.slice(0, 9).map((column, index) => (
                        <button
                            className="mobite-button"
                            {...column.getHeaderProps(column.getSortByToggleProps())}
                        >
                            {column.render("Header")}{'  '}
                            <span>
                                {column.isSorted ? (column.isSortedDesc ? <IoIosArrowDropup/> : <IoIosArrowDropdown/>) : <LuArrowUpDown/>}
                            </span>
                        </button>
                    ))
                )}
            </div>

            <ControlPanel {...paginationProps} />

            <div class="container">
                <table {...getTableProps()}>
                    <thead>
                        {headerGroups.map((headerGroup) => (
                            <tr {...headerGroup.getHeaderGroupProps()}>
                                {
                                    headerGroup.headers.map(column => (
                                        <th {...column.getHeaderProps()}>
                                            <div class="th-content">
                                                {column.render('Header')}
                                                <div class="header-icons">
                                                    {/* Sorting ASC */}
                                                    <span
                                                        onClick={() => {
                                                            if (!column.isSorted || column.isSortedDesc) {
                                                                column.toggleSortBy(false);
                                                            } else {
                                                                column.clearSortBy();
                                                            }
                                                        }}
                                                    >
                                                        {(!column.isSorted || column.isSortedDesc) && <IoIosArrowDropup />}
                                                        {column.isSorted && !column.isSortedDesc && <IoIosArrowDropupCircle />}
                                                    </span>

                                                    {/* Sorting DESC */}
                                                    <span
                                                        onClick={() => {
                                                            if (!column.isSortedDesc) {
                                                                column.toggleSortBy(true);
                                                            } else {
                                                                column.clearSortBy();
                                                            }
                                                        }}
                                                    >
                                                        {!column.isSortedDesc && <IoIosArrowDropdown />}
                                                        {column.isSortedDesc && <IoIosArrowDropdownCircle />}
                                                    </span>
                                                </div>
                                            </div>


                                        </th>
                                    ))
                                }
                            </tr>
                        ))}

                    </thead>

                    <tbody {...getTableBodyProps()}>
                        {
                            page.map((row) => {
                                prepareRow(row)
                                return (
                                    <tr {...row.getRowProps()}>
                                        {
                                            row.cells.map((cell) => {
                                                return <td data-label={cell.column.Header} {...cell.getCellProps()}>{cell.render('Cell')}</td>
                                            })
                                        }
                                        <td class="empty"></td>
                                    </tr>
                                )
                            })}

                    </tbody>
                </table>
            </div>

            <ControlPanel {...paginationProps} />
        </>
    )
}