import {FilterChip} from '../../components/ui/FilterChip/FilterChip.tsx';

export interface ActiveFilter { 
    id: string;
    label: string;
}

interface ActiveFiltersListProps { 
    filters: readonly ActiveFilter[];
    onDelete: (id: string) => void;
}

export function ActiveFiltersList({filters, onDelete}:ActiveFiltersListProps ) { 
    if (filters.length === 0) return null;

    return ( 
        <div>
        {filters.map((f) => ( 
            <FilterChip 
            key={f.id}
            label={f.label}
            onDelete={() => onDelete(f.id)}
            />
        ))}
        </div>
    )
}