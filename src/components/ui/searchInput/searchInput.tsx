import search from '../../../shared/assets/images/search.png';
import styles from './searchInput.module.css';

export const SearchInput = ({   onSearch   }) => { 
        return ( 
                <form 
                className={styles.searchForm} 
                role="search" 
                onSubmit={
                    (e) => { 
                        e.preventDefault()
                        onSearch?.(e.currentTarget.elements.search.value);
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