# Milestone 1: Remember a row

## The goal

Build a program that stores people, quits, and still has them when you start it again.

```
$ ./program data.db
db > insert 1 ada 36
ok
db > insert 2 linus 55
ok
db > .exit

$ ./program data.db
db > select
(1, ada, 36)
(2, linus, 55)
db > .row 1
(2, linus, 55)
db > .exit
```

That second run is the point. At its core, a database is a program that puts data on disk in a layout it can find its way around later. Postgres does this too, with far more care.

There is one table, and its columns are fixed: `id`, `name`, `age`.

**Leave out for now:** real SQL, multiple tables, update, delete, searching by name, and indexes. Each gets easier once this works.

## Before you code: guess first

Write a guess for each, even a bad one. Come back and correct them at the end.

1. When a program exits, what happens to its variables?
   - My guess: The variables are cleaned up.
   - What I found:
2. A row is a struct in memory. What would it look like as bytes in a file?
   - My guess: Each btye would represent the location 
   - What I found:
3. Imagine a file with 1,000 rows stored back to back, and every row takes up exactly 40 bytes. You only want the last row. How could you work out where it starts in the file, without reading the other rows first?
   - My guess: I don't know
   - What I found:
4. After `insert` prints `ok`, is the data definitely on disk?
   - My guess: Yes, I'm assuming the data is on disk after the insert prints ok
   - What I found:

## Step 1: A prompt that listens

Create `program.c` in this folder. Loop forever: print `db > `, read a line, decide what to do.

- `.exit` quits.
- Anything else prints `unrecognized command: <what they typed>`.

**Look up:** `fgets`, `strcmp`, `strcspn`

**Watch for:** `fgets` keeps the newline, so you get `".exit\n"`, not `".exit"`.

**Done when:** `hello` gives the error, `.exit` quits, and pressing Ctrl+D quits instead of looping forever.

## Step 2: Rows in memory

Define a struct for a row:

| Column | Type       | Bytes |
|--------|------------|-------|
| id     | `int32_t`  | 4     |
| name   | `char[32]` | 32    |
| age    | `int32_t`  | 4     |

Keep an array of 100 rows and a count. `insert <id> <name> <age>` adds one, and `select` prints them all.

**Look up:** `sscanf` (especially its return value), `strncmp`, `sizeof`

**Think about:**
- Print `sizeof` your struct. Is it the 40 you expect?
- What should happen with `insert 1 ada`? With a 50-letter name? With row 101?

**Done when:** you can insert and select several rows, and bad input prints a message instead of crashing. Now quit and restart. Your rows are gone, which is the problem step 3 solves.

## Step 3: Rows on disk

Take the file name from the command line (`argv[1]`). Replace the array with the file: `insert` writes one struct to the end, and `select` goes back to the start and reads structs until there are none left.

**Look up:** `fopen` and its modes, `fwrite`, `fread`, `fseek`, `fclose`

**Watch for:**
- One `fopen` mode erases the file every time you open it. Which one? Which mode lets you both read and add to the end?
- Set the whole struct to zero before filling it in (`memset`). Otherwise leftover memory gets saved to your file.

**Done when:** rows survive a restart, and two rows make a file of exactly 80 bytes (`wc -c data.db`).

## Step 4: Jump straight to a row

Add `.row <n>`, which prints row `n` counting from 0. Don't loop through the earlier rows. Work out where row `n` starts and go there.

**Done when:** `.row 1` prints the second row, and `.row 99` prints `no such row`.

This idea carries a long way. Postgres splits its files into fixed-size blocks, 8 KB by default, and finds block `n` with the same arithmetic.

## Experiments

These are where the database learning happens, so don't skip them.

**1. Look at your bytes.** Run `hexdump -C data.db`. Find the id, the name and the age. Ada's age is 36, so why does it show up as `24`? Why does `01` come before the zeros in the id?

**2. Lose some data.** Insert a row and leave the program running at the prompt. In a second terminal run `pkill -9 -x program`, then check the file size. Did the row that said `ok` survive? Look up `fflush`, add it after your write, and try again.

Then look up `fsync`. What does `fflush` still not protect you from if the power goes out?

**3. Break the pointer.** On paper, change `char name[32]` to `char *name`. What would `fwrite` put in the file? Why is that useless after a restart?

## Final check

From this folder, with a fresh file:

```
gcc -Wall -Wextra -g -fsanitize=address program.c -o program
rm -f test.db
printf 'insert 1 ada 36\ninsert 2 linus 55\n.exit\n' | ./program test.db
printf 'select\n.row 1\n.row 99\nhello\ninsert 1 ada\n.exit\n' | ./program test.db
wc -c test.db
```

`-fsanitize=address` makes the program stop and point at the line when you misuse memory.

- [ ] It compiles with no warnings
- [ ] The second run prints both rows, then `(2, linus, 55)`, then `no such row`
- [ ] `hello` and the incomplete insert each print a message, and nothing crashes
- [ ] The file is 80 bytes
- [ ] All four guesses have a "what I found"

You're finished when you can explain, without looking at your code, how `.row 1` finds its row and why `ok` was a lie before you added `fflush`.

## If you get stuck

1. Read the first compiler warning, not the last.
2. Print the value you're unsure about.
3. Run `man fgets` (or any function name) in the terminal.
4. Ask for a hint on the one step you're on, rather than the solution.

## What this sets up

To find the person named `linus`, your program has to read every row. That's fine for 2 rows and painful for 10 million. Keep that in mind, because it's the reason indexes exist.
