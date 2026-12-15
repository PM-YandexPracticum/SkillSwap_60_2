import searchIcon from '@/shared/assets/images/search.png'
import styles from './searchInput.module.css'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  onSearch?: (query: string) => void
}

export const SearchInput = ({ value, onChange, onSearch }: SearchInputProps) => {
  return (
    <form
      className={styles.searchForm}
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        onSearch?.(value)
      }}
    >
      <img src={searchIcon} className={styles.searchIcon} alt="" />

      <input
        className={styles.searchInput}
        name="search"
        type="search"
        placeholder="Искать навык"
        aria-label="Искать навык"
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
      />
    </form>
  )
}