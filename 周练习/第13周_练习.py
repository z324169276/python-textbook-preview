# === 教材对齐优化说明 ===
# 周次：第 13 周
# 教材：第5单元 实现函数封装（5.2 函数的参数传递）
# 情境：公司人力资源工资计算
# 任务：编写工资计算、奖金计算和员工信息输出函数。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：函数说明表、不同参数调用截图、工资计算测试数据。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第13周练习：工资计算、奖金计算和员工信息输出函数

任务：
1. 练习位置参数、关键字参数和默认参数。
2. 编写工资相关函数。
3. 输出员工工资条。
"""


def calc_salary(base_salary, overtime_hours=0, overtime_pay=30):
    return base_salary + overtime_hours * overtime_pay


def calc_bonus(sales_amount, rate=0.05):
    return sales_amount * rate


def print_employee_info(name, department, salary, bonus):
    print("\n----- 员工工资条 -----")
    print(f"姓名：{name}")
    print(f"部门：{department}")
    print(f"工资：{salary:.2f} 元")
    print(f"奖金：{bonus:.2f} 元")
    print(f"合计：{salary + bonus:.2f} 元")


def main():
    name = input("员工姓名：")
    department = input("部门：")
    base_salary = float(input("基本工资："))
    overtime_hours = float(input("加班小时数："))
    sales_amount = float(input("销售额："))

    salary = calc_salary(base_salary, overtime_hours)
    bonus = calc_bonus(sales_amount, rate=0.05)
    print_employee_info(name, department, salary, bonus)


if __name__ == "__main__":
    main()
