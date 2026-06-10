# -*- coding: utf-8 -*-
"""
第07周练习：学习平台密码管理系统流程设计

任务：
1. 使用循环和 break/continue 设计菜单框架。
2. 根据 Markdown 说明补充系统流程图和功能清单。
3. 本周重点是“先设计，再编码”。
"""


def show_menu():
    print("\n=== 学习平台密码管理系统（设计版）===")
    print("1. 添加账号")
    print("2. 查询账号")
    print("3. 修改密码")
    print("4. 删除账号")
    print("0. 退出系统")


def main():
    while True:
        show_menu()
        choice = input("请选择功能：")

        if choice == "0":
            print("系统已退出")
            break
        if choice not in ["1", "2", "3", "4"]:
            print("输入有误，请重新选择")
            continue

        print("你选择了功能", choice)
        print("请在此处补充该功能的处理流程。")


if __name__ == "__main__":
    main()
