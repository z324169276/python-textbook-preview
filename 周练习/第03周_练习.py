# === 教材对齐优化说明 ===
# 周次：第 03 周
# 教材：第2单元 掌握Python语法（2.2 基本数据类型与函数）
# 情境：环保积分计算与结果展示
# 任务：完成环保积分计算、类型转换和格式化输出练习。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：三组测试数据、积分计算代码、类型错误排查说明。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第03周练习：环保积分计算、数据类型转换和格式化输出

任务：
1. 使用 input() 输入数据。
2. 使用 int() 或 float() 完成类型转换。
3. 使用 f-string 输出环保积分统计结果。
"""


def main():
    print("=== 环保积分计算器 ===")
    name = input("学生姓名：")
    recycle_count = int(input("可回收物投放次数："))
    volunteer_hours = float(input("环保志愿服务时长（小时）："))

    recycle_points = recycle_count * 2
    volunteer_points = volunteer_hours * 10
    total_points = recycle_points + volunteer_points

    print("\n----- 积分统计 -----")
    print(f"学生：{name}")
    print(f"可回收物积分：{recycle_points} 分")
    print(f"志愿服务积分：{volunteer_points:.1f} 分")
    print(f"总积分：{total_points:.1f} 分")


if __name__ == "__main__":
    main()
