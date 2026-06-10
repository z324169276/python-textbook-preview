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
