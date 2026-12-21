def hello:String := "Hello"
def lean:String := "Lean"

#eval String.append hello (String.append " " lean)

def add1 (n: Nat): Nat := n + 1

#eval add1 7

def maximum (n : Nat) (k : Nat): String :=
  if n < k then
    "Fizz"
  else "Buzz"

#check maximum 6

#check (maximum)
