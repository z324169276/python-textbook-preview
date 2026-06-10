# -*- coding: utf-8 -*-
"""
第04周练习：校园环保积分兑换系统基础版

任务：
1. 输入学生姓名和当前积分。
2. 根据积分判断可兑换的奖品。
3. 练习顺序结构和简单选择结构。
"""


def main():
    print("=== 校园环保积分兑换系统 ===")
    name = input("学生姓名：")
    points = int(input("当前环保积分："))

    print("\n可兑换规则：")
    print("100 分及以上：文具套装")
    print("60 分及以上：环保笔记本")
    print("30 分及以上：校园徽章")
    print("30 分以下：继续积累")

    if points >= 100:
        gift = "文具套装"
    elif points >= 60:
        gift = "环保笔记本"
    elif points >= 30:
        gift = "校园徽章"
    else:
        gift = "暂不能兑换，请继续参加环保活动"

    print("\n----- 兑换结果 -----")
    print(f"{name} 当前积分为 {points} 分")
    print("可兑换：", gift)


if __name__ == "__main__":
    main()
