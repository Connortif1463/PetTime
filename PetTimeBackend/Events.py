class EventParent:
    def __init__(self, name, quantity=1, unit="unit", times=None, completed=False):
        self.n = name
        self.q = quantity
        self.u = unit
        self.ts = list(times) if times is not None else []
        self.c = completed

    def setName(self, newName):
        self.n = newName

    def setQuantity(self, newQuantity):
        self.q = newQuantity

    def setUnit(self, newUnit):
        self.u = newUnit

    def setTime(self, newTime, oldTime):
        if oldTime in self.ts:
            self.ts[self.ts.index(oldTime)] = newTime
        else:
            self.ts.append(newTime)

    def setCompleted(self, newCompleted=True):
        self.c = newCompleted

    def print(self):
        print(self.n)
        print(self.u, self.q)
        print("Time:", self.ts)


# Import subclasses at bottom so they can import EventParent cleanly
from Activities import Activity
from Meals import Meal
from Meds import Med