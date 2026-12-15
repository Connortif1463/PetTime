from Events import EventParent

class Meal(EventParent):
    def __init__(self, name="Meal", quantity=1, unit="food"):
        super().__init__(name, quantity, unit)