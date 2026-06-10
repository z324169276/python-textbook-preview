# -*- coding: utf-8 -*-
"""
第 03 周示例代码：基本数据类型与常用函数
"""

def lesson1():
    """第1课时：type() 观察类型"""
    name = "张三"
    age = 16
    height = 1.72
    is_student = True
    print(type(name), type(age), type(height), type(is_student))


def lesson2():
    """第2课时：输入类型转换"""
    count = int(input("投放次数："))
    hours = float(input("志愿服务时长："))
    print("投放积分：", count * 2)
    print("服务积分：", hours * 10)


def lesson3():
    """第3课时：环保积分计算器"""
    name = input("学生姓名：")
    recycle_count = int(input("可回收物投放次数："))
    volunteer_hours = float(input("志愿服务时长："))
    recycle_points = recycle_count * 2
    volunteer_points = volunteer_hours * 10
    total_points = recycle_points + volunteer_points
    print(f"{name} 的总积分：{total_points:.1f} 分")


def lesson4():
    """第4课时：增加宣传积分"""
    share_count = int(input("环保宣传次数："))
    share_points = share_count * 3
    total_points = float(input("原有总积分：")) + share_points
    print(f"宣传积分：{share_points} 分")
    print(f"更新后总积分：{total_points:.1f} 分")


if __name__ == '__main__':
    lesson1()
