
class EventParent:
    def __init__(self, name, quantity, unit, times, completed):
        self.n = name
        self.q = quantity
        self.u = unit
        self.ts = times
        self.c = completed

    def setName(self, newName):
        self.n = newName

    def setQuantity(self, newQuantity):
        self.q = newQuantity

    def setUnit(self, newUnit):
        self.u = newUnit

    def setTime(self, newTime, oldTime):
        self.ts[oldTime] = self.ts[newTime]

    def setCompleted(self, newCompleted=True):
        self.c = newCompleted
