# -*- coding: utf-8 -*-
"""
第 04 周示例代码：单元拓展与选择结构入门
"""

def lesson1():
    """第1课时：顺序结构复习"""
    name = input("学生姓名：")
    points = int(input("当前环保积分："))
    print("学生：", name)
    print("当前积分：", points)
    print("准备进入积分兑换系统")


def lesson2():
    """第2课时：双分支判断"""
    points = int(input("环保积分："))
    if points >= 30:
        print("可以兑换校园徽章")
    else:
        print("积分不足，请继续参加活动")


def lesson3():
    """第3课时：多档兑换"""
    points = int(input("环保积分："))
    if points >= 100:
        gift = "文具套装"
    elif points >= 60:
        gift = "环保笔记本"
    elif points >= 30:
        gift = "校园徽章"
    else:
        gift = "暂不能兑换"
    print("兑换结果：", gift)


def lesson4():
    """第4课时：确认兑换并扣分"""
    points = int(input("环保积分："))
    if points >= 100:
        gift, cost = "文具套装", 100
    elif points >= 60:
        gift, cost = "环保笔记本", 60
    elif points >= 30:
        gift, cost = "校园徽章", 30
    else:
        gift, cost = "暂不能兑换", 0
    print("可兑换：", gift)
    if cost > 0 and input("输入 y 确认兑换：") == "y":
        print("兑换成功，剩余积分：", points - cost)


if __name__ == '__main__':
    lesson1()
