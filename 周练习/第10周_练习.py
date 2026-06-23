# === 教材对齐优化说明 ===
# 周次：第 10 周
# 教材：第4单元 应用数据容器（4.2 字典的操作；4.3 集合的运用）
# 情境：班级图书分类统计与重复数据处理
# 任务：完成图书检索、分类统计和重复数据去重练习。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：分类统计结果、去重前后对比、集合运算说明。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第10周练习：图书检索、分类统计和重复数据去重

任务：
1. 使用字典保存图书信息。
2. 使用集合完成分类去重。
3. 完成按书名检索和按分类统计。
"""


books = [
    {"name": "Python 入门", "category": "编程"},
    {"name": "网页设计基础", "category": "编程"},
    {"name": "职业素养", "category": "素养"},
    {"name": "Python 项目实战", "category": "编程"},
]


def search_book():
    keyword = input("请输入书名关键词：")
    for book in books:
        if keyword in book["name"]:
            print("找到图书：", book["name"], "分类：", book["category"])


def show_categories():
    categories = set()
    for book in books:
        categories.add(book["category"])
    print("当前图书分类：", categories)


def category_statistics():
    result = {}
    for book in books:
        category = book["category"]
        result[category] = result.get(category, 0) + 1
    for category, count in result.items():
        print(f"{category}：{count} 本")


def main():
    print("=== 图书检索与统计 ===")
    search_book()
    show_categories()
    category_statistics()


if __name__ == "__main__":
    main()
