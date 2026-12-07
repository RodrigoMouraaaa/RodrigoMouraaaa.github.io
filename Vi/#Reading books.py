#Reading books
class Car:
    def __init__(self):
        self.brand=""
        self.model=""
        self.year=0
        self.color=""
        self.engine=""
        self.fuel=""
        self.gearbox=""

    def __str__(self):
        return (
            f"Brand: {self.brand}, "
            f"Model: {self.model}, "
            f"Year: {self.year}, "
            f"Color: {self.color}, "
            f"Engine: {self.engine}, "
            f"Fuel: {self.fuel}, "
            f"Gearbox: {self.gearbox}, "
        )
        

car1=Car()
car1.brand="Toyota"
car1.model="Crolla"
car1.year=2022
car1.color="Black"
car1.engine="1.8"
car1.fuel="Petrol"
car1.gearbox="Automatic"

car2=Car()
car2.brand="BMW"
car2.model="320i"
car2.year=2021
car2.color="White"
car2.engine="2.0"
car2.fuel="Diesel"
car2.gearbox="Automatic"

car3=Car()
car3.brand="Ford"
car3.model="Focus"
car3.year=2020
car3.color="Blue"
car3.engine="1.5"
car3.fuel="Diesel"
car3.gearbox="Manual"

cars = []

cars.append(car1)
cars.append(car2)
cars.append(car3)

for car in cars:
    print (car)