function SortSelector({sortType, onSortChange}){
    return(
        <label htmlFor="sortSelect">Ordenar
            <select id="sortSelect" value={sortType} onChange={event => onSortChange(event.target.value)}>
                <option value="date-desc">Añadidos recientemente</option>
                <option value="date-asc">Añadidos primero</option>
                <option value="title-asc">Título A-Z</option>
                <option value="title-desc">Título Z-A</option>
            </select>
        </label>
    )
}

export default SortSelector;