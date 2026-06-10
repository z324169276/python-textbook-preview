# -*- coding: utf-8 -*-
"""
第 02 周示例代码：基础语法元素
"""

def lesson1():
    """第1课时：变量和赋值"""
    student_name = "张三"
    class_name = "23计算机1班"
    activity_name = "校园垃圾分类宣传"
    print(student_name, class_name, activity_name)


def lesson2():
    """第2课时：变量重新赋值"""
    point = 5
    print("第一次积分：", point)
    point = 10
    print("修改后的积分：", point)


def lesson3():
    """第3课时：环保活动录入"""
    student_name = input("学生姓名：")
    class_name = input("班级：")
    activity_name = input("活动名称：")
    garbage_type = input("垃圾类别：")
    print("姓名：", student_name)
    print("班级：", class_name)
    print("活动：", activity_name)
    print("垃圾类别：", garbage_type)


def lesson4():
    """第4课时：完整活动记录"""
    SCHOOL_NAME = "智慧校园"
    POINT_PER_ACTIVITY = 5
    student_name = input("学生姓名：")
    activity_place = input("活动地点：")
    teacher_name = input("指导教师：")
    print("学校：", SCHOOL_NAME)
    print("姓名：", student_name)
    print("地点：", activity_place)
    print("指导教师：", teacher_name)
    print("获得积分：", POINT_PER_ACTIVITY)


if __name__ == '__main__':
    lesson1()
