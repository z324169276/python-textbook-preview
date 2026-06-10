# -*- coding: utf-8 -*-
"""
第01周练习：第一个 Python 输入输出程序

任务：
1. 输入姓名、班级和学习目标。
2. 用 print() 输出一张简单的学习名片。
3. 尝试修改输出格式，让结果更整齐。
"""


def main():
    print("=== Python 学习名片 ===")
    name = input("请输入姓名：")
    class_name = input("请输入班级：")
    goal = input("请输入本学期 Python 学习目标：")

    print("\n----- 我的学习名片 -----")
    print("姓名：", name)
    print("班级：", class_name)
    print("目标：", goal)
    print("我已经成功运行了第一个 Python 程序！")


if __name__ == "__main__":
    main()
