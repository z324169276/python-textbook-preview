# === 教材对齐优化说明 ===
# 周次：第 15 周
# 教材：第5单元 实现函数封装（5.4 单元拓展）
# 情境：工资管理系统综合开发
# 任务：完成工资管理系统项目，提交代码、运行截图和说明。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：项目源码、功能测试表、小组分工记录、项目展示说明。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第15周练习：工资管理系统项目

任务：
1. 用函数封装工资管理系统功能。
2. 完成添加员工、查看员工、计算工资总额。
3. 小组可继续扩展修改、删除、奖金计算等功能。
"""


employees = []


def add_employee():
    name = input("员工姓名：")
    base_salary = float(input("基本工资："))
    bonus = float(input("奖金："))
    employees.append({"name": name, "base_salary": base_salary, "bonus": bonus})
    print("员工已添加")


def show_employees():
    if not employees:
        print("暂无员工信息")
        return
    for index, employee in enumerate(employees, start=1):
        total = employee["base_salary"] + employee["bonus"]
        print(f"{index}. {employee['name']}，基本工资：{employee['base_salary']}，奖金：{employee['bonus']}，合计：{total}")


def total_salary():
    total = 0
    for employee in employees:
        total += employee["base_salary"] + employee["bonus"]
    print(f"工资总额：{total:.2f} 元")


def main():
    while True:
        print("\n=== 工资管理系统 ===")
        print("1. 添加员工")
        print("2. 查看员工")
        print("3. 统计工资总额")
        print("0. 退出")
        choice = input("请选择：")

        if choice == "1":
            add_employee()
        elif choice == "2":
            show_employees()
        elif choice == "3":
            total_salary()
        elif choice == "0":
            break
        else:
            print("输入有误")


if __name__ == "__main__":
    main()
