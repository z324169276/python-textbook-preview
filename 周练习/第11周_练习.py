# === 教材对齐优化说明 ===
# 周次：第 11 周
# 教材：第4单元 应用数据容器（4.4 元组的特性；4.5 单元拓展前半）
# 情境：班级图书管理系统数据建模
# 任务：设计班级图书管理系统数据结构和功能菜单。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：数据结构草图、功能菜单原型、容器选型说明。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第11周练习：班级图书管理系统数据结构和功能菜单

任务：
1. 使用元组保存不可修改的图书编号。
2. 使用列表和字典设计图书数据结构。
3. 设计系统功能菜单。
"""


books = [
    {"id": ("B001",), "name": "Python 入门", "status": "在馆"},
    {"id": ("B002",), "name": "职业生涯规划", "status": "借出"},
]


def show_menu():
    print("\n=== 班级图书管理系统（设计版）===")
    print("1. 查看图书")
    print("2. 添加图书")
    print("3. 借阅图书")
    print("4. 归还图书")
    print("0. 退出")


def show_books():
    for book in books:
        print(f"编号：{book['id'][0]}，书名：{book['name']}，状态：{book['status']}")


def main():
    while True:
        show_menu()
        choice = input("请选择功能：")
        if choice == "1":
            show_books()
        elif choice == "0":
            print("退出系统")
            break
        else:
            print("本功能请根据设计继续补充。")


if __name__ == "__main__":
    main()
