import { useState } from 'react';
import BookCard from './BookCard';
import type { BookDefinition } from '../../types';

const BookShelf = ( { Books }:{ Books: BookDefinition[] } ) => {
    const [currentBookCollection] = useState<BookDefinition[]>(Books)
    return (
        <>
            {currentBookCollection.map(( b:BookDefinition) => {   
                    return <BookCard key={ b.id } book={ b } />
            })}
        </>
    )
}

export default BookShelf;