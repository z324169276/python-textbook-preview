# === 教材对齐优化说明 ===
# 周次：第 02 周
# 教材：第2单元 掌握Python语法（2.1 基础语法元素）
# 情境：垃圾分类环保活动信息采集
# 任务：编写环保活动信息录入程序，规范保存活动名称、地点、参与人数和积分规则。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：变量命名清单、信息录入程序、语法错误修正记录。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第02周练习：垃圾分类/环保活动信息录入小程序

任务：
1. 练习变量、常量、标识符和赋值语句。
2. 输入一次环保活动记录。
3. 输出格式清晰的活动信息。
"""


SCHOOL_NAME = "智慧校园"
POINT_PER_ACTIVITY = 5


def main():
    print("=== 环保活动信息录入 ===")
    student_name = input("学生姓名：")
    class_name = input("班级：")
    activity_name = input("活动名称：")
    garbage_type = input("垃圾类别（可回收物/厨余垃圾/有害垃圾/其他垃圾）：")
    activity_date = input("活动日期：")

    total_points = POINT_PER_ACTIVITY

    print("\n----- 活动记录 -----")
    print("学校：", SCHOOL_NAME)
    print("姓名：", student_name)
    print("班级：", class_name)
    print("活动：", activity_name)
    print("垃圾类别：", garbage_type)
    print("日期：", activity_date)
    print("获得积分：", total_points)


if __name__ == "__main__":
    main()
