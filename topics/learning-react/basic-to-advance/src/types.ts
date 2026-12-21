type StatusDone = "done" 
type StatusReading = "reading"
type StatusWant =  "want"

type StatusCollection  = {
    reading: StatusReading,
    want: StatusWant,
    done: StatusDone,
}

type BookDefinition = {
    id: number; 
    title: string; 
    author: string;
    status: StatusGuard;
}

type StatusGuard = StatusDone | StatusWant | StatusReading ;

export type {
    BookDefinition,
    StatusCollection,
    StatusGuard
}