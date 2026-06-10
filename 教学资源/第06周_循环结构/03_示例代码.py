# -*- coding: utf-8 -*-
"""
第 06 周示例代码：循环结构
"""

def lesson1():
    """第1课时：for 循环输出"""
    for i in range(5):
        print("第", i + 1, "次学习 Python")
    for number in range(2, 21, 2):
        print(number)


def lesson2():
    """第2课时：成绩平均分"""
    count = int(input("学生人数："))
    total = 0
    for i in range(count):
        score = float(input(f"第 {i + 1} 名学生成绩："))
        total += score
    print(f"平均分：{total / count:.2f}")


def lesson3():
    """第3课时：最高分和最低分"""
    count = int(input("学生人数："))
    max_score = 0
    min_score = 100
    for i in range(count):
        score = float(input("成绩："))
        if score > max_score:
            max_score = score
        if score < min_score:
            min_score = score
    print("最高分：", max_score)
    print("最低分：", min_score)


def lesson4():
    """第4课时：登录次数控制"""
    correct_password = "python"
    chances = 3
    while chances > 0:
        password = input("请输入密码：")
        if password == correct_password:
            print("登录成功")
            break
        chances -= 1
        print("密码错误，剩余次数：", chances)
    if chances == 0:
        print("账号已锁定")


if __name__ == '__main__':
    lesson1()
