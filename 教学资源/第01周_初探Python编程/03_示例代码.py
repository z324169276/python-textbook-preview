# -*- coding: utf-8 -*-
"""
第 01 周示例代码：初探 Python 编程
"""

def lesson1():
    """第1课时：输出语句入门"""
    print("你好，Python！")
    print("欢迎来到 Python 编程课堂。")
    print("这是我的第一个程序。")


def lesson2():
    """第2课时：学习名片固定输出"""
    print("====================")
    print("    Python 学习名片")
    print("====================")
    print("姓名：张三")
    print("班级：23计算机1班")
    print("目标：能独立完成一个小项目")


def lesson3():
    """第3课时：input() 输入"""
    name = input("请输入姓名：")
    class_name = input("请输入班级：")
    goal = input("请输入学习目标：")
    print("\n===== 我的学习名片 =====")
    print("姓名：", name)
    print("班级：", class_name)
    print("目标：", goal)


def lesson4():
    """第4课时：综合学习卡"""
    name = input("姓名：")
    age = input("年龄：")
    major = input("专业：")
    favorite = input("最感兴趣的 Python 应用：")
    print("\n----- 个人信息卡 -----")
    print("姓名：", name)
    print("年龄：", age)
    print("专业：", major)
    print("兴趣方向：", favorite)


if __name__ == '__main__':
    lesson1()
