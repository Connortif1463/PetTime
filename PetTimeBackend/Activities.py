from Events import EventParent

class Activity(EventParent):
    def __init__(self, name="Walk", quantity=1, unit="time"):
        super().__init__(name, quantity, unit)