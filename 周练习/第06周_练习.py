# === 教材对齐优化说明 ===
# 周次：第 06 周
# 教材：第3单元 控制程序流程（3.3 循环结构）
# 情境：学习平台批量统计与登录控制
# 任务：完成批量成绩统计、登录次数控制和循环输出练习。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：成绩统计运行截图、登录成功/失败截图、死循环排查说明。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第06周练习：批量统计、登录次数控制和循环输出

任务：
1. 使用 for 循环完成批量数据统计。
2. 使用 while 循环完成登录次数控制。
3. 理解循环条件和循环次数。
"""


def score_statistics():
    total = 0
    count = int(input("请输入要统计的学生人数："))
    for i in range(count):
        score = float(input(f"请输入第 {i + 1} 名学生成绩："))
        total += score
    average = total / count
    print(f"平均成绩：{average:.2f}")


def login_with_limit():
    correct_password = "python"
    chances = 3
    while chances > 0:
        password = input("请输入登录密码：")
        if password == correct_password:
            print("登录成功")
            return
        chances -= 1
        print(f"密码错误，还剩 {chances} 次机会")
    print("登录失败，账号已临时锁定")


def main():
    print("=== 循环结构练习 ===")
    score_statistics()
    login_with_limit()


if __name__ == "__main__":
    main()
