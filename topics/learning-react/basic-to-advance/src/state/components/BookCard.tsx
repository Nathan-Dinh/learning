import { useState } from "react";
import type { BookDefinition, StatusCollection } from "../../types";

type ActionButton = {
    text: string,
    clickAction: () => void
}

const BOOK_STATUS : StatusCollection = {
    want: "want",
    reading: "reading",
    done: "done"
}

const BookCard = ( { book } : {
    book: BookDefinition
}) => {
    const [currentBookStatus, setBookStatus] = useState<BookDefinition>(book);
    
    const ACTION_BUTTONS: Array<ActionButton> = [
        {
            text: BOOK_STATUS.done,
            clickAction: () => setBookStatus((b:BookDefinition) => {
                b.status = BOOK_STATUS.done
                return b
            }) 
        },
        {
            text: BOOK_STATUS.reading,
            clickAction: () => setBookStatus((b:BookDefinition) => {
                b.status = BOOK_STATUS.reading
                return b
            })
        },
        {
            text: BOOK_STATUS.want,
            clickAction: () => setBookStatus((b:BookDefinition) => {
                b.status = BOOK_STATUS.want
                return b
            }) 
        }
    ]

    return (
        <div>
            <h1>
                {currentBookStatus.title}
            </h1>
            <h2>
                {currentBookStatus.author}
            </h2>
            <h3>
                {currentBookStatus.status}
            </h3>
            <div>
            {
                ACTION_BUTTONS.map((btn :ActionButton)  => {
                    return (
                        <button onClick={btn.clickAction}>
                            {btn.text}
                        </button>
                    )
                })
            }
            </div>
        </div>
    )
}

export default BookCard;