# -*- coding: utf-8 -*-
"""
第 15 周示例代码：工资管理系统项目
"""

def lesson1():
    """第1课时：员工数据结构"""
    employees = []
    employees.append({"name": "张三", "base_salary": 3500, "bonus": 500})
    print(employees)


def lesson2():
    """第2课时：添加员工函数"""
    def add_employee():
        name = input("员工姓名：")
        base_salary = float(input("基本工资："))
        bonus = float(input("奖金："))
        employees.append({"name": name, "base_salary": base_salary, "bonus": bonus})


def lesson3():
    """第3课时：显示和统计"""
    def show_employees():
        for employee in employees:
            total = employee["base_salary"] + employee["bonus"]
            print(employee["name"], total)
    def total_salary():
        total = 0
        for employee in employees:
            total += employee["base_salary"] + employee["bonus"]
        print("工资总额：", total)


def lesson4():
    """第4课时：菜单系统"""
    while True:
        print("1. 添加员工 2. 查看员工 3. 统计工资 0. 退出")
        choice = input("请选择：")
        if choice == "1":
            add_employee()
        elif choice == "2":
            show_employees()
        elif choice == "3":
            total_salary()
        elif choice == "0":
            break


if __name__ == '__main__':
    lesson1()
