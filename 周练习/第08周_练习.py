# === 教材对齐优化说明 ===
# 周次：第 08 周
# 教材：第3-4单元衔接（3.4 单元拓展后半；4.1 列表的应用入门）
# 情境：密码管理系统展示与列表存储
# 任务：完成密码管理系统展示，编写列表存储和遍历练习。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：项目演示截图、列表遍历代码、索引越界调试记录。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第08周练习：密码管理系统展示与列表练习

任务：
1. 使用列表保存账号信息。
2. 完成添加、显示和查询功能。
3. 练习列表创建、访问和遍历。
"""


accounts = []


def add_account():
    website = input("平台名称：")
    username = input("账号：")
    password = input("密码：")
    accounts.append([website, username, password])
    print("账号信息已添加")


def show_accounts():
    if not accounts:
        print("暂无账号信息")
        return
    for index, item in enumerate(accounts, start=1):
        print(f"{index}. 平台：{item[0]}，账号：{item[1]}，密码：{item[2]}")


def search_account():
    keyword = input("请输入要查询的平台名称：")
    for item in accounts:
        if item[0] == keyword:
            print(f"平台：{item[0]}，账号：{item[1]}，密码：{item[2]}")
            return
    print("未找到该平台账号")


def main():
    while True:
        print("\n1. 添加账号  2. 显示账号  3. 查询账号  0. 退出")
        choice = input("请选择：")
        if choice == "1":
            add_account()
        elif choice == "2":
            show_accounts()
        elif choice == "3":
            search_account()
        elif choice == "0":
            break
        else:
            print("输入有误")


if __name__ == "__main__":
    main()
