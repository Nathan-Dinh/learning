# Shelf — a personal reading tracker

A learning project to go from React basics to advanced, one milestone at a time.

Search for real books, add them to your shelf, track progress, and rate them. Uses the free
[Open Library API](https://openlibrary.org/developers/api) (no key needed).

**How this works:** build a milestone → ask for a review → fix what comes up → tick it off → move on.

```bash
npm run dev
```

---

## Progress

| #   | Milestone                         | What you learn                                                                                          | Status |
| --- | --------------------------------- | ------------------------------------------------------------------------------------------------------- | ------ |
| 1   | [The static shelf](#milestone-1--the-static-shelf)            | Components, props, lists & keys, state, immutable updates, controlled inputs, derived state            | ⬜      |
| 2   | [Persistence & details](#milestone-2--persistence--details)   | `useEffect`, cleanup, refs, focus management, "you might not need an effect"                           | ⬜      |
| 3   | [Live search](#milestone-3--live-search)                      | Fetching, loading/error states, race conditions, debouncing, custom hooks                              | ⬜      |
| 4   | [App-wide state](#milestone-4--app-wide-state)                | `useReducer`, Context, structuring state                                                                | ⬜      |
| 5   | [Routing](#milestone-5--routing)                              | Routing, URL as state                                                                                   | ⬜      |
| 6   | [Performance](#milestone-6--performance)                      | Profiling, `memo`, `useTransition`, `useDeferredValue`, React Compiler                                 | ⬜      |
| 7   | [Modern React 19](#milestone-7--modern-react-19)              | Actions, `useActionState`, `useOptimistic`, Suspense, error boundaries                                 | ⬜      |
| 8   | [Testing & real-world data](#milestone-8--testing--real-world-data) | Vitest + React Testing Library, TanStack Query                                                    | ⬜      |

Status key: ⬜ not started · 🟨 in progress · 🔍 in review · ✅ done

---

## Milestone 1 — The static shelf

**Goal:** a working shelf held entirely in React state. No network yet.

### Requirements

- [ ] Start with 4–5 hard-coded books in an array
- [ ] Show each book as a `<BookCard>` with title, author, a status badge, and a **Remove** button
- [ ] Each book has a status `"want" | "reading" | "done"`, changeable from a `<select>` on the card
- [ ] Filter tabs: **All / Want / Reading / Done**, each showing a count, e.g. `Reading (2)`
- [ ] **Add book** form (title + author) — no empty submissions, fields clear after a successful add
- [ ] When a filter has no books, show *"Nothing here yet."*

### Starting type

```ts
type Status = "want" | "reading" | "done";

type Book = {
  id: string;
  title: string;
  author: string;
  status: Status;
};
```

### Suggested structure

```
src/
  types.ts
  data.ts            ← hard-coded starting books
  App.tsx            ← owns the state
  components/
    BookCard.tsx
    BookList.tsx
    FilterTabs.tsx
    AddBookForm.tsx
```

<details>
<summary>Hints (only if stuck)</summary>

- `crypto.randomUUID()` generates IDs.
- Which component should *own* the books array? Which components only *read* it?
- Updating one item in an array state: look at `.map()` and `.filter()`.

</details>

### Review will check for

About six classic mistakes. Each hides in one of these quiz questions — try answering them before you ask for a review:

<details>
<summary>The questions</summary>

**Q1.** What number shows after one click?
```tsx
const [count, setCount] = useState(0);
<button onClick={() => { setCount(count + 1); setCount(count + 1); setCount(count + 1); }}>
  {count}
</button>
```

**Q2.** Clicking "Add" doesn't update the list. Why?
```tsx
const [items, setItems] = useState<string[]>([]);
const add = () => { items.push("new"); setItems(items); };
```

**Q3.** What renders when `messages` is an empty array?
```tsx
{messages.length && <MessageList messages={messages} />}
```

**Q5.** What's wrong here, and how would you fix it?
```tsx
const [first, setFirst] = useState("");
const [last, setLast] = useState("");
const [fullName, setFullName] = useState("");
useEffect(() => { setFullName(first + " " + last); }, [first, last]);
```

**Q11.** What bug can `key={index}` cause in a list where items get deleted or reordered?

**Q14.** Controlled vs uncontrolled input — what's the difference, and what does
*"A component is changing an uncontrolled input to be controlled"* mean?

</details>

### Notes from review

_(filled in after review)_

---

## Milestone 2 — Persistence & details

**Goal:** the shelf survives a page refresh, and each book opens in a detail modal.

- [ ] Save the shelf to `localStorage` and load it on startup
- [ ] Clicking a book opens a modal with its details
- [ ] The modal closes on **Escape** and on a backdrop click
- [ ] Focus moves into the modal when it opens and returns to the book when it closes
- [ ] Add a "reading progress" field (pages read / total) for books being read

_Full details added when you get here._

**Quiz questions for this milestone:** Q6, Q7, Q12

---

## Milestone 3 — Live search

**Goal:** search Open Library as you type and add results to your shelf.

- [ ] Search page with a text input that queries Open Library
- [ ] Loading, error, and "no results" states
- [ ] Debounce typing so you don't fire a request per keystroke
- [ ] Results never show data from an older query (race conditions)
- [ ] Pull the fetching logic into a custom hook, e.g. `useBookSearch(query)`
- [ ] "Add to shelf" from a search result (disabled if it's already on the shelf)

_Full details added when you get here._

**Quiz questions for this milestone:** Q8, Q9

---

## Milestone 4 — App-wide state

**Goal:** move the shelf logic into a reducer and share it with Context.

- [ ] Replace the shelf's `useState` with `useReducer` (actions: add, remove, setStatus, setProgress, rate)
- [ ] Provide the shelf through Context, so components stop passing props through many layers
- [ ] Add a light/dark theme toggle via a separate Context
- [ ] Add a 1–5 star rating for finished books

_Full details added when you get here._

**Quiz questions for this milestone:** Q4, Q10, Q15

---

## Milestone 5 — Routing

**Goal:** real pages with URLs that can be shared.

- [ ] Routes: `/shelf`, `/search`, `/book/:id`
- [ ] The search query and the active filter live in the URL (`?q=dune&status=reading`)
- [ ] A 404 page
- [ ] Back/forward buttons behave correctly

_Full details added when you get here._

---

## Milestone 6 — Performance

**Goal:** find and fix real slowness rather than guessing.

- [ ] Seed the shelf with ~5,000 books and measure with the React DevTools Profiler
- [ ] Fix the unnecessary re-renders you find
- [ ] Keep typing responsive during heavy filtering (`useTransition` / `useDeferredValue`)
- [ ] Enable the React Compiler and compare the results with your manual fixes

_Full details added when you get here._

**Quiz questions for this milestone:** Q13

---

## Milestone 7 — Modern React 19

**Goal:** use the newest React features where they really help.

- [ ] Rewrite the Add Book form with an Action and `useActionState`
- [ ] Pending state for the submit button via `useFormStatus`
- [ ] Optimistic "add to shelf" with `useOptimistic` (with a simulated slow or failing save)
- [ ] Suspense boundaries for loading, with `use()` for data
- [ ] An error boundary so one broken component doesn't break the whole page

_Full details added when you get here._

**Quiz questions for this milestone:** Q16

---

## Milestone 8 — Testing & real-world data

**Goal:** make it reliable and match how production apps are built.

- [ ] Set up Vitest + React Testing Library
- [ ] Test the user flows: add a book, change its status, filter, search
- [ ] Replace your hand-written search fetching with TanStack Query
- [ ] Compare the two: what did the library handle that you previously did by hand?

_Full details added when you get here._

---

## Quiz questions for later milestones

<details>
<summary>Q4, Q6–Q10, Q12, Q13, Q15, Q16</summary>

**Q4.** Name three different things that cause a component to re-render.

**Q6.** This runs in an infinite loop. Why?
```tsx
const options = { userId: id };
useEffect(() => { fetchData(options).then(setData); }, [options]);
```

**Q7.** In development, your `useEffect` fetch fires twice. Is that a bug? What causes it?

**Q8.** A user types quickly in a search box and sometimes sees results for an older query. Why, and how do you fix it in `useEffect`?

**Q9.** This counter gets stuck at 1. Why?
```tsx
useEffect(() => {
  const id = setInterval(() => setCount(count + 1), 1000);
  return () => clearInterval(id);
}, []);
```

**Q10.** Every keystroke makes the input lose focus. Why?
```tsx
function Form() {
  const [text, setText] = useState("");
  function Field() { return <input value={text} onChange={e => setText(e.target.value)} />; }
  return <Field />;
}
```

**Q12.** When would you use `useRef` instead of `useState`?

**Q13.** `<Child>` is wrapped in `React.memo` but re-renders every time anyway. Why?
```tsx
<Child onSelect={() => select(id)} style={{ color: "red" }} />
```

**Q15.** When would you use `useReducer` instead of `useState`? Context instead of props?

**Q16.** What do you know about `useActionState`, `useOptimistic`, `use()`, the React Compiler, and Server Components?

</details>
