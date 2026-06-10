# -*- coding: utf-8 -*-
"""
第 05 周示例代码：选择结构
"""

def lesson1():
    """第1课时：账号登录判断"""
    username = input("账号：")
    password = input("密码：")
    if username == "student" and password == "123456":
        print("登录成功")
    else:
        print("账号或密码错误")


def lesson2():
    """第2课时：分开提示错误"""
    if username != "student":
        print("账号不存在")
    elif password != "123456":
        print("密码错误")
    else:
        print("登录成功")


def lesson3():
    """第3课时：密码强度判断"""
    password = input("请输入密码：")
    if password == "123456":
        print("密码过于简单")
    elif len(password) >= 10:
        print("密码强度：强")
    elif len(password) >= 6:
        print("密码强度：中")
    else:
        print("密码强度：弱")


def lesson4():
    """第4课时：成绩等级判断"""
    score = float(input("请输入成绩："))
    if score < 0 or score > 100:
        print("成绩输入不合法")
    elif score >= 90:
        print("优秀")
    elif score >= 80:
        print("良好")
    elif score >= 60:
        print("合格")
    else:
        print("需努力")


if __name__ == '__main__':
    lesson1()
