from Events import EventParent

class Med(EventParent):
    def __init__(self, name="Med", quantity=1, unit="mg"):
        super().__init__(name, quantity, unit)