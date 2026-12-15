from Pets import PetParent
from Events import Activity, Meal, Med

print("This is the initialization module for PetTime's Python Backend")

def main():
    Lenny = PetParent("Lenny")
    Lenny.addEvent(Activity("Walk"))
    Lenny.addEvent(Meal("Usual 1"))
    Lenny.addEvent(Med("Actin"))
    print(Lenny)

if __name__ == '__main__':
    main()