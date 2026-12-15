class PetParent:
    def __init__(self, name):
        self.name = name
        self.events = []

    def addEvent(self, event):
        self.events.append(event)

    def __str__(self):
        return f"Pet({self.name}): " + ", ".join(e.n for e in self.events)