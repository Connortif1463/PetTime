from Event import EventParent

class Activity(EventParent):
    def __init_subclass__(cls):
        return super().__init_subclass__()

    