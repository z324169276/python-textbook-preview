# -*- coding: utf-8 -*-
"""
第05周练习：登录判断、密码强度判断和成绩等级判断

任务：
1. 使用 if/elif/else 完成多条件判断。
2. 练习账号登录、密码强度和成绩等级三个场景。
"""


def check_login():
    username = input("账号：")
    password = input("密码：")
    if username == "student" and password == "123456":
        print("登录成功")
    else:
        print("账号或密码错误")


def check_password_strength():
    password = input("请输入要检测的密码：")
    if len(password) >= 10:
        print("密码强度：强")
    elif len(password) >= 6:
        print("密码强度：中")
    else:
        print("密码强度：弱")


def check_grade():
    score = float(input("请输入成绩："))
    if score >= 90:
        level = "优秀"
    elif score >= 80:
        level = "良好"
    elif score >= 60:
        level = "合格"
    else:
        level = "需努力"
    print("成绩等级：", level)


def main():
    print("=== 选择结构综合练习 ===")
    check_login()
    check_password_strength()
    check_grade()


if __name__ == "__main__":
    main()
