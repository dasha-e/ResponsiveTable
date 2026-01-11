import { MdKeyboardArrowRight, MdKeyboardArrowLeft, MdKeyboardDoubleArrowLeft, MdKeyboardDoubleArrowRight } from "react-icons/md";

const ControlPanel = ({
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
}) => {
    return (
        <div class="container">
            <label className="rows">
                Rows: {' '}
                <select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
                    {[10, 100, 500, 1000].map((pageSize) => (
                        <option key={pageSize} value={pageSize}>
                            {pageSize}
                        </option>
                    ))}
                </select>
            </label>

            <div class="pagination-button-container">
                <button class="pagination-button" onClick={() => gotoPage(0)} disabled={!canPreviousPage}><MdKeyboardDoubleArrowLeft /></button>
                <button class="pagination-button" onClick={() => previousPage()} disabled={!canPreviousPage}><MdKeyboardArrowLeft /></button>
                
                <span class="pageOf">
                    Page{' '}
                    <strong>
                        {pageIndex + 1} of {pageOptions.length}
                    </strong>
                </span>
                
                <button class="pagination-button" onClick={() => nextPage()} disabled={!canNextPage}><MdKeyboardArrowRight /></button>
                <button class="pagination-button" onClick={() => gotoPage(pageCount - 1)} disabled={!canNextPage}><MdKeyboardDoubleArrowRight /></button>
            </div>
        </div>

    )
}

export default ControlPanel
