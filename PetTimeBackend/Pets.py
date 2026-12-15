class PetParent:
    def __init__(self, name):
        self.name = name
        self.events = []

    def addEvent(self, event):
        self.events.append(event)

    def __str__(self):
        out = [f"Pet: {self.name}"]
        for e in self.events:
            out.append(f"  - {e.n} ({e.q} {e.u}) completed={e.c}")
        return "\n".join(out)