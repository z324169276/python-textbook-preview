# -*- coding: utf-8 -*-
"""
第 13 周示例代码：函数的参数传递
"""

def lesson1():
    """第1课时：形参与实参"""
    def hello(name):
        print("你好，", name)
    hello("张三")
    hello("李四")


def lesson2():
    """第2课时：工资计算函数"""
    def calc_salary(base_salary, overtime_hours=0, overtime_pay=30):
        return base_salary + overtime_hours * overtime_pay
    salary = calc_salary(3500, 5)
    print(salary)


def lesson3():
    """第3课时：奖金函数"""
    def calc_bonus(sales_amount, rate=0.05):
        return sales_amount * rate
    bonus = calc_bonus(10000, rate=0.08)
    print(bonus)


def lesson4():
    """第4课时：工资条输出"""
    def print_employee_info(name, department, salary, bonus):
        print("姓名：", name)
        print("部门：", department)
        print("工资：", salary)
        print("奖金：", bonus)
        print("合计：", salary + bonus)
    print_employee_info("张三", "销售部", 3650, 500)


if __name__ == '__main__':
    lesson1()
