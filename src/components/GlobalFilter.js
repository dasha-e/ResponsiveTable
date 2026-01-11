import React from 'react'

const GlobalFilter = ({ filter, setFilter }) => {
    return (
        <label>
            Search: {' '}
            <input type="text" id="searchInput" placeholder=". . ."
                value={filter || ''} onChange={e => setFilter(e.target.value)}/>
        </label>
      
    )
}

export default GlobalFilter
