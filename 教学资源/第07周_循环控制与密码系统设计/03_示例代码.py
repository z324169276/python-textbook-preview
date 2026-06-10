# -*- coding: utf-8 -*-
"""
第 07 周示例代码：循环控制与密码管理系统设计
"""

def lesson1():
    """第1课时：break 与 continue"""
    while True:
        command = input("请输入命令，q 退出：")
        if command == "q":
            break
        if command == "":
            print("输入不能为空")
            continue
        print("执行命令：", command)


def lesson2():
    """第2课时：密码管理菜单"""
    while True:
        print("1. 添加账号")
        print("2. 查询账号")
        print("3. 修改密码")
        print("4. 删除账号")
        print("0. 退出")
        choice = input("请选择：")
        if choice == "0":
            break
        if choice not in ["1", "2", "3", "4"]:
            print("输入有误")
            continue
        print("准备执行功能：", choice)


def lesson3():
    """第3课时：功能流程伪代码"""
    platform = input("平台名称：")
    username = input("账号：")
    password = input("密码：")
    print("将保存：", platform, username, password)


def lesson4():
    """第4课时：菜单骨架整合"""
    def show_menu():
        print("1. 添加账号")
        print("2. 查询账号")
        print("0. 退出")
    while True:
        show_menu()
        choice = input("请选择：")
        if choice == "0":
            break
        elif choice == "1":
            print("添加账号功能待实现")
        elif choice == "2":
            print("查询账号功能待实现")
        else:
            print("输入有误")


if __name__ == '__main__':
    lesson1()
