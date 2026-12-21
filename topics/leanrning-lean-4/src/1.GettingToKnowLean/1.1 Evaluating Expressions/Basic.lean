#eval 1 + 2

#eval 1 + 2 * 5
#eval (1 + 2) * 5
#eval 1 + (2 * 5)

#eval String.append "Hello, " "Lean!"
#eval String.append "Very Cool " (String.append "Oak " "Tree!")

#eval String.append "Are a cool person? " (if 1 > 2 then "yes" else "no")
#eval String.append "Are a cool person? " (if 3 > 2 then "yes" else "no")

#eval String.append "Are a cool person? " (if 3 > 2 then (if true then "Monkey" else "Lizard") else "No")
#eval String.append "Are a cool person? " (if 3 > 2 then (if false then "Monkey" else "Lizard") else "No")

-- Exercise
#eval 42 + 19
#eval String.append "A" (String.append "B" "C")
#eval String.append (String.append "A" "B") "C"
#eval if 3 == 5 then 5 else 7
#eval if 3 == 4 then "equal" else "not equal"
