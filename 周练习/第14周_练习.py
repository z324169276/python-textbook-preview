# === 教材对齐优化说明 ===
# 周次：第 14 周
# 教材：第5单元 实现函数封装（5.3 变量的作用域）
# 情境：工资管理数据处理与作用域调试
# 任务：完善工资管理数据处理函数，调试作用域错误。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：作用域错误截图、修正说明、函数变量清单。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第14周练习：完善工资管理数据处理函数，调试作用域错误

任务：
1. 理解局部变量和全局变量。
2. 尝试修改 employees 列表中的数据。
3. 观察函数内外变量的作用范围。
"""


employees = []


def add_employee(name, salary):
    employee = {"name": name, "salary": salary}
    employees.append(employee)


def get_total_salary():
    total = 0
    for employee in employees:
        total += employee["salary"]
    return total


def raise_salary(rate):
    for employee in employees:
        employee["salary"] = employee["salary"] * (1 + rate)


def main():
    add_employee("张三", 3500)
    add_employee("李四", 4200)
    add_employee("王五", 3900)

    print("调薪前：", employees)
    print("工资总额：", get_total_salary())

    raise_salary(0.1)
    print("调薪后：", employees)
    print("工资总额：", get_total_salary())


if __name__ == "__main__":
    main()
