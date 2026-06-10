# -*- coding: utf-8 -*-
"""
第 14 周示例代码：变量的作用域
"""

def lesson1():
    """第1课时：局部变量"""
    def test():
        message = "函数内部变量"
        print(message)
    test()


def lesson2():
    """第2课时：全局列表"""
    employees = []
    def add_employee(name, salary):
        employees.append({"name": name, "salary": salary})
    add_employee("张三", 3500)
    print(employees)


def lesson3():
    """第3课时：工资总额函数"""
    def get_total_salary():
        total = 0
        for employee in employees:
            total += employee["salary"]
        return total
    print(get_total_salary())


def lesson4():
    """第4课时：调薪函数"""
    def raise_salary(rate):
        for employee in employees:
            employee["salary"] = employee["salary"] * (1 + rate)
    raise_salary(0.1)
    print(employees)


if __name__ == '__main__':
    lesson1()
