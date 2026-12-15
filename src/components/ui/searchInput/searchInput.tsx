import search from '../../../shared/assets/images/search.png';
import styles from './searchInput.module.css';

export const SearchInput = ({   onSearch   }: {onSearch: (query: string) => void }) =>  { 
        return ( 
                <form 
                className={styles.searchForm} 
                role="search" 
                onSubmit={
                    (e) => { 
                        e.preventDefault()
                        const input = e.currentTarget.elements.namedItem('search') as HTMLInputElement;
                        onSearch?.(input.value);
                    }}
                    >
                        <img src={search} className={styles.searchIcon} alt="" aria-hidden="true"/>
                        <input 
                        className={styles.searchInput} 
                        name="search" 
                        type="search" 
                        placeholder="Искать навык" 
                        aria-label="искать навык"    
                        />
                </form>
        )
}