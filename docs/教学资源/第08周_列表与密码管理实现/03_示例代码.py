# -*- coding: utf-8 -*-
"""
第 08 周示例代码：密码管理系统综合实现与列表入门
"""

def lesson1():
    """第1课时：列表保存账号"""
    accounts = []
    account = ["学习平台", "zhangsan", "123456"]
    accounts.append(account)
    print(accounts)


def lesson2():
    """第2课时：添加账号"""
    accounts = []
    platform = input("平台名称：")
    username = input("账号：")
    password = input("密码：")
    accounts.append([platform, username, password])
    print("添加成功")


def lesson3():
    """第3课时：遍历显示账号"""
    for index, item in enumerate(accounts, start=1):
        print(f"{index}. 平台：{item[0]}，账号：{item[1]}，密码：{item[2]}")


def lesson4():
    """第4课时：查询账号"""
    keyword = input("请输入平台名称：")
    found = False
    for item in accounts:
        if item[0] == keyword:
            print("账号：", item[1], "密码：", item[2])
            found = True
    if not found:
        print("未找到该平台账号")


if __name__ == '__main__':
    lesson1()
